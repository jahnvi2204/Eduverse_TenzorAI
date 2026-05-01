import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const country = searchParams.get("country") ?? undefined;
  const take = Math.min(Number(searchParams.get("limit") ?? "25") || 25, 50);

  const where = country ? { country } : {};

  const rows = await prisma.university.findMany({
    where,
    take,
    orderBy: [{ admitScore: "desc" }, { roiIndex: "desc" }],
  });

  return NextResponse.json({ universities: rows });
}
