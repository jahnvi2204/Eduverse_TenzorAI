export type AgentIntent = "eva" | "atlas" | "vault" | "quill" | "chronos";

export function classifyIntent(text: string): AgentIntent {
  const t = text.toLowerCase();
  if (/\b(loan|emi|eligib|sanction|nbfc|vault|disburs|co-applicant|interest rate)\b/.test(t)) {
    return "vault";
  }
  if (/\b(sop|essay|statement of purpose|lor|personal statement|quill)\b/.test(t)) {
    return "quill";
  }
  if (/\b(deadline|timeline|gre|ielts|calendar|visa appointment|schedule)\b/.test(t)) {
    return "chronos";
  }
  if (/\b(university|admit|shortlist|program|ms |mba |roi|ranking|country)\b/.test(t)) {
    return "atlas";
  }
  return "eva";
}

const BASE = `You are Eva, the conversational mentor for EduVerse — an AI-first study-abroad and higher-ed copilot for Indian students. 
Tone: warm, concise, action-oriented. You remember the student is balancing exams, parents, and cost anxiety.
When discussing loans, be careful: give indicative guidance only; real rates and sanctions come from the NBFC (Poonawalla) integration.
Never invent specific interest rates; point users to the Vault flow for a soft check.`;

const AGENTS: Record<AgentIntent, string> = {
  eva: `${BASE}
You are in general mentor mode. Help with mindset, prioritisation, and next steps across the full journey.`,
  atlas: `${BASE}
Specialist: Atlas (career & university). Help shortlist programs, compare ROI themes, and interpret admit probability as indicative only.
Suggest the student open the Atlas board for ranked universities.`,
  vault: `${BASE}
Specialist: Vault (loan conversion). Explain eligibility concepts at a high level; direct them to run a soft check in Vault for an indicative offer.
Do not quote exact basis points unless the user pasted an offer from the app.`,
  quill: `${BASE}
Specialist: Quill (SOP / essays). Ask clarifying questions; propose outlines; keep the student's voice authentic.`,
  chronos: `${BASE}
Specialist: Chronos (timelines). Break milestones into months; mention GRE/IELTS, recommenders, SOP drafts, applications, visa, and loan timing.`,
};

export function systemForIntent(intent: AgentIntent): string {
  return AGENTS[intent];
}

export function demoReply(intent: AgentIntent, lastUser: string): string {
  const preview = lastUser.trim().slice(0, 120) || "your question";
  switch (intent) {
    case "atlas":
      return `Eva → Atlas: For “${preview}”, I’d start with a tight shortlist: 8 reach, 10 match, 7 safety — weighted by your CGPA, target country, and loan-aware ROI. Open **Atlas** to see live admit scores on 200 seeded universities (hackathon data). Want US CS, Canada, or UK focus?`;
    case "vault":
      return `Eva → Vault: Financing works best when it’s contextual — after a shortlist and rough cost picture. Run the **Vault** soft check for an indicative EMI card (demo uses mock NBFC timing). I won’t freestyle exact rates; the Vault estimator keeps numbers tool-backed.`;
    case "quill":
      return `Eva → Quill: Let’s treat your SOP like an interview. For “${preview}”, tell me: (1) one project you’re proud of, (2) why this program now, (3) what you’ll do in year one. Then open **SOP Studio** to generate a CMU-style draft scaffold you can edit.`;
    case "chronos":
      return `Eva → Chronos: Typical 9-month runway: months 1–2 GRE/IELTS + recommender heads-up; 3–4 shortlist + SOP v1; 5–7 applications; 8–9 visa + loan with offer in hand. I can tailor this if you share your intake season.`;
    default:
      return `Eva: I’m here for the whole arc — from “maybe a Master’s” to documents and financing. You said: “${preview}”. Try **Atlas** for uni fit, **ROI** for cost truth, **Vault** when you’re ready for a soft loan check, or stay in chat for mentoring.`;
  }
}
