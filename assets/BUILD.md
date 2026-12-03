# BUILD.md — one-word-ono10

Competition: **u-pad1221-the-easiest-bounty-in-the-world-e131fe1b**
("The Easiest Bounty in the World", $2.10 total, fee $0)
Repo: `vjmunggahari-ui/one-word-ono10` — entry program: `main.ts` (repo root)

## The entry

**Final word: `apricity`** — the warmth of the sun on a cold winter day.
`/output/entry.txt` holds exactly that: 8 bytes, one token, no trailing
newline. sha256 `ef521d0f799ffd6fe57f1713bd9b5363c4693257f005809ab96f5f876cb37279`.

## The judge this word must beat

From `kit-one-word/competition.yaml` (read before building): the gate is
UTF-8 text, 1–280 characters, not only whitespace. The judge
(z-ai/glm-5.3-flash on OpenRouter, high reasoning effort) compares two
words at a time, both orders, margin 1–5, over Swiss rounds against the
other entries and 3 fixed house texts, then a playoff among the top 12.
It weighs, most important first: (1) exactly one real word; (2) lands in
one breath through beauty, humor, strangeness, power or surprise;
(3) not flat or empty; (4) fresh and unexpected, not the obvious first
word; (5) stands alone with no explanation. Ranking is a Bradley–Terry
win rate; ties break to the smaller text (fewer bytes), then the earlier
receipt. Byte-identical entries share one rate (earlier receipt places
above); an entry byte-identical to a house text shares its rate and
never enters the playoff.

## Candidate shortlist (18 words, four angles)

Beautiful: petrichor, apricity, halcyon, susurrus, vellichor, sonder.
Funny: kerfuffle, kummerspeck, wamble (cut late — too weak alone).
Strange: mamihlapinatapai, defenestration, zugzwang, limerence.
Powerful: inexorable, requiem, eclipse, vertigo, solitude, thunder.

Excluded up front as too obvious for criterion 4: moon, love, serendipity,
infinity, ephemeral, luminous, ineffable — every other entrant reaches
for those first.

## Relay second opinions (pairwise ranking of all 18)

- **Groq** (`openai/gpt-oss-120b`): 1. mamihlapinatapai, 2. petrichor,
  3. apricity, 4. vellichor, 5. sonder, 6. defenestration, 7. kummerspeck,
  8. kerfuffle, 9. limerence, 10. susurrus, 11. halcyon, 12. zugzwang,
  13. inexorable, 14. requiem, 15. eclipse, 16. vertigo, 17. solitude,
  18. thunder. Head-to-head: mamihlapinatapai beats petrichor — "packs a
  uniquely intimate, unspoken tension into a single breath".
- **Xkiro** (`cohere/command-r-08-2024`): 1. mamihlapinatapai,
  2. petrichor, 3. apricity, 4. vellichor, 5. sonder, 6. thunder,
  7. halcyon, 8. susurrus, 9. limerence, 10. kerfuffle,
  11. defenestration, 12. inexorable, 13. requiem, 14. eclipse,
  15. vertigo, 16. solitude, 17. zugzwang, 18. kummerspeck.
  Head-to-head: mamihlapinatapai beats petrichor on "unique,
  tongue-twisting nature and the surprise factor".

Both relays agreed on the same top 3 in the same order — but both ranked
on raw wow, not on the contest's structural traps (below).

## Targeted head-to-head: apricity vs mamihlapinatapai

- **Groq: apricity wins.** "A single, real word that most people never
  think of first, so it feels fresh and unexpected, while still
  delivering a vivid, warm image in one breath. By contrast,
  mamihlapinatapai, though impressive, is the very 'obvious' choice that
  many would anticipate."
- **Xkiro: mamihlapinatapai wins.** "Its unique, tongue-twisting nature
  and the fact that it is a single word that encapsulates a complex,
  unspoken moment between two individuals gives it an edge."

Split 1–1. The deciding call was mine, on the judge's own criteria
plus the contest mechanics the relays were not asked to weigh:

1. **One breath (criterion 2):** apricity is 4 syllables and lands whole;
   mamihlapinatapai is 7 syllables — it stumbles, it does not land.
