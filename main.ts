// Last Words at 1 Percent — the phone's last words at 1% battery.
//
// The joke: the phone heroically clings to 1% for hours, not to say
// something profound, but to blame the owner's 47 unclosed background apps
// for killing it — and then it dies mid-sentence, mid-accusation, so the
// punchline is the phone's own death cutting its last words off. The setup
// is a true dying-battery detail (1% outlasting all expectations); the
// punchline is performed, not explained.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I held 1% since lunch just so I could tell you: your 47 open apps are why I'm\u2014";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("Verification failed: entry.txt does not match LINE");
}
if (back.endsWith("\n")) {
  throw new Error("Verification failed: trailing newline present");
}

console.log(`chars: ${LINE.length}`);
console.log(LINE);
