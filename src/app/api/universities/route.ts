import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const country = searchParams.get("country") ?? undefined;
  const take = Math.min(Number(searchParams.get("limit") ?? "25") || 25, 50);

  const where = country ? { country } : {};

  try {
    const rows = await prisma.university.findMany({
      where,
      take,
      orderBy: [{ admitScore: "desc" }, { roiIndex: "desc" }],
    });

    return NextResponse.json({ universities: rows });
  } catch {
    return NextResponse.json(
      {
        universities: [],
        error:
          "Database not ready — from the repo root run: npm run db:push && npm run db:seed",
      },
      { status: 503 },
    );
  }
}
