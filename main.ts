import { mkdirSync, writeFileSync } from "node:fs";

// The Router's Alibi — one comedic line, first-person router POV.
// 121 characters, well under the 140-character gate.
const ENTRY =
  "I dropped you mid-sentence on purpose — after 47 restarts without a single thank-you, I just wanted to be heard for once.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
