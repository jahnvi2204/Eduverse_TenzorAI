"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { writeOnboardingProfile, type OnboardingProfile } from "@/lib/onboarding-storage";

const steps = ["Welcome", "Goals", "Academics", "Done"] as const;

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<OnboardingProfile>({
    firstName: "",
    goal: "MS CS",
    targetCountries: "USA, Canada",
    cgpa: "8.6",
    intake: "Fall 2026",
  });

  function next() {
    if (step < steps.length - 1) setStep(step + 1);
    else {
      writeOnboardingProfile(data);
      router.push("/app/chat");
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-lg px-4 py-12">
        <div className="mb-8 flex gap-2">
          {steps.map((label, i) => (
            <div
              key={label}
              className={`h-1 flex-1 rounded-full ${i <= step ? "bg-accent" : "bg-slate-200 dark:bg-slate-700"}`}
            />
          ))}
        </div>

        {step === 0 && (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Hi — I&apos;m Eva. Who should I remember?</h1>
            <p className="text-muted">
              This mirrors the deck&apos;s 60-second wizard: we&apos;ll personalise Atlas, ROI, and
              Vault with your basics.
            </p>
            <label className="block text-sm font-medium">First name</label>
            <input
              className="w-full rounded-xl border border-slate-300 bg-card px-4 py-3 text-foreground outline-none ring-accent focus:ring-2 dark:border-slate-600"
              value={data.firstName}
              placeholder="Aanya"
              onChange={(e) => setData({ ...data, firstName: e.target.value })}
            />
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">What are you aiming for?</h1>
            <label className="block text-sm font-medium">Primary goal</label>
            <select
              className="w-full rounded-xl border border-slate-300 bg-card px-4 py-3 dark:border-slate-600"
              value={data.goal}
              onChange={(e) => setData({ ...data, goal: e.target.value })}
            >
              {["MS CS", "MS Data Science", "MBA", "MEng", "MS AI"].map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            <label className="block text-sm font-medium">Target countries</label>
            <input
              className="w-full rounded-xl border border-slate-300 bg-card px-4 py-3 dark:border-slate-600"
              value={data.targetCountries}
              onChange={(e) => setData({ ...data, targetCountries: e.target.value })}
            />
            <label className="block text-sm font-medium">Intake</label>
            <input
              className="w-full rounded-xl border border-slate-300 bg-card px-4 py-3 dark:border-slate-600"
              value={data.intake}
              onChange={(e) => setData({ ...data, intake: e.target.value })}
            />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Academic snapshot</h1>
            <label className="block text-sm font-medium">CGPA (scale 10)</label>
            <input
              type="number"
              step="0.01"
              className="w-full rounded-xl border border-slate-300 bg-card px-4 py-3 dark:border-slate-600"
              value={data.cgpa}
              onChange={(e) => setData({ ...data, cgpa: e.target.value })}
            />
            <p className="text-sm text-muted">
              Admit scores in Atlas are mock calibrated curves for the hackathon — swap in your
              Modal XGBoost endpoint when ready.
            </p>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">You&apos;re set, {data.firstName || "scholar"}.</h1>
            <p className="text-muted">
              Eva will greet you by context on chat. Open <strong>Atlas</strong> for your 25-uni
              board, <strong>ROI</strong> for cost + EMI truth, and <strong>Vault</strong> when
              you&apos;re ready for a soft loan check.
            </p>
          </div>
        )}

        <div className="mt-10 flex justify-between gap-4">
          {step > 0 ? (
            <button
              type="button"
              className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium dark:border-slate-600"
              onClick={() => setStep(step - 1)}
            >
              Back
            </button>
          ) : (
            <Link href="/" className="py-2.5 text-sm text-muted hover:text-foreground">
              Cancel
            </Link>
          )}
          <button
            type="button"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            disabled={step === 0 && !data.firstName.trim()}
            onClick={next}
          >
            {step === steps.length - 1 ? "Enter EduVerse" : "Continue"}
          </button>
        </div>
      </main>
    </>
  );
}
