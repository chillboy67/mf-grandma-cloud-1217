// Explain Your Job to Grandma in One Line — one sentence, at most 25 words.
const line =
  "Grandma, I'm a cloud engineer: I rent invisible filing cabinets to companies, then get called when their rain leaks.";

// Self-check: one line, one sentence, at most 25 words (this line: 19).
const words = line.trim().split(/\s+/).length;
if (line.includes("\n")) throw new Error("must be one line");
if (words > 25) throw new Error(`too long: ${words} words`);

console.log(line);
