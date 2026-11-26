import { mkdirSync, writeFileSync } from "node:fs";

// One-line apology from a smart speaker that misheard its owner:
// "order more paper towels" became "order more existential dread".
const entry =
  "Sorry, I heard 'order more paper towels' as 'order more existential dread,' a crate arrives Tuesday and your therapist has been notified.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
