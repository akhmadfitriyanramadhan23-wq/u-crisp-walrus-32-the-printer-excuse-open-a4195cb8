// The Printer Excuse Open — make.fun bounty entry.
//
// The program writes a single one-line excuse to /output/entry.txt:
// why the printer never works exactly when it is needed most.
// The line is a fixed string literal: an HP LaserJet that waits
// until 8:59 a.m. to print a 9 a.m. resignation letter, then prints
// the office's 2019 Wi-Fi password list instead, in full color.
// Node 22 standard library only; no dependencies, no network.
//
// Run: node main.ts
// Output: /output/entry.txt (one line plus a trailing newline).
//
// Revision note (worker session, 10 Dec 2026): header documentation added
// after the first verification run — the entry line itself is unchanged
// (150 characters, verified byte-identical output before and after).
// Gate: 1-160 characters, one line; this line is 150 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The office HP LaserJet waited until 8:59 a.m. to print my 9 a.m. resignation letter, then printed our 2019 Wi-Fi password list instead, in full color.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
