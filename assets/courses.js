// Completed lessons: a circle beside each lesson on a course page, the same in every browser signed in to Nando.
// A lesson completes when quiz.js says all its questions are answered ('quiz:done'); a tap on a circle changes it too.
// The home page marks a course as completed while every lesson that its page lists is.
// The home page, every course page and every lesson load this file, before quiz.js. There is nothing to configure.
// The browser keeps each change until Nando has it, so it also works signed out, offline and from disk.
// On a page in Japanese, the texts are in Japanese and there is no sign-in link: its learner has no Nando.
// Why, and what Nando keeps: nando-server's ADR 0024.
(() => {
  const [, here, lesson] = location.pathname.match(/([a-z0-9-]+)\/(?:lessons\/([a-z0-9-]+)\.html|(?:index\.html)?)$/) || [];
  // Only learning.<domain> has a Nando to talk to.
  const nando = name => location.hostname.startsWith('learning.') && location.origin.replace('//learning.', `//${name}.`);
  const japanese = document.documentElement.lang === 'ja';
  const signIn = document.createElement('span');
  // Opening the page, coming back to it (also from the sign-in page), and being online again.
  const onReturn = refresh => {
    addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
    addEventListener('online', refresh);
  };

  // What one course's lessons are, here and in Nando. draw: shows it, after every change.
  const open = (course, draw) => {
    // done: the lessons Nando last said are completed. unsent: what changed here since, lesson → time, or null if undone.
    const KEY = course + ':completed';
    const load = () => { try { return { done: [], unsent: {}, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return { done: [], unsent: {} }; } };
    const update = change => { const all = load(); change(all); try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* storage blocked */ } draw(); };
    const isDone = name => { const { done, unsent } = load(); return name in unsent ? !!unsent[name] : done.includes(name); };
    const sent = new Set(); // sent from this page, so Nando may have them even if its answer never came
    const set = (name, done) => {
      update(all => {
        if (done) all.unsent[name] ||= new Date().toISOString(); // the first time counts
        else if (all.done.includes(name) || sent.has(name)) all.unsent[name] = null;
        else delete all.unsent[name]; // Nando never had it from here: an undo would only erase another device's
      });
      sync();
    };

    const call = (method, name = '', body) => fetch(`${nando('api')}/api/courses/${course}/completed-lessons${name && '/' + name}`, {
      method, credentials: 'include', ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
    });
    const run = async () => {
      if (!nando('api') || lesson && !Object.keys(load().unsent).length) return;
      const before = JSON.stringify(load());
      const answer = await call('GET');
      signIn.hidden = answer.status !== 401;
      if (!answer.ok) return;
      const names = (await answer.json()).map(c => c.lesson);
      if (JSON.stringify(load()) !== before) return sync(); // changed meanwhile, maybe in another tab: this answer may be older
      update(all => { all.done = names; });
      for (const [name, at] of Object.entries(load().unsent)) {
        if (load().unsent[name] !== at) continue; // tapped since: the next sync has it
        sent.add(name);
        if (!(await call(at ? 'PUT' : 'DELETE', name, at && { completedAt: at })).ok) continue;
        update(all => {
          all.done = all.done.filter(d => d !== name).concat(at ? name : []);
          if (all.unsent[name] === at) delete all.unsent[name]; // unless it was tapped again meanwhile
        });
      }
    };
    // One at a time. Offline or a server error: what is unsent waits for the next one.
    let last = Promise.resolve();
    const sync = () => { last = last.then(run).catch(() => {}); };
    onReturn(() => { draw(); sync(); });
    return { isDone, set };
  };
  const lessonLinks = page => [...page.querySelectorAll('ol.course-list a[href^="lessons/"]')];
  const nameOf = a => a.getAttribute('href').slice('lessons/'.length, -'.html'.length);

  // The home page: a course is completed while every lesson that its page lists is. Not kept anywhere, so a new lesson undoes it.
  if (location.protocol !== 'file:') document.querySelectorAll('ul.course-list a[href$="/"]').forEach(a => { // a page can't read another from disk
    const mark = document.createElement('span');
    mark.className = 'course-done'; mark.setAttribute('role', 'img'); mark.setAttribute('aria-label', 'Completed');
    let lessons = [];
    const draw = () => {
      const done = lessons.length > 0 && lessons.every(course.isDone);
      if (done !== mark.isConnected) done ? a.parentElement.querySelector('.icon').append(mark) : mark.remove();
    };
    const course = open(a.getAttribute('href').slice(0, -1), draw);
    // Read again on every return: a tab can stay open while a lesson is added.
    onReturn(async () => {
      const html = await fetch(a.href).then(page => page.ok && page.text()).catch(() => ''); // offline: the list it had
      if (!html) return;
      lessons = lessonLinks(new DOMParser().parseFromString(html, 'text/html')).map(nameOf);
      draw();
    });
  });

  // The course page.
  const links = lessonLinks(document);
  if (links.length) {
    const course = open(here, () => circles.forEach(b => b.setAttribute('aria-pressed', course.isDone(b.name))));
    const circles = links.map(a => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'done'; b.textContent = parseInt(nameOf(a)) || 'T'; // a test has no number
      b.setAttribute('aria-label', (japanese ? '完了：' : 'Completed: ') + a.textContent);
      b.name = nameOf(a);
      b.setAttribute('aria-pressed', course.isDone(b.name));
      b.onclick = () => course.set(b.name, !course.isDone(b.name));
      a.before(b);
      return b;
    });
    const note = document.createElement('p');
    note.className = 'done-note';
    note.textContent = japanese ? '問題にぜんぶ答えると、丸に印がつきます。丸をタップしてつけたり消したりもできます。'
      : 'A circle fills when you have answered every question in its lesson, or when you tap it. ';
    signIn.hidden = true;
    if (nando('web')) signIn.innerHTML = `The circles stay in this browser only: <a href="${nando('web')}/sign-in">sign in</a> to see them on every device.`;
    if (!japanese) note.append(signIn);
    circles[0].closest('ol').after(note);
  }

  if (lesson) {
    const course = open(here, () => {});
    document.addEventListener('quiz:done', () => course.set(lesson, true));
  }
})();
