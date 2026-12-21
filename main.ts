// That Noise Is a $400 Warning — a dad's reply, in dad order of priorities.
//
// The text is assembled the way a dad actually texts: the one-letter
// acknowledgment of whatever his kid said, the relayed hello from Mom,
// then the unsolicited car diagnosis he has clearly been saving up,
// a Saturday deadline, and the signature he adds to a thread that
// already shows his name.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

const beats = [
  "K.",
  "Your mother says hi.",
  "Also that noise your car makes is not 'character,' it's a $400 warning.",
  "Bring it Saturday.",
  "-Dad",
];

const text = beats.join(" ");

if (text.length > MAX_CHARS) {
  throw new Error(`dad text is ${text.length} chars, gate allows ${MAX_CHARS}`);
}
if (!text.endsWith("-Dad")) {
  throw new Error("a dad text without the signature is just a text");
}
if (!text.includes("Your mother says hi")) {
  throw new Error("Mom's hello is not optional");
}
if (!text.includes("$400 warning") || !text.includes("Bring it Saturday")) {
  throw new Error("the diagnosis needs its price tag and its Saturday");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length}/${MAX_CHARS} chars: ${text}`);
