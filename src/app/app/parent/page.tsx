"use client";

import { useEffect, useState } from "react";
import { readOnboardingProfile } from "@/lib/onboarding-storage";

export default function ParentPage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [name, setName] = useState("scholar");

  useEffect(() => {
    const p = readOnboardingProfile();
    if (p?.firstName) setName(p.firstName);
  }, []);

  const copy =
    lang === "en"
      ? {
          title: "Parent mode · co-applicant view",
          lead: `You’re viewing ${name}’s journey in simplified language. EduVerse captures income, KYC, and EMI comfort early so the NBFC sees a complete picture — not a panic upload 30 days before fees.`,
          emi: "Illustrative EMI (Vault tab has the interactive offer)",
          foot: "Vernacular voice + WhatsApp nudges ship post-hackathon; this page proves the parent-as-first-class-user story from the deck.",
        }
      : {
          title: "अभिभावक मोड · सह-आवेदक दृश्य",
          lead: `${name} की पढ़ाई की योजना को सरल भाषा में देखें। EduVerse आय, KYC और EMI की जानकारी जल्दी इकट्ठा करता है ताकि बैंक/एनबीएफसी को पूरा चित्र मिले — फीस से ठीक पहले हड़बड़ी नहीं।`,
          emi: "संकेतक EMI (विवरण Vault टैब में)",
          foot: "व्हाट्सऐप और पूरी द्विभाषिक अनुभव हकाथॉन के बाद; यह पेज डेक के 'parent as second user' को दिखाता है।",
        };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">{copy.title}</h1>
        <div className="flex rounded-full border border-slate-200 p-0.5 dark:border-slate-700">
          <button
            type="button"
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${lang === "en" ? "bg-accent text-white" : "text-muted"}`}
            onClick={() => setLang("en")}
          >
            English
          </button>
          <button
            type="button"
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${lang === "hi" ? "bg-accent text-white" : "text-muted"}`}
            onClick={() => setLang("hi")}
          >
            हिंदी
          </button>
        </div>
      </div>
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">{copy.lead}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { k: lang === "en" ? "Co-applicant" : "सह-आवेदक", v: "Pre-captured in Vault flow" },
          { k: lang === "en" ? "EMI comfort" : "EMI आराम", v: "Slider + scenarios" },
          { k: lang === "en" ? "Documents" : "दस्तावेज़", v: "Vault auto-attach (mock)" },
        ].map((row) => (
          <div key={row.k} className="rounded-2xl border border-slate-200 bg-card p-4 dark:border-slate-800">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted">{row.k}</div>
            <div className="mt-1 font-medium text-foreground">{row.v}</div>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 dark:border-slate-600 dark:bg-slate-900/40">
        <h2 className="font-semibold text-foreground">{copy.emi}</h2>
        <p className="mt-2 text-sm text-muted">
          Example: ₹40L @ 11.2% for 12 years ≈ ₹{" "}
          <span className="font-mono font-semibold text-foreground">55,200</span> / month (illustrative
          only).
        </p>
        <p className="mt-4 text-xs text-muted">{copy.foot}</p>
      </div>
    </div>
  );
}
