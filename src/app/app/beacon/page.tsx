import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function BeaconPage() {
  const session = await getServerSession(authOptions);
  const sessionKey = session?.user?.email ?? session?.user?.name ?? "anon-session";

  const rows = await prisma.beaconNudge.findMany({
    where: { sessionKey },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  const growth = rows.filter((r) => r.channel === "in_app");

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Beacon · growth nudges</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Every <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">beacon_log_growth_nudge</code> LangGraph tool
        call lands here — simulating Beacon&apos;s programmatic retention loop.
      </p>
      <ul className="mt-8 space-y-3">
        {growth.length === 0 ? (
          <li className="text-sm text-muted">No Beacon nudges yet — Eva can log streaks/WhatsApp-ready copy.</li>
        ) : (
          growth.map((row) => (
            <li
              key={row.id}
              className="rounded-xl border border-slate-200 bg-card px-4 py-3 text-sm dark:border-slate-800"
            >
              <p>{row.message}</p>
              <p className="mt-1 text-xs text-muted">{new Date(row.createdAt).toLocaleString()}</p>
            </li>
          ))
        )}
      </ul>
      <p className="mt-6 text-sm">
        Chronos-linked rows stay in{" "}
        <Link href="/app/chronos" className="text-accent hover:underline">
          Chronos
        </Link>
        .
      </p>
    </div>
  );
}
