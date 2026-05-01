/** Passport / visa high-level checklist by destination (consult embassy for authoritative rules). */

export const VISA_CHECKLISTS: Record<string, string> = {
  USA: [
    "- I‑20 after admit; pay SEVIS fee",
    "- DS‑160 completion + visa fee",
    "- Financial docs + ties to India narrative",
    "- Consular interview practice (Passport mock interview tool)",
    "- Plan issuance timing vs program start date",
  ].join("\n"),
  Canada: [
    "- Provincial attestation letter (PAL) pathways where applicable",
    "- SDS vs non‑SDS documentary bundle",
    "- GIC (where relevant) before visa submission timing",
    "- Biometrics appointment scheduling buffers",
    "- Medical exam timelines if flagged",
  ].join("\n"),
  UK: [
    "- CAS from university once conditions met",
    "- Financial proof patterns (28‑day rule where applicable)",
    "- Health surcharge + TB test if relevant",
    "- Credibility interview prep",
  ].join("\n"),
};

export function visaChecklistFor(country: string): string {
  const key = Object.keys(VISA_CHECKLISTS).find(
    (k) => k.toLowerCase() === country.trim().toLowerCase(),
  );
  const body = key ? VISA_CHECKLISTS[key] : Object.values(VISA_CHECKLISTS).join("\n---\n");
  return `# Visa checklist (${key ?? "multi-region"})\n${body}`;
}
