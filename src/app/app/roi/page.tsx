"use client";

import { useMemo, useState } from "react";

function formatInr(n: number) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1)} L`;
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

export default function RoiPage() {
  const [years, setYears] = useState(2);
  const [feePerYearLakh, setFeePerYearLakh] = useState(45);
  const [livingPerYearLakh, setLivingPerYearLakh] = useState(18);
  const [startingSalaryLakh, setStartingSalaryLakh] = useState(55);
  const [growthPct, setGrowthPct] = useState(12);
  const [ratePct, setRatePct] = useState(11.2);
  const [tenureYears, setTenureYears] = useState(12);

  const { totalCost, fiveYearIncome, emi, simplePaybackYears } = useMemo(() => {
    const fee = feePerYearLakh * 100000 * years;
    const living = livingPerYearLakh * 100000 * years;
    const totalCost = fee + living;
    let inc = 0;
    let sal = startingSalaryLakh * 100000;
    for (let y = 0; y < 5; y++) {
      inc += sal;
      sal *= 1 + growthPct / 100;
    }
    const P = totalCost;
    const r = ratePct / 100 / 12;
    const n = tenureYears * 12;
    const emi =
      r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const simplePaybackYears =
      startingSalaryLakh > 0 ? totalCost / (startingSalaryLakh * 100000) : 0;
    return { totalCost, fiveYearIncome: inc, emi, simplePaybackYears };
  }, [years, feePerYearLakh, livingPerYearLakh, startingSalaryLakh, growthPct, ratePct, tenureYears]);

  return (
    <div>
      <h1 className="text-2xl font-bold">Loan-aware ROI calculator</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Deck promise: show sticker shock early with Poonawalla EMI scenarios — numbers here are
        interactive only.
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-card p-6 dark:border-slate-800">
          <h2 className="font-semibold">Cost assumptions</h2>
          <Slider label="Program length (years)" min={1} max={3} value={years} onChange={setYears} />
          <Slider
            label="Tuition (₹L / year)"
            min={8}
            max={80}
            value={feePerYearLakh}
            onChange={setFeePerYearLakh}
          />
          <Slider
            label="Living (₹L / year)"
            min={6}
            max={40}
            value={livingPerYearLakh}
            onChange={setLivingPerYearLakh}
          />
          <h2 className="pt-4 font-semibold">Income glide path (rough)</h2>
          <Slider
            label="Starting package (₹L)"
            min={15}
            max={120}
            value={startingSalaryLakh}
            onChange={setStartingSalaryLakh}
          />
          <Slider label="YoY growth %" min={0} max={25} value={growthPct} onChange={setGrowthPct} />
          <h2 className="pt-4 font-semibold">Loan terms (Vault-style)</h2>
          <Slider label="Rate % APR" min={8} max={16} step={0.1} value={ratePct} onChange={setRatePct} />
          <Slider label="Tenure (years)" min={5} max={20} value={tenureYears} onChange={setTenureYears} />
        </div>
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-card p-6 shadow-soft dark:border-slate-800">
          <h2 className="font-semibold">Snapshot</h2>
          <dl className="grid grid-cols-1 gap-3 text-sm">
            <div className="flex justify-between border-b border-slate-100 py-2 dark:border-slate-800">
              <dt className="text-muted">Total cost of attendance</dt>
              <dd className="font-semibold">{formatInr(totalCost)}</dd>
            </div>
            <div className="flex justify-between border-b border-slate-100 py-2 dark:border-slate-800">
              <dt className="text-muted">5-year income (illustrative)</dt>
              <dd className="font-semibold">{formatInr(fiveYearIncome)}</dd>
            </div>
            <div className="flex justify-between border-b border-slate-100 py-2 dark:border-slate-800">
              <dt className="text-muted">EMI ({tenureYears}y @ {ratePct}%)</dt>
              <dd className="font-semibold">{formatInr(emi)}/mo</dd>
            </div>
            <div className="flex justify-between py-2">
              <dt className="text-muted">Naive payback vs starting salary</dt>
              <dd className="font-semibold">{simplePaybackYears.toFixed(1)} yrs</dd>
            </div>
          </dl>
          <p className="text-xs leading-relaxed text-muted">
            When the student has three schools shortlisted and has stared at this screen, Eva (deck)
            nudges a soft Vault check — try the Vault tab for the indicative offer card.
          </p>
        </div>
      </div>
    </div>
  );
}

function Slider({
  label,
  min,
  max,
  step = 1,
  value,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="block text-sm">
      <span className="flex justify-between text-muted">
        <span>{label}</span>
        <span className="font-mono text-foreground">{value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 w-full accent-accent"
      />
    </label>
  );
}
