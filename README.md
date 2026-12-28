# Learning

My personal learning repo, online at **https://learning.nanders.app**. Each folder is one topic I'm studying. Topics can be anything: programming languages and libraries, software architecture, investing, and so on.

Every topic is a small, self-contained course built with Claude Code's `/mattpocock-skills:teach` skill. It has interactive HTML lessons, cheat sheets, and practice that checks what I actually remember. The lessons are built around a goal I set, and the facts in them are checked against primary sources. For code topics, every snippet is run before it goes in a lesson.

## Topics

| Topic | What it covers | Start here |
|---|---|---|
| [`go-samber-mo/`](go-samber-mo/) | [samber/mo](https://github.com/samber/mo) for Go: Option, Result, Either, Do and Fold | [`index.html`](go-samber-mo/index.html) |
| [`nisa-investing/`](nisa-investing/) | Investing from zero with NISA at Rakuten Securities (楽天証券) in Japan | [`index.html`](nisa-investing/index.html) |
| [`japanese-basic-grammar/`](japanese-basic-grammar/) | Basic Japanese grammar from zero, following *A Dictionary of Basic Japanese Grammar* (Makino and Tsutsui) | [`index.html`](japanese-basic-grammar/index.html) |
| [`spanish-conversation/`](spanish-conversation/) | Conversation in Mexican Spanish for Japanese speakers, with audio, explained in Japanese | [`index.html`](spanish-conversation/index.html) |

## Inside a topic

| Path | What it is |
|---|---|
| `index.html` | Course home: every lesson, with a circle that fills once I complete it, every cheat sheet, and a list of questions I got wrong, to review |
| `lessons/` | Numbered HTML lessons with quizzes, diagrams and hands-on labs |
| `reference/` | Cheat sheets to keep open while working |
| `MISSION.md` | Why I'm learning this and what success looks like |
| `RESOURCES.md` | The trusted sources lessons are checked against |
| `NOTES.md` | How I learn best, and decisions made along the way |
| `learning-records/` | Where I started and what changed |

Lessons are plain HTML files: open them straight from disk in a browser, with no server or build step. Online, the circles are kept in [Nando](https://github.com/feriosch/nando-server), so they are the same on all my devices (`assets/courses.js`); without a sign-in they stay in the browser. The site's home page marks a course while all its lessons are completed.

Every merge to `main` deploys the repo to Cloud Run (`.github/workflows/deploy.yml`), where nginx serves it as it is (`Dockerfile`, `deploy/nginx.conf.template`). Dotfiles are left out; everything else is public, like the repo. How the hosting fits together, and how to debug it, is in `CLAUDE.md` under Hosting.

## Adding a topic

1. Create a folder with a short kebab-case name, such as `software-architecture` or `investing-basics`.
2. In Claude Code, run `/mattpocock-skills:teach` and say what you want to learn and why.
3. Claude sets the course up by "Starting a course" in [`CLAUDE.md`](CLAUDE.md): shared look and theme, its own review list, and a row on the site's landing page and in the table above.

[`CLAUDE.md`](CLAUDE.md) holds the standard every lesson must meet. Claude reads it automatically.
