// Entry for make.fun "The Excuse You Blurt Out After Wiping Production".
// Writes the single entry line to /output/entry.txt (one trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Don't panic, we have a read replica. Well. We have a diagram of one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${entry}\n`);
