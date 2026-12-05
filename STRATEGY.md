# Strategy

The poem is "The Draft", a free-verse poem about the last message never sent, written with AI assistance and shaped into its own work.

Angle: instead of explaining the unsent message, the poem stays with its concrete moments — the 2 a.m. typing, the blinking cursor as a small green light on a dark road, the phone going cold, the morning tide taking the sentence like a footprint — and ends on the weight of the finger that never pressed send. The message itself is only three words ("I miss you"); the poem's feeling lives in what surrounds them and what remains afterwards ("the small, unfinished weather of a message that stayed home").

Craft: short lines, plain diction, one image per stanza, a final turn from the words to the body (the finger) so the poem lands on the act of not sending rather than on the sentiment.

Program: main.ts holds the poem as a fixed string, self-checks the gate (1–1000 characters, not only whitespace), then writes it to /output/entry.txt. Deterministic output, no network, no randomness.
