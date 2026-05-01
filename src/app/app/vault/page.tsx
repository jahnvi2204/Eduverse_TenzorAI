"use client";

import { useState } from "react";

export default function VaultPage() {
  const [principalLakh, setPrincipalLakh] = useState(40);
  const [tenureYears, setTenureYears] = useState(12);
  const [rate, setRate] = useState(11.2);
  const [phase, setPhase] = useState<"idle" | "checking" | "done">("idle");
  const [offer, setOffer] = useState<{ emi: number; principal: number } | null>(null);

  function softCheck() {
    setPhase("checking");
    setOffer(null);
    const P = principalLakh * 100000;
    const r = rate / 100 / 12;
    const n = tenureYears * 12;
    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    window.setTimeout(() => {
      setOffer({ emi, principal: P });
      setPhase("done");
    }, 1800);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Vault · soft eligibility → indicative offer</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Deck flow: after shortlist + ROI, Eva unlocks financing contextually. This UI mocks the 8s
        indicative offer — integrate Poonawalla sandbox APIs when available.
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-card p-6 dark:border-slate-800">
          <label className="block text-sm">
            <span className="text-muted">Principal (₹ lakh)</span>
            <input
              type="range"
              min={10}
              max={80}
              value={principalLakh}
              onChange={(e) => setPrincipalLakh(Number(e.target.value))}
              className="mt-2 w-full accent-accent"
            />
            <div className="font-mono text-lg">{principalLakh}L</div>
          </label>
          <label className="block text-sm">
            <span className="text-muted">Tenure (years)</span>
            <input
              type="range"
              min={5}
              max={15}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="mt-2 w-full accent-accent"
            />
            <div className="font-mono text-lg">{tenureYears} years</div>
          </label>
          <label className="block text-sm">
            <span className="text-muted">Indicative rate % (tool-backed in prod)</span>
            <input
              type="range"
              min={9}
              max={14}
              step={0.1}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="mt-2 w-full accent-accent"
            />
            <div className="font-mono text-lg">{rate.toFixed(1)}%</div>
          </label>
          <button
            type="button"
            onClick={softCheck}
            disabled={phase === "checking"}
            className="w-full rounded-xl bg-accent py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            {phase === "checking" ? "Running soft check…" : "Run soft check (demo ~1.8s)"}
          </button>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-card p-6 dark:border-slate-800">
          {phase === "done" && offer ? (
            <div>
              <h2 className="text-lg font-semibold text-emerald-700 dark:text-emerald-400">
                Indicative offer ready
              </h2>
              <p className="mt-2 text-sm text-muted">
                Principal <strong>₹{(offer.principal / 100000).toFixed(1)}L</strong> · Rate{" "}
                <strong>{rate.toFixed(1)}%</strong> · Tenure <strong>{tenureYears}y</strong>
              </p>
              <p className="mt-4 text-3xl font-bold tracking-tight">
                ₹{Math.round(offer.emi).toLocaleString("en-IN")}
                <span className="text-base font-normal text-muted"> /mo EMI</span>
              </p>
              <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm dark:bg-slate-900">
                <strong>AI auto-fill (mock):</strong> 80% of the NBFC form prefilled from EduVerse
                profile + document vault — confetti in the demo recording optional 🎉
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted">
              Run a soft check to see the dynamic offer card with live EMI as you move sliders —
              mirroring the judge walkthrough at 3:20 in the deck.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
