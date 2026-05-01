import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function ChronosPage() {
  const session = await getServerSession(authOptions);
  const sessionKey = session?.user?.email ?? session?.user?.name ?? "anon-session";

  const rows = await prisma.beaconNudge.findMany({
    where: { sessionKey, channel: "chronos_inngest" },
    orderBy: { createdAt: "desc" },
    take: 40,
  });

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Chronos · timeline & jobs</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Reminders enqueue to Prisma immediately; when{" "}
        <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">GET/POST /api/inngest</code>{" "}
        is wired through Inngest Cloud or Dev Server, events like{" "}
        <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">eduverse/chronos.reminder</code> flow to{" "}
        background workers.
      </p>
      <ul className="mt-8 space-y-3">
        {rows.length === 0 ? (
          <li className="text-sm text-muted">No reminders yet — ask Eva to schedule timeline nudges.</li>
        ) : (
          rows.map((row) => (
            <li
              key={row.id}
              className="rounded-xl border border-slate-200 bg-card px-4 py-3 text-sm dark:border-slate-800"
            >
              <p>{row.message}</p>
              <p className="mt-1 text-xs text-muted">
                {row.scheduledFor
                  ? `Scheduled ${row.scheduledFor.toISOString()}`
                  : "Queued"}
                · {new Date(row.createdAt).toLocaleString()}
              </p>
            </li>
          ))
        )}
      </ul>
      <p className="mt-8 text-xs text-muted">
        Cron refresh hook: nightly function registered in{" "}
        <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">src/inngest/functions.ts</code>.
      </p>
    </div>
  );
}
