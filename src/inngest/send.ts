import { Inngest } from "inngest";

export const inngest = new Inngest({ id: "eduverse" });

export async function sendChronosReminder(payload: {
  sessionKey: string;
  message: string;
  isoTime?: string;
}): Promise<void> {
  await inngest.send({
    name: "eduverse/chronos.reminder",
    data: payload,
  });
}
