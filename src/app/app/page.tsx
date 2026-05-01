import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cards = [
  {
    href: "/app/chat",
    title: "Eva · LangGraph + Gemini",
    desc: "Set GEMINI_API_KEY: ReAct agent with RAG, Prisma universities, session memory, Passport, Beacon, Chronos, pseudo-ML tool. Falls back to OPENAI_KEY or demo.",
  },
  {
    href: "/app/atlas",
    title: "Atlas · university board",
    desc: "25 universities from seeded rows — LangGraph can also query via database_search_universities tool.",
  },
  {
    href: "/app/roi",
    title: "Loan-aware ROI",
    desc: "Cost + salary + EMI scenarios alongside loan corpus RAG in chat.",
  },
  {
    href: "/app/sop",
    title: "Quill · SOP studio v1",
    desc: "Interview capture → CMU-style scaffold you can edit.",
  },
  {
    href: "/app/vault",
    title: "Vault · soft check",
    desc: "Mock NBFC timing + confetti — aligns with Vault narrative in tools.",
  },
  {
    href: "/app/passport",
    title: "Passport · visa coach",
    desc: "Static blueprints + Gemini tool passport_visa_blueprint.",
  },
  {
    href: "/app/chronos",
    title: "Chronos · timeline jobs",
    desc: "Reminder log + Inngest event eduverse/chronos.reminder when Dev Server runs.",
  },
  {
    href: "/app/beacon",
    title: "Beacon · growth nudge log",
    desc: "Shows LangGraph beacon_log_growth_nudge entries for this session.",
  },
  {
    href: "/app/predict-demo",
    title: "Predict · Gemini surrogate",
    desc: "Structured JSON admit estimate (NOT real XGBoost) via /api/predict/admit.",
  },
  {
    href: "/app/parent",
    title: "Parent mode",
    desc: "EMI storytelling toggle for co-applicants.",
  },
];

export default function AppHomePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
      <p className="mt-2 max-w-2xl text-muted">
        This layout follows the deck&apos;s 72-hour sprint: foundation + AI depth + conversion
        polish. Use the sidebar to move between engagement, intelligence, and loan modules.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {cards.map((c) => (
          <li key={c.href}>
            <Link
              href={c.href}
              className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-card p-5 shadow-sm transition hover:border-accent/40 dark:border-slate-800"
            >
              <span className="flex items-center justify-between font-semibold text-foreground">
                {c.title}
                <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
              </span>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.desc}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
