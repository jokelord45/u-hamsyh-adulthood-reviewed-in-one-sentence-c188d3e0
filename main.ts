import { mkdirSync, writeFileSync } from "node:fs";

// Adulthood, Reviewed in One Sentence: a one-star product review of being
// an adult — advertised as freedom, arrived as bills, laundry, and a
// Sunday-evening dread that can't be unsubscribed from.
const ENTRY =
  "Adulthood: ★☆☆☆☆ — advertised as freedom, arrived as bills, laundry, and a Sunday-evening dread I can't unsubscribe from.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
