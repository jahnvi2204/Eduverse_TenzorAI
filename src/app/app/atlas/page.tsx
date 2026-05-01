"use client";

import { useEffect, useState } from "react";

type Uni = {
  id: string;
  name: string;
  country: string;
  city: string;
  program: string;
  annualFeeInr: number;
  admitScore: number;
  roiIndex: number;
};

export default function AtlasPage() {
  const [country, setCountry] = useState<string>("");
  const [rows, setRows] = useState<Uni[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const q = new URLSearchParams({ limit: "25" });
      if (country) q.set("country", country);
      const res = await fetch(`/api/universities?${q}`, { credentials: "include" });
      const data = await res.json();
      if (!cancelled) {
        setRows(data.universities ?? []);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [country]);

  return (
    <div>
      <h1 className="text-2xl font-bold">Atlas · 25-uni board</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Admit score and ROI index are seeded mock features — wire your Modal XGBoost predictor to
        replace <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">admitScore</code>.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <label className="text-sm font-medium text-muted">Country filter</label>
        <select
          className="rounded-lg border border-slate-300 bg-card px-3 py-2 text-sm dark:border-slate-600"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        >
          <option value="">All</option>
          {["USA", "Canada", "UK", "Germany", "India"].map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-muted dark:bg-slate-900">
            <tr>
              <th className="px-4 py-3">University</th>
              <th className="px-4 py-3">Program</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Fee / yr</th>
              <th className="px-4 py-3">P(admit)*</th>
              <th className="px-4 py-3">ROI idx*</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted">
                  Loading universities…
                </td>
              </tr>
            ) : (
              rows.map((u) => (
                <tr key={u.id} className="border-t border-slate-100 dark:border-slate-800">
                  <td className="px-4 py-3 font-medium">{u.name}</td>
                  <td className="px-4 py-3">{u.program}</td>
                  <td className="px-4 py-3 text-muted">
                    {u.city}, {u.country}
                  </td>
                  <td className="px-4 py-3">₹{(u.annualFeeInr / 100000).toFixed(1)}L</td>
                  <td className="px-4 py-3">{(u.admitScore * 100).toFixed(1)}%</td>
                  <td className="px-4 py-3">{(u.roiIndex * 100).toFixed(0)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted">* Illustrative only — not admission or lending advice.</p>
    </div>
  );
}
