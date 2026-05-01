"use client";

import { useState } from "react";

export default function SopPage() {
  const [uni, setUni] = useState("Carnegie Mellon — MS ML");
  const [whyNow, setWhyNow] = useState(
    "I want to deepen probabilistic ML and ship reliable systems in industry.",
  );
  const [project, setProject] = useState(
    "Built a retrieval pipeline that cut support tickets 18% at my internship.",
  );
  const [values, setValues] = useState("Ownership, clarity, and teams that debate with data.");

  const draft = buildDraft({ uni, whyNow, project, values });

  return (
    <div>
      <h1 className="text-2xl font-bold">Quill · SOP studio v1</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Interview-style elicitation (deck) → first draft. Swap this template for GPT-4o with your
        voice-preserving prompts.
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-card p-6 dark:border-slate-800">
          <Field label="Target program" value={uni} onChange={setUni} />
          <Field label="Why this degree now?" value={whyNow} onChange={setWhyNow} rows={3} />
          <Field label="Project you are proud of" value={project} onChange={setProject} rows={3} />
          <Field label="Values / collaboration" value={values} onChange={setValues} rows={2} />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm leading-relaxed dark:border-slate-800 dark:bg-slate-900/50">
          <h2 className="mb-3 font-semibold text-foreground">Draft</h2>
          <p className="whitespace-pre-wrap text-muted">{draft}</p>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  rows = 1,
}: {
  label: string;
  value: string;
  onChange: (s: string) => void;
  rows?: number;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-foreground">{label}</span>
      {rows === 1 ? (
        <input
          className="mt-1 w-full rounded-lg border border-slate-300 bg-background px-3 py-2 dark:border-slate-600"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <textarea
          className="mt-1 w-full rounded-lg border border-slate-300 bg-background px-3 py-2 dark:border-slate-600"
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}

function buildDraft(p: { uni: string; whyNow: string; project: string; values: string }) {
  return `As an applicant to ${p.uni}, I bring a habit of turning ambiguous problem statements into measurable outcomes. ${p.whyNow}

My strongest proof point is practical: ${p.project} That experience taught me to negotiate trade-offs between latency, cost, and correctness — tensions I expect to wrestle with in graduate seminars and research labs alike.

Beyond technical depth, I care about how teams decide. ${p.values} I see ${p.uni} as the right place to sharpen both the craft and the judgment needed to build ML systems people can trust.

I am excited to contribute to labs that sit at the intersection of theory and deployment, and to return stronger to India’s product ecosystem with a global network and a clearer research north star.`;
}
