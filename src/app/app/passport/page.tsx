import Link from "next/link";
import { VISA_CHECKLISTS } from "@/lib/corpus/visa-checklists";

export default function PassportPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Passport · visa coach</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        High-level embassy-style checklists (informational — consult official embassy guidance). Eva can
        also call tool <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">passport_visa_blueprint</code>{" "}
        with Gemini + LangGraph.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {Object.entries(VISA_CHECKLISTS).map(([region, markdown]) => (
          <article
            key={region}
            className="rounded-2xl border border-slate-200 bg-card p-5 shadow-sm dark:border-slate-800"
          >
            <h2 className="text-lg font-semibold">{region}</h2>
            <pre className="mt-3 whitespace-pre-wrap text-xs leading-relaxed text-muted">{markdown}</pre>
          </article>
        ))}
      </div>
      <p className="mt-8 text-sm text-muted">
        Back to <Link href="/app/chat" className="text-accent hover:underline">Eva</Link> for mock interview
        practice (tooling).
      </p>
    </div>
  );
}
