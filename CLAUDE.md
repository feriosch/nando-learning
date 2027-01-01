# Learning repo

One folder per topic, each a course built with the `/mattpocock-skills:teach` skill (the learner starts it; it can't be auto-invoked). Current courses, each entered at its `index.html`: `go-samber-mo/` (samber/mo, pinned in its `go.mod`), `nisa-investing/` (NISA at Rakuten Securities), `japanese-basic-grammar/` (basic Japanese grammar, lesson by lesson through its `PLAN.md`) and `spanish-conversation/` (Mexican Spanish for a Japanese speaker, also through its `PLAN.md`). A new course is also listed in the root `index.html`, the landing page of https://learning.nanders.app.

What the learner prefers in every course is under "The learner" below, except in `spanish-conversation/`: it has a different learner, whose preferences are in its `NOTES.md`. Its pages are in Japanese and show progress instead of a score. A course's own decisions live in its `NOTES.md`: read it before changing that course and append new ones there. A new preference about how the learner learns or reads, whatever the topic, goes under "The learner" instead.

## The learner

- **Reads on a MacBook, an iPad and an iPhone 17**, so every page has to work on all three. Light themes in daylight, since dark ones tire the eyes; dark only when the system is in dark mode.
- **Practice lives in the HTML**, not in exercise files: many questions, and for code topics, choosing between snippets.
- **Visuals, animation and "switch it and see"** help a lot: interactive diagrams, labs and builders in every lesson. Respect `prefers-reduced-motion`.
- **Wants the why** behind a design, not just the rule: keep explaining choices.
- **Explain before use:** every new function, term or syntax is explained (with a quick check) before a lesson, lab or builder uses it. Something used before it was explained confused the learner.
- **Scaffolding:** when stuck, numbered steps and a worked example of the same shape before the exercise; fade them in later lessons.
- **Short lessons:** one idea and one small win each, about five minutes. Split a longer one, even if the course ends up with over 100.
- **"Before" and "after" for word order:** in a sentence, what stands to the left is *before* and what stands to the right is *after*. Never "in front of" or "behind": the learner pictures a sentence running from back (left) to front (right), so those words read as the opposite. Keep them for real places and figures of speech (the shop behind the station, the story behind it).
- **Negatives in capitals:** a question that turns on a negative writes it in full and in capitals (CANNOT, DOES NOT, IS NOT, NEVER, NOBODY), because "can't" and "doesn't" are easy to misread. `quiz.js` turns them red. "Why can't you say X?" becomes "You CANNOT say X. Why?". Stories, quotes, answers and "Why A, and not B?" stay normal.
- **Varied settings** for questions, not one running example (see the Lesson standard).
- **Revisit misses:** use the course's review list to pick what to revisit before each new lesson.

## Starting a course

The learner starts every course and lesson with Matt Pocock's teach skill (`/mattpocock-skills:teach`); it can't be started for them. Its lessons then get this repo's look, widgets and Lesson standard (above all **Visual** and **Interactive**). Before the first lesson of a new course:

1. **Folder:** a short kebab-case name at the repo root, such as `investing-basics`, with its own `NOTES.md`, `MISSION.md` and `RESOURCES.md`.
2. **Assets:** copy `go-samber-mo/assets/` into the new course's `assets/` rather than writing new ones: `style.css` imports `../../assets/themes.css`, so it works as is from the same depth. Then:
   - in the copied `quiz.js`, change `REVIEW_KEY` (and the same key in the course's `index.html`) to the course's own name, such as `investing-basics:missed`, or the courses share one review list on the site (the answers of unfinished lessons follow the same name);
   - `code.js` colours Go only: for another language, give it that language's rules or leave code uncoloured.
3. **Theme:** reuse a theme in `/assets/themes.css` when the type matches (`theme-code` for programming, `theme-ledger` for money, `theme-japanese-basic` for basic Japanese; the other two volumes get their own cover's colours: intermediate blue, advanced red; `theme-spanish` for Spanish). For a new type, add `theme-<type>` there by the Themed rule: its light palette, its dark one inside the `screen and (prefers-color-scheme: dark)` block, and its class in both shared lists that hold `--good`, `--bad`, `--warn` and the `--tk-*` code colours, or it loses them.
4. **Pages:** `<html lang="en" class="theme-<type>">` on every page. The course's `index.html` and every lesson load `/assets/courses.js` before `quiz.js` (see **Completed** below), as the other courses do.
5. **Landing page:** a row in the root `index.html` with a 24px icon in the lucide style (stroke 1.8, round caps) inside `<span class="icon theme-<type>">` and a link to `<folder>/` (both are what the completed mark needs), and a row in the README's Topics table.


## Lesson standard

Every lesson and every change to one meets all of these:

- **Verified.** Compile or run every snippet, answer option, lab output, puzzle and railway trace against the pinned version, in a scratch Go module outside the repo (copy the course `go.mod`/`go.sum`; `mo/result` needs testify listed). A wrong option must fail for the exact reason its feedback gives; quote real compiler errors.
- **Varied.** Each question gets its own setting (bakery, sensor, cinema…). Worked examples may stay on one running example (users, ports).
- **Interactive.** Score bar (`<p class="score">`) at top and bottom, a warm-up round on earlier lessons (from the second lesson on), at least one lab or stepper, a pipe builder where a pipeline fits, two spot-the-bug puzzles (in a short lesson, one builder or one puzzle). Usage is in each `assets/*.js` header comment.
- **Visual.** The teach skill builds the lesson; this repo's look and widgets go on top of it. Animate what changes: a value moving through a pipeline, a box filling, an answer landing (`fx.js`, `stepper.js`, `railway.js`, the quiz's pop and shake). Take input visually: tap a choice, flip a pill, drag to order, click the line, rather than typing an answer. When a lesson needs a widget that doesn't exist yet, add it to the course's `assets/` with its usage in a header comment, as the others have. Keep motion short (about 300ms, as in Nando) and CSS-only, so `prefers-reduced-motion` turns it off.
- **Fair quizzes.** Three options with the same number of words (in Japanese, about as many characters), so that length gives nothing away; older lessons only match roughly, and can stay. Also numbered legends (`<span class="qn">`), a `data-why` on every question. `quiz.js` doesn't shuffle, so spread right answers evenly: shuffle positions within each block of three questions.
- **Themed.** Every page has its course's theme on `<html>` (`<html lang="en" class="theme-code">` for programming courses) and colours only with the theme tokens (`var(--accent)`, `var(--surface)`…) from `/assets/themes.css`, which a course's `style.css` imports. A course of a new type gets its own light theme, with a dark variant for the system's dark mode, after nando-web's `nando-design` skill: every text colour at least 4.5:1 on `bg`, `surface`, `fill` and `code`, and an icon for its row on the root `index.html`.
- **Fits a phone.** Every lesson, cheat sheet and course home works on an iPhone 17 (402px wide), with no sideways scrolling of the page. The rules are the "phones" block in each course's `style.css`: change it in every course at once, and leave the Mac and iPad layouts alone.
  - A table with four or more columns, or long text in three, is `<table class="cards">`: the first row holds the `<th>`s, and every `<td>` but the first in a row has `data-label="<its column>"`. It stacks into cards on a phone.
  - Buttons, answers and puzzle lines are at least 44px tall there. A new widget gets its own phone rules when it's added.
  - Bars and pictures stay wide enough to read. Something that fits can still be squashed to nothing, so look at it. Only railway diagrams scroll sideways, inside their box.
- **Readable code.** Lines under ~70 characters; comments on their own line, because a wrapped trailing comment reads as code. Load `code.js` before `spotbug.js`.
- **Completed.** The lesson loads `../../assets/courses.js` before `quiz.js`. It fills its circle on the course page once every question is answered, and keeps it in Nando (nando-server's ADR 0024). Nando knows a lesson by its folder and file name, so **never rename a course's folder or a lesson's file once it's merged**: its circle would be lost. A changed lesson stays completed: if the change matters, tell the learner, who can undo the circle. The home page marks a course as completed while every lesson in its `index.html` list is, so a new lesson makes it incomplete again by itself.
- **Linked.** Ends with "Read next" (a primary source) and a callout inviting follow-up questions. The previous lesson gets a "Next:" link, `index.html` lists the lesson, and the matching `reference/` cheat sheet gains its material.

Build pages with a throwaway Python generator: write `data-config` as `html.escape(json.dumps(cfg), quote=True)`. Generators stay out of the repo; edit the HTML in place for small changes.

## Checking

Use Playwright (headless Chromium) on every touched page:

- Answering each `data-answer` gives a full score.
- Every puzzle reveals its fix.
- With every question answered, the lesson's circle on the course page is filled, and with every circle filled, the course is marked on the home page. Opened from disk, circles stay in that browser and nothing calls Nando.
- No `pageerror` or console errors.
- Save screenshots to the scratchpad, never the repo.
- Measure layout numerically (`getBoundingClientRect`) and wait for animations before trusting a screenshot.
- Look at it at MacBook (1440×900), iPad (834×1194) and iPhone 17 (`devices['iPhone 17']`) sizes, in light and dark (`colorScheme: 'dark'`).
- On the iPhone, step through every stepper and tap every lab button, then compare `scrollWidth` with 402, not with `innerWidth`: a phone zooms out to fit a page that is too wide, and `innerWidth` grows with it.

## Hosting

The repo is a public website at https://learning.nanders.app, part of Nando's Google Cloud (nando-server's ADR 0023; the one-off setup was nando-server#333).

How a change goes live:

1. A PR runs `pr.yml`: it builds the image and runs `deploy/check.sh` against it.
2. A merge to `main` runs `deploy.yml`: it signs in through Workload Identity Federation as nando-web's deploy service account (`nando-deployer@`, repo variables copied from nando-web), pushes `<GCP_AR_REPO>/learning:<sha>` and swaps the image of the Cloud Run service `nando-learning`, then smoke-checks the service's run.app URL. Details: `.github/workflows/info.md`.
3. The service (project `benkyo-ferios`, region `asia-northeast1`) runs nginx as the runtime account `nando-learning@`, which has no roles. A Cloud Run domain mapping serves it at `learning.nanders.app`, through a CNAME `learning` → `ghs.googlehosted.com` in Cloudflare (DNS only, not proxied, or Google can't issue the certificate).

What it serves (`Dockerfile`, `deploy/nginx.conf.template`): the repo as it is, minus dotfiles; everything `no-cache`; `X-Robots-Tag: noindex` and `robots.txt` keep search engines out; Markdown as text. So:

- The pages talk to one API: `assets/courses.js` calls `api.nanders.app/api/courses/`, found from the page's own address, with the learner's Nando sign-in. Nando refuses anything else from here, and visitors keep their circles in their own browser.
- Keep links relative: pages must work from disk and over HTTP at any folder depth.
- A new course goes in the root `index.html`. `deploy/check.sh` expects `go-samber-mo`: change it if that course moves.
- Nothing private goes in the repo: it is published as it is.

The deploy only swaps the image. The service, accounts, domain mapping and DNS are the Owner's: changes go to them as commands, not to the workflows.

### Checking it from a cloud session

Activate nando-server's read-only service account the way its `CLAUDE.md` says (`GCP_SA_KEY_B64`, dropping `CLOUDSDK_AUTH_ACCESS_TOKEN` on every call). Without it, public checks still work.

When the site doesn't load, go outside in:

1. The service: https://nando-learning-918178871882.asia-northeast1.run.app should serve the course list. If not, look at the last Deploy run. `Deploying new service...` in its log means the service is gone, and the deploy can't create it (it would run as the default compute account, which it may not use).
2. DNS: `https://dns.google/resolve?name=learning.nanders.app&type=CNAME` should answer `ghs.googlehosted.com.` `NXDOMAIN` means the Cloudflare record is missing.
3. The mapping: `gcloud beta run domain-mappings describe --domain learning.nanders.app --project benkyo-ferios --region asia-northeast1`. `RouteMissing` means it was created before the service; Google retries every 30 minutes, or the Owner deletes and recreates it. A reset TLS handshake while http redirects to https means the certificate is still being issued (up to a day).

## Git

The repo allows squash merges only.

- **Branches:** one branch and pull request per change, cut from `origin/main`.
- **Merging:** merge only after the learner says so.
- **Conflicts:** pull requests that each append to `NOTES.md` conflict. Merge `main` into the later branch and keep both sides.
