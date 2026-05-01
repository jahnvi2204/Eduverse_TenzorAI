"use client";

import { useState } from "react";

export default function PredictDemoPage() {
  const [cgpa, setCgpa] = useState("8.4");
  const [country, setCountry] = useState("USA");
  const [json, setJson] = useState<string>("");
  const [err, setErr] = useState<string>("");
  const [loading, setLoading] = useState(false);

  async function run() {
    setLoading(true);
    setErr("");
    setJson("");
    const res = await fetch("/api/predict/admit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        cgpa: Number(cgpa),
        country,
      }),
    });
    const body = await res.text();
    setLoading(false);
    if (!res.ok) {
      setErr(body);
      return;
    }
    setJson(body);
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Admit predictor · Gemini surrogate</h1>
        <p className="mt-2 text-sm text-muted">
          Deck pitched XGBoost on Modal — here we return structured JSON from Gemini for demos. Not a
          production risk model.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex flex-1 flex-col text-sm">
          CGPA (6–10)
          <input
            className="mt-1 rounded-lg border border-slate-700 bg-card px-3 py-2 text-foreground"
            value={cgpa}
            onChange={(e) => setCgpa(e.target.value)}
          />
        </label>
        <label className="flex flex-1 flex-col text-sm">
          Target country
          <input
            className="mt-1 rounded-lg border border-slate-700 bg-card px-3 py-2 text-foreground"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          />
        </label>
        <button
          type="button"
          onClick={() => void run()}
          disabled={loading}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-50"
        >
          {loading ? "Running…" : "Run estimate"}
        </button>
      </div>
      {err ? <pre className="whitespace-pre-wrap text-sm text-red-300">{err}</pre> : null}
      {json ? (
        <pre className="whitespace-pre-wrap rounded-xl border border-slate-700 bg-slate-950/40 p-4 text-xs leading-relaxed">
          {(() => {
            try {
              return JSON.stringify(JSON.parse(json), null, 2);
            } catch {
              return json;
            }
          })()}
        </pre>
      ) : null}
    </div>
  );
}
