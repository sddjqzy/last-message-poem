import { mkdirSync, writeFileSync } from "node:fs";

// "The Draft" — an original poem about the last message never sent.
const ENTRY = `The Draft

At 2 a.m. I typed it out —
I miss you — then watched the cursor blink,
a small green light on a dark road,
and let the words sit there, unsent.

The phone went cold in my hand.
Morning came and took the sentence with it,
the way the tide takes a footprint,
leaving the sand smooth, as if nothing
had ever stood there, waiting.

I still carry it. Not the words —
they were only ever three —
but the weight of the finger
that never pressed send,
the small, unfinished weather
of a message that stayed home.`;

// Gate self-check: 1-1000 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry length ${ENTRY.length} out of range 1-1000`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
