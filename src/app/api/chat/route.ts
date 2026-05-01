import type { BaseMessage } from "@langchain/core/messages";
import { openai } from "@ai-sdk/openai";
import { getServerSession } from "next-auth/next";
import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  generateId,
  streamText,
  type UIMessage,
} from "ai";
import {
  classifyIntent,
  demoReply,
  systemForIntent,
} from "@/lib/agents/supervisor";
import {
  buildEduverseAgent,
  lastAssistantTextFromState,
  uiMessagesToLC,
} from "@/lib/agents/eduverse-agent";
import { screenUserInputSafety } from "@/lib/agents/safety-gemini";
import { authOptions } from "@/lib/auth";

export const runtime = "nodejs";
export const maxDuration = 120;

function lastUserText(messages: UIMessage[]): string {
  const last = [...messages].reverse().find((m) => m.role === "user");
  if (!last?.parts) return "";
  return last.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("\n");
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const body = await req.json();
  const messages = body.messages as UIMessage[];
  if (!Array.isArray(messages)) {
    return new Response("Expected messages array", { status: 400 });
  }

  const lastText = lastUserText(messages);

  const safety = await screenUserInputSafety(lastText);
  if (!safety.ok) {
    const denial = `EduVerse can’t proceed with this request (${safety.reason ?? "policy"}). Please keep questions within study‑abroad, admissions, visas, or education financing topics.`;

    const stream = createUIMessageStream({
      originalMessages: messages,
      execute: ({ writer }) => {
        const textId = generateId();
        writer.write({ type: "start" });
        writer.write({ type: "text-start", id: textId });
        writer.write({ type: "text-delta", id: textId, delta: denial });
        writer.write({ type: "text-end", id: textId });
        writer.write({ type: "finish", finishReason: "stop" });
      },
    });
    return createUIMessageStreamResponse({ stream });
  }

  const sessionKey = session.user?.email ?? session.user?.name ?? "anon-session";

  if (process.env.GEMINI_API_KEY?.trim()) {
    try {
      const lc = uiMessagesToLC(messages);
      const agent = buildEduverseAgent(sessionKey);
      const graphState = (await agent.invoke({ messages: lc })) as { messages: BaseMessage[] };
      const reply = lastAssistantTextFromState(graphState.messages);

      const stream = createUIMessageStream({
        originalMessages: messages,
        execute: ({ writer }) => {
          const textId = generateId();
          writer.write({ type: "start" });
          writer.write({ type: "text-start", id: textId });
          const chunkSize = 36;
          for (let i = 0; i < reply.length; i += chunkSize) {
            writer.write({
              type: "text-delta",
              id: textId,
              delta: reply.slice(i, i + chunkSize),
            });
          }
          writer.write({ type: "text-end", id: textId });
          writer.write({ type: "finish", finishReason: "stop" });
        },
      });
      return createUIMessageStreamResponse({ stream });
    } catch {
      /* fall through to OpenAI/demo */
    }
  }

  const intent = classifyIntent(lastText);
  const system = systemForIntent(intent);

  if (process.env.OPENAI_API_KEY) {
    const core = messages.map((m) => {
      const { id, ...rest } = m;
      void id;
      return rest;
    });
    const modelMessages = await convertToModelMessages(core);
    const result = streamText({
      model: openai("gpt-4o-mini"),
      system,
      messages: modelMessages,
    });
    return result.toUIMessageStreamResponse();
  }

  const reply = demoReply(intent, lastText);
  const stream = createUIMessageStream({
    originalMessages: messages,
    execute: ({ writer }) => {
      const textId = generateId();
      writer.write({ type: "start" });
      writer.write({ type: "text-start", id: textId });
      const chunkSize = 28;
      for (let i = 0; i < reply.length; i += chunkSize) {
        writer.write({
          type: "text-delta",
          id: textId,
          delta: reply.slice(i, i + chunkSize),
        });
      }
      writer.write({ type: "text-end", id: textId });
      writer.write({ type: "finish", finishReason: "stop" });
    },
  });

  return createUIMessageStreamResponse({ stream });
}
