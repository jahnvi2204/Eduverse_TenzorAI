import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { ArrowRight, Bot, GraduationCap, LineChart, Shield } from "lucide-react";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/80 via-transparent to-transparent dark:from-blue-950/40" />
        <main className="relative mx-auto max-w-6xl px-4 pb-24 pt-16 sm:pt-24">
          <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Poonawalla Fincorp · Hackathon 2026 · Team Error_Override
          </p>
          <h1 className="text-balance text-center text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            The operating system for every Indian student&apos;s higher-ed journey
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-muted">
            EduVerse is an AI-first engagement ecosystem: from &ldquo;I&apos;m thinking about a
            Master&apos;s&rdquo; to a sanctioned education loan — autonomous agents, personalised
            journeys, and a conversion layer that respects when students are ready to talk money.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:opacity-95"
            >
              Start 60s onboarding
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/app/chat"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-sm hover:border-accent dark:border-slate-600"
            >
              Talk to Eva
            </Link>
          </div>

          <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "7 agent brain",
                body: "Router supervisor: Eva, Atlas, Chronos, Quill, Vault, Passport, Beacon — hackathon stub routes on intent.",
                icon: Bot,
              },
              {
                title: "12+ modules",
                body: "Navigator, admit predictor, ROI, timelines, SOP studio, visa coach — scaffolded for 72h sprint depth.",
                icon: GraduationCap,
              },
              {
                title: "<90s pre-qual",
                body: "Vault flow: soft check → dynamic offer card → auto-fill mock — zero human in the demo loop.",
                icon: Shield,
              },
              {
                title: "Loan-aware ROI",
                body: "Every cost story can include EMI scenarios so financing is week-one context, not a panic tab.",
                icon: LineChart,
              },
            ].map(({ title, body, icon: Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200/80 bg-card p-6 shadow-sm dark:border-slate-800"
              >
                <Icon className="mb-3 h-8 w-8 text-accent" />
                <h2 className="font-semibold text-foreground">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
