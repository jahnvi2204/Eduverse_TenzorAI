import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { visaChecklistFor } from "@/lib/corpus/visa-checklists";
import { retrieveHybridContext } from "@/lib/rag/retrieval";
import { sendChronosReminder } from "@/inngest/send";

export function buildLangchainTools(sessionKey: string) {
  return [
    tool(
      async ({ query }) => retrieveHybridContext(query, 9),
      {
        name: "retrieve_university_or_loan_corpus",
        description:
          "Vector RAG across embedded university summaries + loan-playbook corpus—use for policy themes, fit, ROI, underwriting guidance.",
        schema: z.object({
          query: z.string(),
        }),
      },
    ),

    tool(
      async ({ country, limit }) => {
        const rows = await prisma.university.findMany({
          take: Math.min(limit, 25),
          where: country ? { country } : {},
          orderBy: [{ admitScore: "desc" }, { roiIndex: "desc" }],
        });
        return JSON.stringify(rows.slice(0, 15), null, 0);
      },
      {
        name: "database_search_universities",
        description: "Atlas: SQL-query the Prisma university board (country filter, seeded admit/ROI signals).",
        schema: z.object({
          country: z.string().optional().describe('e.g. "USA"'),
          limit: z.number().min(3).max(50).default(15),
        }),
      },
    ),

    tool(
      async ({ memo }) => {
        await prisma.agentMemoryTurn.create({
          data: { sessionKey, agentLabel: "multi", role: "user_note", content: memo.slice(0, 3500) },
        });
        return "saved";
      },
      {
        name: "persist_agent_memory_turn",
        description: "Persist episodic notes for this login session (local Mem0 substitute).",
        schema: z.object({ memo: z.string() }),
      },
    ),

    tool(
      async ({ filter }) => {
        void filter;
        const rows = await prisma.agentMemoryTurn.findMany({
          where: { sessionKey },
          orderBy: { createdAt: "desc" },
          take: 28,
          select: { agentLabel: true, role: true, content: true, createdAt: true },
        });
        return JSON.stringify(rows);
      },
      {
        name: "recall_recent_memory",
        description: "Fetch recent memory rows for this session before nuanced answers.",
        schema: z.object({
          filter: z.string().optional(),
        }),
      },
    ),

    tool(
      async ({ country }) => visaChecklistFor(country ?? "USA"),
      {
        name: "passport_visa_blueprint",
        description: "Passport agent — high-level visa/doc checklist (informational, not legal advice).",
        schema: z.object({ country: z.string().optional() }),
      },
    ),

    tool(
      async ({ message }) =>
        prisma.beaconNudge.create({
          data: { sessionKey, message: message.slice(0, 450), channel: "in_app" },
        }),
      {
        name: "beacon_log_growth_nudge",
        description: "Beacon — record a growth/nudge line (surfaced in Beacon dashboard).",
        schema: z.object({ message: z.string() }),
      },
    ),

    tool(
      async ({ message, isoTime }) => {
        await prisma.beaconNudge.create({
          data: {
            sessionKey,
            channel: "chronos_inngest",
            message,
            scheduledFor: isoTime ? new Date(isoTime) : null,
          },
        });
        await sendChronosReminder({ sessionKey, message, isoTime }).catch(() => {});
        return { ok: true, note: isoTime ? "scheduled" : "queued" };
      },
      {
        name: "chronos_schedule_reminder_event",
        description: "Chronos — DB row + Inngest event `eduverse/chronos.reminder` (when Inngest is configured).",
        schema: z.object({
          message: z.string(),
          isoTime: z.string().optional().describe("ISO-8601 datetime"),
        }),
      },
    ),

    tool(
      async ({ cgpa, targetCountry }) => predictAdmitWithGemini(cgpa, targetCountry),
      {
        name: "predict_admit_structured_estimate",
        description:
          "Pseudo-ML surrogate: Gemini JSON with bands (NOT production XGBoost). Disclose limitations if asked.",
        schema: z.object({
          cgpa: z.number().min(6).max(10),
          targetCountry: z.string(),
        }),
      },
    ),
  ];
}

async function predictAdmitWithGemini(cgpa: number, targetCountry: string) {
  if (!process.env.GEMINI_API_KEY?.trim()) return JSON.stringify({ error: "GEMINI_API_KEY missing" });
  try {
    const { generateObject } = await import("ai");
    const { google } = await import("@ai-sdk/google");
    const { object } = await generateObject({
      model: google("gemini-2.0-flash"),
      prompt: `Emulate a calibrated admit estimator. CGPA=${cgpa}, targets=${targetCountry}. Return honest bands + levers.`,
      schema: z.object({
        pAdmitMid: z.number().min(0).max(1),
        label: z.string(),
        upsideLevers: z.array(z.string()).max(6),
        riskLevers: z.array(z.string()).max(6),
        disclaimers: z.string(),
      }),
    });
    return JSON.stringify(object);
  } catch {
    return JSON.stringify({ fallback: true, cgpa, targetCountry });
  }
}
