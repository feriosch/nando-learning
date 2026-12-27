# Notes

## What the learner asked for (27 December 2026)

- **No furigana and no romaji, ever.** Kanji are fine.
- **No writing or typing.** Multiple choice, switching forms, and building sentences from tiles: writing is boring, and they would stop.
- **The why, as the book gives it**, before the exercises. Many questions come in two steps: pick the form, then pick the reason (`data-then` in `quiz.js`).
- **Nothing counts as known** because they say it every day. No diagnostic. A right answer can be a guess, so each one has an "I guessed" button, which puts it on the review list.
- **Short lessons**: one idea, one small win, about five minutes. Over 100 lessons is fine.
- **Answers of the same length**: the same number of words in English, about as many characters in Japanese.
- **Everything the book says about an entry goes in its lessons**: every rule, formation, note and comparison. They read it here, not in the PDF.
- **No fixed pace** for the learner. On 28 December 2026 they asked for all of the book, in the order and combination that teach best, with no limit on the number of lessons, and for each pull request to be merged once it's finished.
- **Basic volume only** in this course. Intermediate and advanced become courses of their own.

## Decisions

- The site and repo are public, and the book is under copyright: our own words and our own example sentences, with the book's page number. Never its text, its examples or pictures of its pages.
- [PLAN.md](PLAN.md) puts each of the 205 entries in one topic, in learning order. An entry can be used earlier, but is taught there. A topic is split into short lessons when it's built, and the plan then says which ones.
- A lesson has: a warm-up of two questions on earlier lessons, one idea with one stepper or lab, four questions (often one is a "why"), and one builder, one puzzle or one quick round. A puzzle can bring back an older lesson. Look-alikes (に or で, まで or までに) get a contrast lesson with a quick round.
- Show the spoken form beside the full one (てる, ちゃう, とく, って). When usage has changed since 1986, say what people say now.
- Explain a grammar word before using it, give its Japanese name once, and add it to `reference/grammar-words.html`.
- In labs and tiles, gaps between pieces only show the pieces. Everywhere else, write normally.
- The course page has one block per topic and opens the one with the next lesson to do. The review shows the ten oldest questions at a time, because the list can get long.
- Look at a page of the PDF as a picture: its text layer has the Japanese garbled. PDF page = book page + 10.

## Assets

- Copied from `nisa-investing` without its own widgets. `quiz.js` differs: "why" questions and "I guessed".
- `tiles.js`: build a sentence. Orders are judged by rules, so each wrong order can say what it means instead.
- `drill.js`: a quick round, one sentence at a time; what's missed comes back until it's right. It's practice only: it doesn't count for the score or the review list.
- `.time` in `style.css`: a timeline with bars and dots (`.tm-row`, `.tm-bar`, `.tm-dot`, `.tm-now`), alone in a `.timeline` figure or inside a stepper's frame. Keep its labels short: on a phone it's about 340px wide.
- `ja.js`: marks Japanese as `lang="ja"`, so write Japanese in the HTML with no markup. Load it last on every page.
- The theme is `theme-japanese-basic`: the book's yellow cover, red title and black band. The learner wants each Japanese course in its volume's colours: intermediate is blue with yellow letters, advanced is red with yellow letters.

## Lessons

- 0002: らしい is only used in a lab, translated there. 登ったらしい and 登るらしかった are both fine, so the order of endings on p. 20 isn't taught as fixed for every ending.
- 0002: a plain present たい is the speaker's own wish (p. 443), so the stepper says "I". たがる comes with the wishes, in topic 26.
- 0007: opening with 友だちと and a comma (友だちと、妹がすすめてくれたカフェで…) is natural too, and the tiles say so once they're solved.
- Every lesson: a second Claude, reading without the teacher's notes, checked its sentences, answers and tile orders against the pages of the book. No native speaker has.
