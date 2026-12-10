// The Printer Excuse Open — one line, the funniest excuse for why the
// printer never works exactly when you need it most.
// Node 22 stdlib only, deterministic: writes the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "HP in Room 4 printed my boarding pass at 6 a.m., then ate the Hartono contract at 8:59, blinked twice, and taped a note to its tray: 'Out of office — forever.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
