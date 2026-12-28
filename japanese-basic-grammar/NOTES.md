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
- **A test after each set of lessons** (28 December 2026): a little harder than the lessons, in the style of the JLPT's grammar part where possible. And 5 to 10 tests across the course that look back at everything, with a few very challenging exercises.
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

## Tests

- Each topic ends with `lessons/test-NN-….html`: 12, 16 or 20 questions, by the number of its lessons. Nine big tests, `lessons/big-test-N.html`, come after topics 6, 17, 24, 30, 35, 40, 47, 53 and 60: the end of each part, and halfway through parts 3 and 5. They have 24 questions on everything so far, about half of them from before the last big test, and one puzzle.
- They count as lessons: a circle on the course page (a T, because the file has no number), kept in Nando. So a topic gets its check only when its test is done too, and a test's file is never renamed either.
- The parts are the JLPT's three kinds of grammar question ([official list](https://www.jlpt.jp/e/guideline/pdf/n3_e.pdf)), then our own: 文の文法1 (pick the form), 文の文法2 (which piece lands on the ★), 文章の文法 (a text with gaps), “One step harder”, and in big tests “Very hard”.
- Four options, as in the exam, not three. In each block of four questions, a, b, c and d are each right once.
- `data-see` on a question links to the lesson that teaches it, under the explanation and on the review list.
- A question about a text repeats the sentence around its gap, because the review list shows it without the text.
- In a ★ question the grammar forces one order, so two loose pieces (a time and a place) are never both free.
- The sentences are our own: none from the book, from an exam paper or from the lessons.
- Like the lessons, a second Claude checked every question without having written it. No native speaker has.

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

## Worth asking a native speaker

The book is from 1986, and no native speaker has read the course. These statements about how people talk today rest on our own judgement, or on sources that disagree:

- 0076: 会社に許可をもらう is heard today, though the book wants から.
- 0108: 昨日は古着とか買った, with とか for one real occasion, as casual talk.
- 0123: 夜ごろ is wrong, as in the book. Some people say it.
- 0227: ないで for a plain reason (バスが来ないで遅れました) is much less common than なくて.
- 0276: 九時までに配ってしまった for a finished job, but 九時に配り終わった.
- 0341: advice takes たほうがいい, and るほうがいい weighs one thing against another.
- 0458: でしょうので is said, but often criticised.
- 0472: 〜ないために is for titles and advice. Everyday sentences take ないように.
- 0483: a “don’t” can follow のに: 熱があるのに、無理しないで.
- 0499: 雨がやめば、出発しましょう is fine. The book is stricter.
- 0522: ば hardly fits a warning.
- 0555: 昨日より寒くない is fine.
- 0576: 椅子としては低い for a box used as a chair, not 椅子にしては低い.
- 0607, 0609 and 0611: which endings sound male, female, old or rough today, and what is common in western Japan.
- 0616: when でしょ？ is soft and when it's pushy.
- 0646: which is surer, ようだ or らしい. The book and IMABI disagree.
- 0659: men say もん too, with people they're close to; ものですから to a client.
- 0671: うちの母 sounds less stiff to a friend than 母.
- 0686: おられますか as respect. Many say it, and some object.
- 0697: なさい between adults at work sounds like scolding.
- 0689 and 0700: お疲れ様でした to a boss. The sources disagree.
- 0704: 花屋さん, not 花屋, to or about the person in the shop.
