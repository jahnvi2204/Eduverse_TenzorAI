export type OnboardingProfile = {
  firstName: string;
  goal: string;
  targetCountries: string;
  cgpa: string;
  intake: string;
};

const KEY = "eduverse_onboarding";

export function readOnboardingProfile(): OnboardingProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as OnboardingProfile;
  } catch {
    return null;
  }
}

export function writeOnboardingProfile(p: OnboardingProfile) {
  localStorage.setItem(KEY, JSON.stringify(p));
}
