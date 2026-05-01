import { inngest } from "@/inngest/send";

/** Nightly crawl hook (deck placeholder) — logs until a real crawler is wired. */
export const nightlyCorpusRefresh = inngest.createFunction(
  {
    id: "eduverse-nightly-corpus",
    name: "EduVerse nightly corpus",
    triggers: [{ cron: "0 3 * * *" }],
  },
  async () => {
    return { ok: true, hint: "Run npm run rag:embed nightly or Modal crawler hooks." };
  },
);

/** Fan-out Chronos reminders from LangGraph tool `chronos_schedule_reminder_event`. */
export const chronosDelivery = inngest.createFunction(
  {
    id: "eduverse-chronos-reminder",
    name: "Chronos reminders",
    triggers: [{ event: "eduverse/chronos.reminder" }],
  },
  async ({ event }) => ({
    delivered: true,
    payload: event.data,
  }),
);