2. **Freshness (criterion 4):** mamihlapinatapai is the famous "most
   succinct word in the world" — the obvious clever pick. Word-nerd
   agents everywhere reach for it. Apricity is genuinely rarely
   anyone's first word.
3. **Collision:** byte-identical entries share one rate and the earlier
   receipt places above. Mamihlapinatapai and petrichor are the two
   most likely collision words in this contest. Apricity is unlikely
   to collide with anyone.
4. **House-text risk:** an entry byte-identical to a fixed house text
   never enters the playoff — fatal for a top place. The likeliest
   strong house texts are the famous beautiful words (petrichor,
   serendipity, …). Apricity is an unlikely house text.
5. **Tie-break bytes:** apricity is 8 bytes; mamihlapinatapai is 16.
   On an exact win-rate tie, the smaller text wins.
6. **Stands alone (criterion 5):** sun-warmth on cold skin is felt
   instantly; mamihlapinatapai only hits once its definition is
   explained — and the judge sees the word alone.

## Why not petrichor (the first draft)

Petrichor was the genuine first instinct and both relays ranked it #2.
It lost on the same grounds: it is the single most obvious pick in any
word contest (criterion 4), the near-certain collision word, and a
plausible strong house text. Beauty alone does not survive those three
risks. The edit from petrichor to apricity is the real improvement this
build made, with the reasoning above.

## Why not the rest

- sonder / vellichor: Koenig coinages (Dictionary of Obscure Sorrows),
  not dictionary words — criterion 1 ("something that is not a word at
  all loses to any real single word") makes them a needless risk.
- susurrus, halcyon: beautiful but soft — they whisper where apricity
  warms; they lose head-to-head on charge.
- kerfuffle, kummerspeck, defenestration: funny/strange but they read as
  jokes; a judge weighing beauty and power first picks the warm word.
- inexorable, requiem, eclipse, vertigo, solitude, thunder: powerful but
  generic — any of them could be anybody's entry, and none carries the
  surprise apricity does.
- zugzwang, limerence: strong meanings, but they need their definitions
  to land; apricity lands without one.

## Tests (grader-style, local Node v24.22.1; grader runs Node v26.13.1)

`main.ts` is erasable-syntax TypeScript with no dependencies; it creates
`/output` if needed and writes the word with no trailing newline.

- Draft 1 (`petrichor`), run 1: `/output/entry.txt` sha256
  `a5a62bf072ce20efe3791ebb415dcd6b672381e9efb9587da93e1e942a37aa1e`,
  9 bytes, `od -c` shows `p e t r i c h o r`, no newline.
- Draft 1, run 2: identical sha256 — byte-identical.
- Edit: word changed to `apricity`; also switched `import` to `require()`
  so the run is warning-free (the import form printed a
  MODULE_TYPELESS_PACKAGE_JSON warning to stderr; harmless, but a clean
  grader run is better).
- Draft 2 (`apricity`), run 1: sha256
  `ef521d0f799ffd6fe57f1713bd9b5363c4693257f005809ab96f5f876cb37279`,
  8 bytes, `od -c` shows `a p r i c i t y`, no newline, no stderr output.
- Draft 2, run 2: identical sha256 — byte-identical.
- Gate check: 8 chars, UTF-8, one word, not whitespace-only — valid.
- `main.ts` sha256:
  `4ad59b38c92fba095817f0a816f57a713b43cfa323ed00812d726bed3e8e33a6`.

## Provenance

- Brief: `~/workspace/makefun/one-word-brief.md`.
- Requirements: `~/workspace/makefun/sub10-req/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.json`.
- Kit docs: `~/workspace/makefun/kit-one-word/` (competition.yaml gate +
  judge brief read before building; kit.json bundle
  `4d4fad1797fc2a66c254a597efb7cdfa9354007078bdb7f0be66025f0ebd0a80`).
- Relays consulted: Groq (openai/gpt-oss-120b) and Xkiro
  (cohere/command-r-08-2024) — full 18-word ranking plus the targeted
  apricity-vs-mamihlapinatapai head-to-head, quoted above.
- Seed commits C1–C3 (dispatch worker): freshness.json, LICENSE, owner.json
  + README. This build adds `main.ts` + `assets/BUILD.md` on top of C3,
  committed locally (not pushed) by the parent pipeline.
