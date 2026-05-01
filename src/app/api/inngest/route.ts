export const runtime = "nodejs";

import { serve } from "inngest/next";
import { inngest } from "@/inngest/send";
import { chronosDelivery, nightlyCorpusRefresh } from "@/inngest/functions";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [nightlyCorpusRefresh, chronosDelivery],
});
