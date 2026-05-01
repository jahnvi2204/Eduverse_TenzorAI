"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useMemo, useRef, useState } from "react";
import { readOnboardingProfile } from "@/lib/onboarding-storage";

function messageText(parts: { type: string; text?: string }[] | undefined): string {
  if (!parts) return "";
  return parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text" && typeof p.text === "string")
    .map((p) => p.text)
    .join("");
}

export default function ChatPage() {
  const [greeted, setGreeted] = useState(false);
  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
      }),
    [],
  );

  const { messages, sendMessage, status } = useChat({ transport });

  const once = useRef(false);
  useEffect(() => {
    if (once.current || greeted) return;
    const p = readOnboardingProfile();
    if (p?.firstName) {
      once.current = true;
      setGreeted(true);
      sendMessage({
        text: `Hi Eva — I'm ${p.firstName}. I'm targeting ${p.goal} in ${p.targetCountries} for ${p.intake}. CGPA ${p.cgpa}. Give me a personalised opener and what to do first.`,
      });
    }
  }, [sendMessage, greeted]);

  const [input, setInput] = useState("");

  return (
    <div className="flex h-[min(70vh,640px)] flex-col rounded-2xl border border-slate-200 bg-card shadow-sm dark:border-slate-800">
      <div className="border-b border-slate-200 px-4 py-3 dark:border-slate-800">
        <h1 className="text-lg font-semibold">Eva · conversational mentor</h1>
        <p className="text-xs text-muted">
          Server routes intents to Atlas / Vault / Quill / Chronos personas (keyword supervisor).
        </p>
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 && (
          <p className="text-sm text-muted">
            Ask about shortlists, SOPs, timelines, or loans — or complete onboarding for an automatic
            personalised first message.
          </p>
        )}
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${
                m.role === "user"
                  ? "bg-accent text-white"
                  : "bg-slate-100 text-foreground dark:bg-slate-800"
              }`}
            >
              {messageText(m.parts)}
              {m.role === "assistant" &&
                m.parts?.some(
                  (p) =>
                    p.type === "text" && "state" in p && p.state === "streaming",
                ) && (
                  <span className="ml-1 inline-block h-2 w-2 animate-pulse rounded-full bg-accent align-middle" />
                )}
            </div>
          </div>
        ))}
        {(status === "submitted" || status === "streaming") && messages[messages.length - 1]?.role === "user" && (
          <p className="text-xs text-muted">Eva is thinking…</p>
        )}
      </div>
      <form
        className="flex gap-2 border-t border-slate-200 p-3 dark:border-slate-800"
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim()) return;
          sendMessage({ text: input });
          setInput("");
        }}
      >
        <input
          className="flex-1 rounded-xl border border-slate-300 bg-background px-4 py-2 text-sm outline-none ring-accent focus:ring-2 dark:border-slate-600"
          placeholder="Try: “MS CS US shortlist with loan-aware ROI”…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          disabled={status === "streaming" || status === "submitted"}
          className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
}
