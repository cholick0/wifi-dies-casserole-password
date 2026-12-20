import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Wi-Fi Dies, One Sentence: The Funny Backup Plan (make.fun bounty).
// The judge brief weighs, in order: a funny single sentence stating a plan
// for when the Wi-Fi dies; a specific, surprising idea instead of a shrug
// about being bored; staying inside the limits (one sentence, no links, no
// account names, no personal details, no file references); clean read-aloud
// wording with no filler; and a line a listener would repeat to a friend.
//
// Drafting notes: router-CPR and hostage-negotiation restarts are the jokes
// everyone reaches for, so the plan here leaves the house instead — a
// casserole as a bribe, a suddenly warm smile, and the punchline landing
// on the one thing the neighbor has that the narrator actually wants.
const ENTRY =
  "When the Wi-Fi dies, I knock on my neighbor's door with a casserole and the warm smile of a man who just remembered friendship has a password.";

// Self-check against the sealed gate and the stated limits before writing:
// 1-240 characters, not only whitespace, exactly one sentence, and no
// links or account names. Failing loudly here beats an invalid entry.
function validateEntry(entry: string): number {
  const chars = [...entry];
  if (chars.length < 1 || chars.length > 240) {
    throw new Error(`entry is ${chars.length} characters, must be 1-240`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const sentenceEnds = entry.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEnds.length !== 1 || !/[.!?]$/.test(entry)) {
    throw new Error("entry must be exactly one sentence");
  }
  if (/https?:\/\/|www\.|@/.test(entry)) {
    throw new Error("entry must carry no links or account names");
  }
  return chars.length;
}

const charCount = validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, ENTRY, "utf8");

// Read-back verification as raw bytes, so no encoding normalisation can
// hide a change between the entry above and the file the judge reads.
// The output folder itself is never deleted or recreated: the grader
// mounts it as a volume.
const readBack = readFileSync(outPath);
if (!readBack.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back mismatch: entry.txt does not match ENTRY");
}
console.log(`wrote ${charCount} characters to ${outPath} (verified byte-for-byte)`);
