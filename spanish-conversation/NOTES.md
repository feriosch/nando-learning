# Notes

This course has its own learner, a Japanese speaker. "The learner" in the repo's `CLAUDE.md` is someone else: what counts here is on this page. The site is public, so write nothing here that says who the learner is.

## What the learner wants (28 December 2026)

- **Conversation, friendly and easygoing**, a few minutes a lesson, a few new words each. A long lesson gets split.
- **Japanese everywhere**: explanations, buttons, feedback. Spanish has audio instead of a reading in katakana.
- **Grammar taught properly when a situation needs it**, with the why, best by comparing it with Japanese.
- **Progress only, never a score or a streak.** The bar says how many questions are done, not how many were right. What was missed, and what was answered with 「ちょっと自信ない」, goes quietly to おさらい, five at a time.
- **Speaking is repeating aloud.** Nothing records or judges it.
- **One device, an iPhone 17.** The other sizes only have to work.
- No running story. Now and then a review lesson can be a short one.

## Decisions

- Mexican Spanish. A form only Spain uses is left out, and a source that shows one gets a line saying so.
- A lesson is a short dialogue with its words, or one grammar point. Its order: warm-up of two questions (from lesson 2 on), 聞いてみよう, ことば, one point with its why and a lab, やってみよう (at least one question by ear), ならべてみよう, 声に出してみよう.
- **No sign-in.** Safari deletes what a site stored after seven days of use without a visit, but not for a site opened from the Home Screen ([WebKit](https://webkit.org/tracking-prevention/)). So the course page asks to be added there, before the first lesson, because the icon has its own storage. If that's ever not enough: a private key that opens only this course's circles.
- me llamo is a set phrase until reflexive verbs (unit 9).
- ¿Mande? is only in the summary of unit 1, to recognise it. Some Mexicans don't like it.
- 「よい夜」 for buenas noches is a way to remember it, not the history of the phrase.

## Audio

- One file per phrase in `audio/`, named after what it says; `-m` is the man's version of a phrase that the woman also says. **To replace one with a real recording, save it under the same name** (mp3): no page has to change.
- The voices are synthetic, and both are under Apache 2.0. The woman: [Piper](https://github.com/OHF-Voice/piper1-gpl), voice `es_MX-claude-high`, Mexican, `length_scale` 1.12 (short clips sometimes come out garbled: make several with other values and keep one that's understood). The man: [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), voice `em_alex`, with `es-419` pronunciation, speed 0.9: Latin American, not specifically Mexican, because the Mexican man's voice in Piper (`ald`) garbled one clip in four.
- Then ffmpeg cuts the silence, evens the volume (-17 LUFS) and writes 64 kbps mp3.
- Check every new clip by transcribing it (faster-whisper `small`, Spanish): a clip that isn't heard as its text gets made again. That finds garbled clips, not odd intonation: someone has to listen.
- 「ゆっくり」 plays the same file at 0.75.

## Assets

- `quiz.js`, `lab.js`, `tiles.js` and `fx.js` come from `japanese-basic-grammar`, in Japanese, with progress instead of a score. `lab.js` and `tiles.js` can also play a file.
- `audio.js`: every sound button, and the dialogues.
- `es.js`: marks Spanish as `lang="es"`, so write it in the HTML with no markup. Other Latin text, such as English, goes inside `lang="en"`. Load it last.
- `papel-picado.svg` is the banner, `icon.png` the Home Screen icon (the same one as Nando's web app, asked for on 28 December 2026), `manifest.json` the Home Screen name.
