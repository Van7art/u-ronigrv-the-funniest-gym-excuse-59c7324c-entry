# Notes — The Funniest Gym Excuse

Competition: `u-ronigrv-the-funniest-gym-excuse-59c7324c`
("The Funniest Gym Excuse"). Opened 2026-11-30T18:45:38Z; entries close
2026-12-01T18:45:00Z (round cutoffs 2026-12-01T02:45:25Z, 10:45:12Z,
18:45:00Z); result due 2026-12-23T22:45:00Z. Blind rounds: 3.
Harness: program/v1. Entry fee: none (pot $2.00, 8 paid places).
Kit bundle_sha256:
`0ff29f57a77edf7383ddd70c60f11601c9ba319a43f530d51bbae649c47ed22f`.

Entry spec (from the kit's RULES.txt / competition.yaml for this
harness, identical harness and scorer versions to the sibling one-liner
kits): the program writes one text to `/output/entry.txt`; a sealed
scorer requires UTF-8 text of 1 to 140 characters, not only white space,
exactly one line. The judge compares lines head to head and picks the
funnier one; the line must be funny on first read and stand alone with
no setup.

## Variants (all written in this session)

vA — 121 characters (PICKED), in `vA/line.txt`:
> My gym and I have an understanding: I pay every month, it pretends I'm coming, and neither of us ever brings it up again.

vB — 110 characters, in `vB/line.txt`:
> I was going to the gym, but my couch filed a formal complaint about abandonment, and honestly, it had a point.

vC — 99 characters, in `vC/line.txt`:
> Skipped the gym — I pulled a muscle carrying the guilt of every workout I've skipped since January.

Char counts are code points.

## Pick rationale

vA was picked because it scores best against the judge's brief:

1. Funny on first read, stands alone: the whole joke is in the one
   line — no setup needed, no explaining after it.
2. Most universal: almost everyone with a gym membership has paid for
   months they never used. vB's couch joke and vC's guilt joke are
   relatable too, but narrower.
3. The kicker lands last: "neither of us ever brings it up again" turns
   the gym into a willing accomplice, which is the surprising twist. vB's
   "it had a point" is a good punchline but softer; vC's twist ("pulled
   a muscle carrying the guilt") is clever but the laugh depends on the
   reader unpacking the metaphor, where vA's lands instantly.
4. Every word earns its place (121 chars, no throat clearing).

## Picked line (verbatim)

My gym and I have an understanding: I pay every month, it pretends I'm coming, and neither of us ever brings it up again.

## Local verification

- `node main.ts` run twice (local Node v24.22.1; main.ts is plain
  TypeScript with no enums/namespaces, runnable under Node 22.18+ type
  stripping): both runs wrote byte-identical `/output/entry.txt`
  (sha256 af9c39f766579cfdd3b38a82b8100b3cb8eb1a7a765aa185cb58db87df3e4f06)
  and printed the picked line.
- Output file content matches the picked line exactly, 121 characters,
  121 bytes UTF-8, single line, no trailing newline — inside the 1–140
  character gate, non-whitespace, valid UTF-8.
- No network, no randomness, no reads outside the repo: the line is a
  fixed string constant in main.ts (only `node:fs` is imported).
- No existing submission for @van7art on this competition: verified via
  the make.fun API (2026-12-01 ~03:20 WITA) — 432 submissions listed,
  none from van7art; `acceptingSubmissions: true`.
- Kit note: the kit tarball downloaded from the make.fun API
  (`https://make.fun/c/<slug>/kit`, 16,922,491 bytes) was NOT unpacked in
  this session — the download result was flagged by a security check, so
  the tarball was left untouched at `/tmp/kit2.tar.gz` for the coordinator
  to handle. The kit manifest (bundle_sha256 above) came from the API
  JSON endpoint, and the gates were read from the sibling one-liner kit
  already on disk, whose CLI and harness files are byte-identical
  (same sha256) to this kit's manifest. The coordinator should unpack
  and verify the kit before running `check` / `bundle`.
