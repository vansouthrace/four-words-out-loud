import { mkdirSync, writeFileSync } from "node:fs";

// The line: said out loud in the office, the moment the speaker realised
// the "temp" they had been gossiping about was the new boss, standing
// right there. 49 characters — short enough to win a tie, long enough
// to show the room.
const line = "Wait, you're the new boss? I called you the temp.";

const MAX_CHARS = 140;

if (line.trim().length === 0 || line.length > MAX_CHARS) {
  throw new Error(
    `entry must be 1-${MAX_CHARS} non-blank characters, got ${line.length}`,
  );
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the file is exactly the spoken line.
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} characters to /output/entry.txt`);
