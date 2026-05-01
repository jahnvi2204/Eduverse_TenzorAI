import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { AIMessage, BaseMessage, HumanMessage, isAIMessage } from "@langchain/core/messages";
import { buildLangchainTools } from "@/lib/agents/langchain-tools";
import type { UIMessage } from "ai";

const SUPERVISOR_SYSTEM = `You are EduVerse's LangGraph ReAct supervisor (Gemini + tools).
Capability map:
• retrieve_university_or_loan_corpus / database_search_universities → Atlas intelligence
• persist_agent_memory_turn / recall_recent_memory → Mem0-style episodic store
• passport_visa_blueprint → Passport visa coach
• beacon_log_growth_nudge → Beacon growth loop
• chronos_schedule_reminder_event → Chronos + Inngest async jobs
• predict_admit_structured_estimate → Gemini pseudo-ML surrogate (not real XGBoost)
Rules: never invent NBFC rates; prefer tools for facts; cite disclaimers for legal/visa topics.
Route yourself by choosing the right tools—no need to announce internal agent names unless helpful.`;

export function buildEduverseAgent(sessionKey: string) {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) {
    throw new Error("GEMINI_API_KEY is required for the LangGraph Gemini agent.");
  }

  const llm = new ChatGoogleGenerativeAI({
    model: "gemini-2.0-flash",
    apiKey: key,
    temperature: 0.35,
  });

  const tools = buildLangchainTools(sessionKey);

  return createReactAgent({
    llm,
    tools,
    prompt: SUPERVISOR_SYSTEM,
    name: "eduverse_langgraph",
  });
}

function uiPartsToText(parts: UIMessage["parts"]): string {
  if (!parts) return "";
  return parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text" && typeof p.text === "string")
    .map((p) => p.text)
    .join("\n");
}

export function uiMessagesToLC(messages: UIMessage[]): BaseMessage[] {
  const out: BaseMessage[] = [];
  for (const m of messages) {
    if (m.role === "user") {
      out.push(new HumanMessage(uiPartsToText(m.parts)));
    }
    if (m.role === "assistant") {
      out.push(new AIMessage(uiPartsToText(m.parts)));
    }
  }
  return out;
}

export function lastAssistantTextFromState(msgs: BaseMessage[]): string {
  for (let i = msgs.length - 1; i >= 0; i--) {
    const message = msgs[i];
    if (!isAIMessage(message)) continue;
    if (message.tool_calls?.length) continue;
    const c = message.content;
    if (typeof c === "string") return c;
    if (Array.isArray(c)) {
      return c
        .map((block) => {
          if (typeof block === "object" && block !== null && "text" in block) {
            return String((block as { text: string }).text);
          }
          return "";
        })
        .join("");
    }
  }

  for (let i = msgs.length - 1; i >= 0; i--) {
    const message = msgs[i];
    if (isAIMessage(message)) {
      const c = message.content;
      return typeof c === "string" ? c : JSON.stringify(c);
    }
  }

  return "(no assistant text produced)";
}
