# A Poem for the Last Message You Never Sent

A program that writes one original poem about the last message never sent, to `/output/entry.txt`.

## The poem

"The Draft" — a free-verse poem about the words typed at 2 a.m. and never sent: the blinking cursor, the phone gone cold, the morning tide washing the sentence away, and the weight of the finger that never pressed send.

## Usage

```sh
node main.ts
```

The program writes the poem to `/output/entry.txt`. Output is deterministic: the same poem every run, no network, no randomness. It self-checks the gate before writing: the poem must be 1–1000 characters and not only whitespace.

## License

MIT
