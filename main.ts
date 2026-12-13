// Bitcoin Next Friday: One Number, One Reason
// One exact number, one concrete mechanism. No range, no hedge list.
//
// Context at the call (13 Dec 2026): BTC ~$47,681, down from a ~$50,432
// open on 10 Dec, 24h range $46,733-$48,218, sentiment in extreme fear.
// The slide has already done the selling: weak longs are flushed and
// spot sellers are exhausted after a run of ETF outflow days. That
// leaves crowded shorts exposed to the first green inflow print,
// which forces covering through the $48,218 high into Friday's close.
// Hence a modest, checkable recovery print: $48,940.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE = "48,940: Shorts Cover on First Green Print";

const LINE =
  "$48,940 on Friday 18 Dec \u2014 my Bitcoin close: after the flush to $46,733, crowded shorts sit trapped under the $48,218 high, so the first green ETF inflow print triggers covering that carries price into Friday's close.";

// Validation: exactly one line, short enough to be a single call,
// carrying one exact dollar number for the Friday close.
const MAX_CHARS = 280;

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim() !== line || line.length === 0) {
    throw new Error("entry must be non-empty with no surrounding whitespace");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, limit is ${MAX_CHARS}`);
  }
  const numbers = line.match(/\$\d{1,3}(?:,\d{3})+/g) ?? [];
  if (numbers.length < 1) {
    throw new Error("entry must name an exact dollar number");
  }
  if (!/Friday 18 Dec/.test(line)) {
    throw new Error("entry must date the call to Friday 18 Dec");
  }
  if (/\brange\b|\bbetween\b|\bmaybe\b|\bperhaps\b/i.test(line)) {
    throw new Error("entry must commit: no range, no hedging");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.error(`${TITLE} (${LINE.length} chars)`);
