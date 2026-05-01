import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cards = [
  {
    href: "/app/chat",
    title: "Eva · mentor chat",
    desc: "Streaming Vercel AI SDK — add OPENAI_API_KEY or use the built-in demo stream.",
  },
  {
    href: "/app/atlas",
    title: "Atlas · university board",
    desc: "25 universities from 200 seeded rows — admit score + ROI index + program tags.",
  },
  {
    href: "/app/roi",
    title: "Loan-aware ROI",
    desc: "Total cost, salary glide path, and EMI scenarios side by side.",
  },
  {
    href: "/app/sop",
    title: "Quill · SOP studio v1",
    desc: "Interview capture → CMU-style scaffold you can edit (template fallback).",
  },
  {
    href: "/app/vault",
    title: "Vault · soft check",
    desc: "Indicative offer in ~8s, tenure slider, mock sanction confetti.",
  },
  {
    href: "/app/parent",
    title: "Parent mode",
    desc: "Simplified EMI storytelling for co-applicants — Hindi / English toggle.",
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
