// Wallet After Payday — make.fun entry
// "Your Wallet the Day After Payday: One Honest Line"
// Writes one honest line, in the wallet's own voice, to /output/entry.txt.
// Gate: UTF-8 text of 1-200 characters, not only white space, one line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Revision: exact amounts, the wallet reduced to an inventory of what is
// left inside it, and the unpaid promise (rent) as the closing punch.
const ENTRY =
  "Yesterday you called me rich; today I'm $7.03, a $180 'on sale' sneaker receipt, $42 of delivery sushi, and the speech you'll give the landlord about rent being 'a little late.'";

function checkEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

checkEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Byte-for-byte read-back: what the grader reads must be exactly ENTRY,
// with no trailing newline pushing it over the gate or splitting the line.
const written = readFileSync("/output/entry.txt");
if (!written.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt (verified)`);
