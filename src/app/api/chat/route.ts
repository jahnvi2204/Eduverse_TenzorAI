import { openai } from "@ai-sdk/openai";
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

function lastUserText(messages: UIMessage[]): string {
  const last = [...messages].reverse().find((m) => m.role === "user");
  if (!last?.parts) return "";
  return last.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("\n");
}

export async function POST(req: Request) {
  const body = await req.json();
  const messages = body.messages as UIMessage[];
  if (!Array.isArray(messages)) {
    return new Response("Expected messages array", { status: 400 });
  }

  const lastText = lastUserText(messages);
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
