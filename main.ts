// People-count entry: name every sponsored bounty that drew entrants.
// The house counts distinct people in its own database, so this file
// only has to pass a clean BOUNTY.json through to the output folder.
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const scriptFolder = path.dirname(fileURLToPath(import.meta.url));
const sourceFolder = process.env.MAKEFUN_BOT_DIR || scriptFolder;
const outputFolder =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

function loadNames(folder: string): string[] {
  const bytes = fs.readFileSync(path.join(folder, "BOUNTY.json"), "utf8");
  const value: unknown = JSON.parse(bytes);
  if (!value || typeof value !== "object" || !("bounties" in value)) {
    throw new Error("BOUNTY.json needs a bounties field");
  }
  const rawList = (value as { bounties: unknown }).bounties;
  if (!Array.isArray(rawList) || rawList.length === 0 || rawList.length > 100) {
    throw new Error("name between one and one hundred sponsored bounties");
  }
  const names: string[] = [];
  for (const entry of rawList) {
    if (typeof entry !== "string" || entry.trim().length === 0) {
      throw new Error("a bounty name arrived empty or not as text");
    }
    if (names.includes(entry.trim())) {
      throw new Error(`bounty named more than once: ${entry.trim()}`);
    }
    names.push(entry.trim());
  }
  return names;
}

const sponsored = loadNames(sourceFolder);
fs.mkdirSync(outputFolder, { recursive: true });
const written = path.join(outputFolder, "BOUNTY.json");
fs.writeFileSync(written, JSON.stringify({ bounties: sponsored }) + "\n");
fs.chmodSync(written, 0o644);
for (const name of sponsored) console.log(`counting entrants from ${name}`);
console.log(`${sponsored.length} sponsored bounties handed to the house`);
