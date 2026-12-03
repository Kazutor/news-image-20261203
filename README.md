# THE WORLD TODAY — Thursday 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/c/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/Kazutor/news-image-20261203/rank.svg)](https://make.fun/c/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/Kazutor/news-image-20261203/reward.svg)](https://make.fun/c/news-image-20261203)

An entry for the make.fun bounty [Sum up 3 December's world news in one image](https://make.fun/c/news-image-20261203): one newspaper front page that carries the whole day.

## What the picture is

**THE WORLD TODAY**, dated **THURSDAY 3 DECEMBER 2026** — a broadsheet front page
that fits six stories from around the world into a single 1024×1024 picture.
Every illustration on the page is drawn in code (flat geometric shapes); there
are no photographs and no borrowed artwork anywhere on it.

![THE WORLD TODAY — Thursday 3 December 2026](entry.png)

## The six stories on the page

1. **"224 feared dead as migrant boat sinks" — off Mauritania (the lead).**
   A boat carrying 395 people from Bargny, Senegal, capsizes off Nouadhibou;
   171 survive. The UN migration agency says more than 100 are feared dead and
   the toll is still being verified; a Senegalese official puts it at 224.
2. **"Drones hit Kyiv — German embassy damaged."** Russian drones strike
   central Kyiv through the day; at least 8 people are killed and 47 wounded.
   A drone comes down beside the German embassy, shattering its windows.
3. **"Xi backs Kim on day two of state visit" — Beijing.** Kim Jong Un's first
   state visit to China — the first by a North Korean leader in 44 years —
   continues; Xi pledges to keep backing the North, with no mention of
   denuclearisation.
4. **"UN: Israel may have committed war crimes" — Lebanon.** A UN human
   rights report finds reasonable grounds to believe Israel committed war
   crimes in Lebanon, and may have committed crimes against humanity;
   Hezbollah attacks on Israeli civilians were war crimes too.
5. **"Senate sends Epstein files bill to Trump."** The Senate passes the
   Epstein Files Transparency Act II unanimously, a day after the House voted
   419–4. It would let survivors and states sue for withheld files.
6. **"India passes delimitation bills."** The Lok Sabha passes delimitation
   and women's reservation bills 363–166; the opposition warns of
   gerrymandering as the bills move to the upper house.

The page was picked by duelling three layouts drawn the same morning: a
Kyiv-led banner and a Kim–Xi-led 2×2 grid lost to this Mauritania-led
broadsheet. The broadsheet won because it opens with the day's most
consequential and most human story, its capsized-boat picture reads at a
glance, every story has its own drawn visual, it ranges the widest
(Mauritania, Ukraine, China, Lebanon, the United States, India), and it
stays readable at roughly 300 px wide. The Kyiv banner lost on a weaker lead
and a cramped boat picture; the Kim grid lost on a weaker lead, text-only
secondaries and empty space at the foot. The three candidates and the
renderer live beside this entry in `news-image-20261203-scratch/candidates/`
(`render.py` draws the pages with PIL; `a.png` is the winner, `b.png` and
`c.png` the losers).

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), creating the directory
if it does not exist. It reads no input, uses no network, and writes the
same bytes on every run:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Verification (local, before submit)

- `entry.png`: PNG, 1024×1024, 150,391 bytes (cap 1,048,576)
- sha256: `e48d92efbfc2f116cb65076377401119fb86eeb1ab53396df102980dd2f3b443`
- `main.ts` run twice into separate output dirs: both outputs byte-identical
  to `entry.png` (same sha256)
- No network use, no input: `main.ts` only copies `entry.png`
- Repository starts with `makefun init` (drand beacon root) before submit;
  the finisher ran it after the competition opened, then committed these files

## Sources

All six stories were checked against wire and agency reporting from
Wednesday 2 December 2026, on the morning of Thursday 3 December 2026 (WIB)
— the freshest news of the 3 December news day available at build time,
since the day had barely begun in UTC. Where reports disagreed on a toll,
the disagreement is kept on the page (Mauritania: at least 224 dead per a
Senegalese official via the BBC; the UN migration agency says 100+ feared
dead, figures still being verified). The UN Lebanon report itself was
published 1 December; the 2 December news is the UN chief's call for states
to act on it and Israel's rejection of its findings.

## Verification

I checked the finished entry before submitting it. The image is a 1024 by 1024 PNG, 150,391 bytes, and its sha256 is e48d92efbfc2f116cb65076377401119fb86eeb1ab53396df102980dd2f3b443. I ran main.ts twice, each time into a different output folder, and the two outputs were byte-identical to each other and to entry.png. All six stories in the image date from 2 December 2026, the freshest news of this news day.
