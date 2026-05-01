import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { ArrowRight, ChevronRight, Waves } from "lucide-react";

const stats = [
  { value: "7", label: "AI agents" },
  { value: "12+", label: "engagement modules" },
  { value: "<90s", label: "loan pre‑qualification" },
  { value: "0", label: "human‑touch demo loop" },
] as const;

const pillars = [
  {
    n: "01",
    pillar: "Pillar",
    pill: "Engagement",
    pillClass: "bg-sky-100 text-sky-800 ring-sky-200/80",
    title: "12+ addictive exploration tools",
    body:
      "Career Navigator, Admit Predictor, ROI, Eva mentor, SOP Studio, Visa Coach — personalised from week one.",
    frameClass: "from-sky-200/90 via-slate-100 to-indigo-100/80",
  },
  {
    n: "02",
    pillar: "Pillar",
    pill: "Growth",
    pillClass: "bg-amber-100 text-amber-900 ring-amber-200/80",
    title: "Autonomous acquisition loops",
    body:
      "Generative content, referrals, WhatsApp & push nudges — agents compound reach with near‑zero ops overhead.",
    frameClass: "from-amber-100 via-orange-50 to-rose-100/70",
  },
  {
    n: "03",
    pillar: "Pillar",
    pill: "Conversion",
    pillClass: "bg-emerald-100 text-emerald-900 ring-emerald-200/80",
    title: "Invisible until intent peaks",
    body:
      "Soft eligibility → dynamic offer → AI auto‑fill vault — surfaced only after shortlist & ROI signals say you're ready.",
    frameClass: "from-emerald-100 via-teal-50 to-cyan-100/70",
  },
  {
    n: "04",
    pillar: "Pillar",
    pill: "Intelligence",
    pillClass: "bg-violet-100 text-violet-900 ring-violet-200/80",
    title: "Multi‑agent runtime + memory",
    body:
      "Supervisor routing, university & loan RAG, long‑term student memory — native handoff into Poonawalla rails.",
    frameClass: "from-violet-100 via-purple-50 to-blue-100/70",
  },
] as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-hero-aurora">
      <SiteHeader variant="hero" />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[min(90vh,900px)] overflow-hidden">
        <div className="absolute inset-0 opacity-40 blur-3xl [background-image:linear-gradient(105deg,transparent_40%,rgba(255,255,255,0.07)_48%,transparent_52%),linear-gradient(260deg,transparent_40%,rgba(125,211,252,0.12)_49%,transparent_54%)]" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-10 sm:pt-16 md:pt-20">
        <div className="flex flex-col items-center text-center text-white">
            <div className="mb-8 flex flex-col items-center gap-4">
              <Waves className="h-6 w-6 text-sky-200/90" aria-hidden strokeWidth={1.5} />
              <p className="max-w-xl text-xs font-semibold uppercase tracking-[0.22em] text-sky-100/85">
                Over 91% of study‑abroad intent never becomes a sanctioned loan — we compress the 18‑month
                journey into one EduVerse account.
              </p>
            </div>

            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">
              Poonawalla Fincorp · Hackathon 2026 · Team Error_Override
            </p>
            <h1 className="mt-5 max-w-4xl text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
              The Operating System for every Indian student&apos;s higher‑ed journey
            </h1>
            <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-white/72 sm:text-xl">
              EduVerse is an AI‑first engagement ecosystem: from &ldquo;I&apos;m thinking about a
              Master&apos;s&rdquo; to a sanctioned education loan — autonomous agents, hyper‑personalised
              journeys, and financing context from week one.
            </p>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/onboarding"
                className="group inline-flex items-stretch overflow-hidden rounded-xl bg-slate-950 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-slate-900"
              >
                <span className="flex items-center gap-2 px-6 py-3.5">Start onboarding</span>
                <span className="flex items-center border-l border-white/15 bg-black/35 px-3.5">
                  <ChevronRight className="h-5 w-5 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
              <Link
                href="/app/chat"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
              >
                Talk to Eva
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>

            <ul className="mt-14 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55 sm:mx-auto sm:flex sm:flex-wrap sm:justify-center sm:gap-x-10 sm:text-xs">
              {stats.map(({ value, label }) => (
                <li key={label} className="flex items-center gap-3 sm:flex-col sm:items-center sm:gap-1 sm:text-center">
                  <span className="text-xl font-bold tabular-nums tracking-tight text-white sm:text-2xl">{value}</span>
                  <span className="max-w-[11rem] leading-tight">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <section id="pillars" className="relative mt-24 scroll-mt-24 text-white sm:mt-32">
            <h2 className="sr-only">Four pillars of EduVerse</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((card) => (
                <article
                  key={card.n}
                  className="flex flex-col overflow-hidden rounded-2xl bg-[#ececec] p-5 text-left text-slate-900 shadow-card-rise ring-1 ring-black/8"
                >
                  <header className="flex items-start justify-between gap-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748b]">
                      <span className="tabular-nums text-xl font-bold text-[#94a3b8]">{card.n}</span>{" "}
                      <span>{card.pillar}</span>
                    </div>
                    <span className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold ring-1 ${card.pillClass}`}>
                      {card.pill}
                    </span>
                  </header>
                  <div
                    className={`mt-5 aspect-square w-full rounded-xl bg-gradient-to-br ${card.frameClass} ring-1 ring-black/10`}
                  />
                  <h3 className="mt-5 font-semibold text-[#0f172a]">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{card.body}</p>
                </article>
              ))}
            </div>

            <p className="mt-10 max-w-2xl text-center text-sm text-white/50 md:mx-auto">
              Target funnel shift: EduVerse compresses drop‑offs so loan‑disbursed moves from roughly ~9% toward
              ~22% — financing is contextual, never a late banner ad.
            </p>
          </section>
        </main>
      </div>
  );
}
