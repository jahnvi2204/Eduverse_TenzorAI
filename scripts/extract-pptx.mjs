/**
 * Extract a .pptx (OOXML zip) to a folder — no nested PowerShell, no .pptx Expand-Archive bug.
 * Usage:
 *   node scripts/extract-pptx.mjs [path-to-deck.pptx] [output-dir]
 *   node scripts/extract-pptx.mjs --text [path-to-deck.pptx]
 *
 * If the path is omitted, common locations are tried (repo root, docs/, d:\\project\\Eduverse\\).
 */
import AdmZip from "adm-zip";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "fs";
import { basename, dirname, join, resolve } from "path";
import { tmpdir } from "os";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "..");

function findDefaultDeck() {
  const candidates = [
    join(repoRoot, "EduVerse-Hackathon-Deck.pptx"),
    join(repoRoot, "docs", "EduVerse-Hackathon-Deck.pptx"),
    join(dirname(repoRoot), "hackathon-doc", "EduVerse-Hackathon-Deck.pptx"),
    "d:\\project\\Eduverse\\EduVerse-Hackathon-Deck.pptx",
    "D:\\project\\Eduverse\\EduVerse-Hackathon-Deck.pptx",
  ];
  for (const p of candidates) {
    if (existsSync(p)) return p;
  }
  return null;
}

function extractTo(pptxPath, outDir) {
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  const zip = new AdmZip(pptxPath);
  zip.extractAllTo(outDir, true);
}

function slideTextRegex(extractRoot) {
  const slidesDir = join(extractRoot, "ppt", "slides");
  if (!existsSync(slidesDir)) return "";
  const files = readdirSync(slidesDir)
    .filter((f) => /^slide\d+\.xml$/i.test(f))
    .sort((a, b) => Number(a.match(/\d+/)?.[0] ?? 0) - Number(b.match(/\d+/)?.[0] ?? 0));

  const lines = [];
  for (const file of files) {
    const xml = readFileSync(join(slidesDir, file), "utf8");
    const texts = [];
    const re = /<a:t[^>]*>([^<]*)<\/a:t>/g;
    let m;
    while ((m = re.exec(xml)) !== null) {
      const t = m[1]?.trim();
      if (t) texts.push(t);
    }
    if (texts.length) {
      lines.push(`--- ${file} ---`);
      lines.push(texts.join(" | "));
      lines.push("");
    }
  }
  return lines.join("\n");
}

function main() {
  const argv = process.argv.slice(2);
  const textMode = argv.includes("--text");
  const rest = argv.filter((a) => a !== "--text");

  let pptxPath = rest[0];
  let outDir = rest[1];

  if (!pptxPath) {
    pptxPath = findDefaultDeck();
    if (!pptxPath) {
      console.error(
        "No deck path passed and no default found. Copy EduVerse-Hackathon-Deck.pptx into the repo or pass the full path.\n" +
          'Example: node scripts/extract-pptx.mjs "D:\\project\\Eduverse\\EduVerse-Hackathon-Deck.pptx"',
      );
      process.exit(1);
    }
    console.error(`Using deck: ${pptxPath}`);
  } else {
    pptxPath = resolve(pptxPath);
  }

  if (!existsSync(pptxPath)) {
    console.error(`File not found: ${pptxPath}`);
    process.exit(1);
  }

  if (!outDir) {
    outDir = join(tmpdir(), "eduverse_pptx_extract");
  } else {
    outDir = resolve(outDir);
  }

  extractTo(pptxPath, outDir);
  console.log(`Extracted ${basename(pptxPath)} → ${outDir}`);

  if (textMode) {
    const body = slideTextRegex(outDir);
    const outTxt = join(repoRoot, "deck-text-extract.txt");
    writeFileSync(outTxt, body, "utf8");
    console.log(`Wrote slide text: ${outTxt}`);
  }
}

main();
