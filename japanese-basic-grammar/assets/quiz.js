// Shared quiz widget. Markup:
// <form class="quiz"><fieldset data-answer="b" data-why="explanation"><legend>Q</legend>
//   <label><input type="radio" name="q1" value="a"> ...</label> ... <div class="fb"></div></fieldset></form>
// A label may hold a <pre> code snippet. Feedback is immediate; the explanation shows either way.
// A negative in capitals in the legend (CANNOT, DOES NOT, NEVER, NOBODY, NONE) turns red, so that it isn't missed.
// Optional <p class="score"></p> anywhere: counts first attempts only, so changing an answer doesn't inflate it.
// Review queue: a question missed on the first try is saved in localStorage (with its page and HTML) and
// shows up on the course home page (index.html); answering it right on the first try removes it.
// Unfinished lesson: its answers are kept in localStorage and shown again on the next visit, until every question is
// answered. Then they are dropped, so the lesson opens empty for practice, and 'quiz:done' tells courses.js.
// "Why" question: <fieldset data-then …> stays hidden until the question before it is answered. Its legend has to make
// sense alone, because the review list shows it without the other one.
// "I guessed": after a right first answer, puts the question on the review list and takes the point back.
// Tests: <fieldset data-see="0012-topic-and-contrast"> links to that lesson under the explanation.
const REVIEW_KEY = 'japanese-basic-grammar:missed';
const review = {
  load() { try { return JSON.parse(localStorage.getItem(REVIEW_KEY)) || {}; } catch { return {}; } },
  save(all) { try { localStorage.setItem(REVIEW_KEY, JSON.stringify(all)); } catch { /* storage blocked: review just stays empty */ } },
};
const remember = (fs, ok) => {
  const all = review.load();
  const id = fs.dataset.reviewId || location.pathname.split('/').pop() + '#' + fs.querySelector('input').name;
  if (ok) { fs.saved = all[id]; delete all[id]; }
  else if (fs.dataset.reviewId) all[id] ||= fs.saved; // guessed on the course home page: it stays on the list
  else { // in a lesson: store a clean copy of the question
    const copy = fs.cloneNode(true);
    copy.removeAttribute('data-tried'); copy.removeAttribute('data-then'); copy.classList.remove('shake', 'pop', 'fx', 'fx-in');
    copy.querySelector('.fb').textContent = ''; copy.querySelector('.fb').className = 'fb';
    copy.querySelectorAll('input').forEach(i => i.removeAttribute('checked'));
    all[id] = { lesson: document.title, page: location.pathname.split('/').pop(), html: copy.outerHTML, at: Date.now() };
  }
  review.save(all);
};
const quizScore = { asked: 0, right: 0, total: document.querySelectorAll('.quiz fieldset').length };
const showScore = () => document.querySelectorAll('.score').forEach(el => {
  el.innerHTML = `First-try score: ${quizScore.right} / ${quizScore.asked} answered (${quizScore.total} questions)` +
    `<span class="score-bar"><i style="width:${100 * quizScore.asked / quizScore.total}%"></i>` +
    `<b style="width:${100 * quizScore.right / quizScore.total}%"></b></span>`;
});
const ANSWERS_KEY = REVIEW_KEY.replace('missed', 'answers'), PAGE = location.pathname.split('/').pop();
// { page: { question's whole text: [first answer, last answer] } }, for unfinished lessons only. By text, not by its
// name (q3), so a question that was changed or moved since isn't shown with another one's answer.
const answers = {
  load() { try { return JSON.parse(localStorage.getItem(ANSWERS_KEY)) || {}; } catch { return {}; } },
  save(mine) {
    const all = answers.load();
    if (mine) all[PAGE] = mine; else delete all[PAGE];
    try { localStorage.setItem(ANSWERS_KEY, JSON.stringify(all)); } catch { /* storage blocked: a reload starts over */ }
  },
};
const count = (fs, ok) => { fs.dataset.tried = ok ? 'right' : 'wrong'; quizScore.asked++; if (ok) quizScore.right++; };
const explain = (fs, ok) => {
  const fb = fs.querySelector('.fb');
  fb.className = 'fb ' + (ok ? 'good' : 'bad');
  fb.textContent = (ok ? 'Right. ' : 'Not quite. ') + (fs.dataset.why || '');
  if (fs.dataset.see) {
    const a = document.createElement('a');
    a.href = (fs.dataset.reviewId ? 'lessons/' : '') + fs.dataset.see + '.html'; a.textContent = `Lesson ${parseInt(fs.dataset.see)}`;
    fb.append(' ', a);
  }
  if (fs.nextElementSibling?.matches('[data-then]')) fs.nextElementSibling.hidden = false;
};
const finish = () => { quizScore.finished = true; answers.save(null); document.dispatchEvent(new Event('quiz:done')); };
const keep = (fs, question, value, guessed) => {
  if (fs.dataset.reviewId || quizScore.finished) return;
  if (quizScore.asked === quizScore.total) return finish();
  const mine = answers.load()[PAGE] || {};
  answers.save({ ...mine, [question]: [guessed ? 'guessed' : (mine[question] || [value])[0], value] });
};
document.querySelectorAll('.quiz [data-then]').forEach(fs => { fs.hidden = true; });
const redden = legend => { // one from the review list may be red already
  if (!legend.querySelector('.no')) legend.innerHTML = legend.innerHTML.replace(/\b(CANNOT|NOT|NEVER|NOBODY|NONE)\b/g, '<b class="no">$&</b>');
};
// The review list holds a copy from the day of the miss. Show the question as its lesson words it now, unless another
// one (with other options) stands in its place.
const reword = async fs => {
  const [page, name] = fs.dataset.reviewId.split('#');
  const lesson = new DOMParser().parseFromString(await (await fetch('lessons/' + page)).text(), 'text/html');
  const now = lesson.querySelector(`.quiz input[name="${name}"]`)?.closest('fieldset');
  const options = f => [...f.querySelectorAll('label')].map(l => l.textContent.replace(/\s/g, '')).join('\n'); // code.js drops line breaks
  if (!now || options(now) !== options(fs)) return;
  const legend = now.querySelector('legend');
  redden(legend);
  legend.append(' ', fs.querySelector('.review-from'));
  fs.querySelector('legend').replaceWith(legend);
};
document.querySelectorAll('.quiz fieldset').forEach(fs => {
  redden(fs.querySelector('legend'));
  if (fs.dataset.reviewId && location.protocol !== 'file:') reword(fs).catch(() => { /* offline: the saved wording stays */ });
  const question = fs.textContent; // before there is feedback in it, and before code.js
  const offerGuess = value => {
    if (fs.dataset.tried !== 'right' || value !== fs.dataset.answer) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'guess'; b.textContent = 'I guessed';
    b.onclick = () => {
      fs.dataset.tried = 'wrong'; quizScore.right--; showScore(); remember(fs, false);
      keep(fs, question, value, true);
      b.replaceWith(' It’s on your review list now.');
    };
    fs.querySelector('.fb').append(b);
  };
  fs.addEventListener('change', e => {
    const fb = fs.querySelector('.fb');
    const ok = e.target.value === fs.dataset.answer;
    if (!fs.dataset.tried) { count(fs, ok); showScore(); remember(fs, ok); }
    keep(fs, question, e.target.value);
    fb.className = 'fb';
    void fb.offsetWidth; // restart the feedback animation on every answer
    explain(fs, ok);
    offerGuess(e.target.value);
    fs.classList.remove('shake', 'pop'); void fs.offsetWidth; fs.classList.add(ok ? 'pop' : 'shake');
  });
  const [first, chosen] = (answers.load()[PAGE] || {})[question] || [];
  const input = !fs.dataset.reviewId && [...fs.querySelectorAll('input')].find(i => i.value === chosen);
  if (input) { input.checked = true; count(fs, first === fs.dataset.answer); explain(fs, chosen === fs.dataset.answer); offerGuess(chosen); }
});
showScore();
// All restored, none left to answer: the last one was answered in another tab, or is no longer in the lesson.
if (quizScore.total && quizScore.asked === quizScore.total) finish();
