import { mkdirSync, writeFileSync } from "node:fs";

// Adulthood, Reviewed in One Sentence: a one-star product review of being
// an adult — bought the freedom, got the bills, the laundry, and a
// Sunday-night dread subscription that can't be cancelled.
const ENTRY =
  "Adulthood: ★☆☆☆☆ — bought the freedom, got the bills, the laundry, and a Sunday-night dread subscription I can't cancel.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
