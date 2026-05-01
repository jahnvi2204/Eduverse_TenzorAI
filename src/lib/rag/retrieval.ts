import { prisma } from "@/lib/prisma";
import { LOAN_CORPUS_CHUNKS } from "@/lib/corpus/loan-rules";
import { cosineSimilarity, getGeminiEmbedder } from "@/lib/rag/embed-utils";

async function embedOne(text: string): Promise<number[] | null> {
  const embedder = getGeminiEmbedder();
  if (!embedder) return null;
  return embedder.embedQuery(text);
}

export async function ensureLoanCorpusEmbeddings(): Promise<void> {
  const embedder = getGeminiEmbedder();
  if (!embedder) return;

  const existing = await prisma.corpusChunk.count({ where: { sourceType: "loan_doc" } });
  if (existing >= LOAN_CORPUS_CHUNKS.length) return;

  await prisma.corpusChunk.deleteMany({ where: { sourceType: "loan_doc" } });
  const vectors = await embedder.embedDocuments(LOAN_CORPUS_CHUNKS);

  await prisma.$transaction(
    LOAN_CORPUS_CHUNKS.map((content, i) =>
      prisma.corpusChunk.create({
        data: {
          sourceType: "loan_doc",
          sourceRef: `loan:${i}`,
          content,
          embedding: JSON.stringify(vectors[i] ?? []),
        },
      }),
    ),
  );
}

export async function ensureUniversityChunksPartial(limit = 60): Promise<void> {
  const embedder = getGeminiEmbedder();
  if (!embedder) return;

  const uniCount = await prisma.university.count();
  if (uniCount === 0) return;

  const have = await prisma.corpusChunk.count({ where: { sourceType: "university" } });
  const target = Math.min(limit, uniCount);
  if (have >= target && target > 0) return;

  const universities = await prisma.university.findMany({
    orderBy: { admitScore: "desc" },
    take: target,
  });
  await prisma.corpusChunk.deleteMany({ where: { sourceType: "university" } });

  const texts = universities.map(
    (u) =>
      `${u.name} | ${u.country} · ${u.city} | ${u.program} | annual tuition INR ~${u.annualFeeInr}; admitSignal=${u.admitScore}; roiSignal=${u.roiIndex}`,
  );

  const vectors = await embedder.embedDocuments(texts);

  await prisma.$transaction(
    universities.map((u, i) =>
      prisma.corpusChunk.create({
        data: {
          sourceType: "university",
          sourceRef: u.id,
          content: texts[i],
          embedding: JSON.stringify(vectors[i] ?? []),
        },
      }),
    ),
  );
}

export async function retrieveHybridContext(query: string, topK = 7): Promise<string> {
  await ensureLoanCorpusEmbeddings().catch(() => {});
  await ensureUniversityChunksPartial().catch(() => {});

  const qVec = await embedOne(query.trim().slice(0, 1600));
  if (!qVec) {
    return "(RAG embeddings unavailable — set GEMINI_API_KEY.)";
  }

  const chunks = await prisma.corpusChunk.findMany({
    select: { content: true, embedding: true, sourceType: true },
  });

  const scored = chunks
    .map((c) => {
      let parsed: number[] = [];
      try {
        parsed = JSON.parse(c.embedding) as number[];
      } catch {
        parsed = [];
      }
      return { ...c, score: cosineSimilarity(qVec, parsed) };
    })
    .filter((c) => c.score > 0.05)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  if (!scored.length) return "(No corpus overlap — embed corpus after seed.)";

  return scored.map((s, i) => `[${i + 1} · ${s.sourceType}] ${s.content}`).join("\n");
}
