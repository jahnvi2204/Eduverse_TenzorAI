import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { z } from "zod";
import { authOptions } from "@/lib/auth";

export const runtime = "nodejs";

const bodySchema = z.object({
  cgpa: z.number().min(6).max(10),
  country: z.string().min(2),
});

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!process.env.GEMINI_API_KEY?.trim()) {
    return NextResponse.json({ error: "GEMINI_API_KEY not configured" }, { status: 503 });
  }

  const json = await req.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  try {
    const { generateObject } = await import("ai");
    const { google } = await import("@ai-sdk/google");
    const { object } = await generateObject({
      model: google("gemini-2.0-flash"),
      prompt: `Calibrated-style admit estimate (NOT real XGBoost). CGPA=${parsed.data.cgpa}, focus=${parsed.data.country}.`,
      schema: z.object({
        pAdmitMid: z.number().min(0).max(1),
        band: z.enum(["reach", "match", "safety", "uncertain"]),
        upsideLevers: z.array(z.string()).max(8),
        downsideLevers: z.array(z.string()).max(8),
        explain: z.string(),
      }),
    });

    return NextResponse.json({ surrogate: "gemini-json", model: "pseudo-ml-v1", ...object });
  } catch (e) {
    return NextResponse.json({ error: "Predict failed", detail: String(e) }, { status: 500 });
  }
}
