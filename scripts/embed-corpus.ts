/**
 * Pre-compute embeddings after `npm run db:seed`.
 * Requires GEMINI_API_KEY + DATABASE_URL in `.env.local`.
 */
import { config } from "dotenv";

config({ path: ".env.local" });
config({ path: ".env" });

async function main() {
  const { prisma } = await import("../src/lib/prisma");
  const { ensureLoanCorpusEmbeddings, ensureUniversityChunksPartial } = await import(
    "../src/lib/rag/retrieval"
  );

  const uni = await prisma.university.count();
  if (uni === 0) {
    console.error("No universities found — run prisma db seed first.");
    process.exit(1);
  }

  await ensureLoanCorpusEmbeddings();
  await ensureUniversityChunksPartial(100);
  const n = await prisma.corpusChunk.count();
  console.log(`Corpus chunks indexed: ${n}`);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
