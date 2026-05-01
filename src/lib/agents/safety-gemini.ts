import { z } from "zod";

/** Lightweight safety screen (Llama Guard proxy) using Gemini structured output. */
export async function screenUserInputSafety(text: string): Promise<{ ok: boolean; reason?: string }> {
  if (!process.env.GEMINI_API_KEY?.trim()) {
    return { ok: true, reason: "no_gemini_skip" };
  }
  try {
    const { generateObject } = await import("ai");
    const { google } = await import("@ai-sdk/google");

    const { object } = await generateObject({
      model: google("gemini-2.0-flash"),
      prompt: `You are EduVerse safety moderation. Decide if THIS student/education message is malicious (self-harm, illegal bypass, scams, hostile). Benign admissions/loan chatter is ALLOWED.\n\nMessage:\n${text.slice(0, 4200)}`,
      schema: z.object({
        allow: z.boolean(),
        reason: z.string().max(260),
      }),
    });

    return { ok: object.allow, reason: object.reason };
  } catch {
    return { ok: true, reason: "screen_error_fallback" };
  }
}
