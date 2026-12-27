# Notes

## What the learner asked for (27 December 2026)

- **No furigana and no romaji, ever.** Kanji are fine.
- **No writing or typing.** Multiple choice, switching forms, and building sentences from tiles: writing is boring, and they would stop.
- **The why, as the book gives it**, before the exercises. Many questions come in two steps: pick the form, then pick the reason (`data-then` in `quiz.js`).
- **Nothing counts as known** because they say it every day. No diagnostic. A right answer can be a guess, so each one has an "I guessed" button, which puts it on the review list.
- **Everything the book says about an entry goes in its lesson**: every rule, formation, note and comparison. They read it here, not in the PDF.
- **No fixed pace.** Build a few lessons, wait until they ask for more. Lesson 0001 came alone, to judge the format.
- **Basic volume only** in this course. Intermediate and advanced become courses of their own.

## Decisions

- The site and repo are public, and the book is under copyright: our own words and our own example sentences, with the book's page number. Never its text, its examples or pictures of its pages.
- [PLAN.md](PLAN.md) puts each of the 205 entries in one lesson, in learning order. An entry can be used earlier, but is taught there. Change the plan when a lesson shows a better split.
- Show the spoken form beside the full one (てる, ちゃう, とく, って). When usage has changed since 1986, say what people say now.
- Explain a grammar word before using it, give its Japanese name once, and add it to the cheat sheet.
- In labs and tiles, gaps between pieces only show the pieces. Everywhere else, write normally.
- Look at a page of the PDF as a picture: its text layer has the Japanese garbled. PDF page = book page + 10.

## Assets

- Copied from `nisa-investing` without its own widgets. `quiz.js` differs: "why" questions and "I guessed".
- `tiles.js`: build a sentence. Orders are judged by rules, so each wrong order can say what it means instead.
- `ja.js`: marks Japanese as `lang="ja"`, so write Japanese in the HTML with no markup. Load it last on every page.
- The theme is `theme-japanese-basic`: the book's yellow cover, red title and black band. The learner wants each Japanese course in its volume's colours: intermediate is blue with yellow letters, advanced is red with yellow letters.

## Lessons

- 0001: らしい is only used in a lab, translated there. 登ったらしい and 登るらしかった are both fine, so the order of endings on p. 20 isn't taught as fixed for every ending.
- 0001: a plain present たい is the speaker's own wish (p. 443), so the stepper says "I". たがる comes in lesson 23.
- 0001: opening with 友だちと and a comma (友だちと、妹がすすめてくれたカフェで…) is natural too, and the tiles say so once they're solved.
- 0001: a reviewer (Claude, reading without the teacher's notes) checked every sentence, answer and tile order against pp. 16–20.
