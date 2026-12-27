// Completed lessons: a circle beside each lesson on a course page, the same in every browser signed in to Nando.
// A lesson completes when quiz.js says all its questions are answered ('quiz:done'); a tap on a circle changes it too.
// Every course page and lesson loads this file, before quiz.js. There is nothing to configure.
// The browser keeps each change until Nando has it, so it also works signed out, offline and from disk.
// Why, and what Nando keeps: nando-server's ADR 0024.
(() => {
  const [, course, lesson] = location.pathname.match(/([a-z0-9-]+)\/(?:lessons\/([a-z0-9-]+)\.html|(?:index\.html)?)$/) || [];
  if (!course) return;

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

  // Only learning.<domain> has a Nando to talk to.
  const nando = name => location.hostname.startsWith('learning.') && location.origin.replace('//learning.', `//${name}.`);
  const call = (method, name = '', body) => fetch(`${nando('api')}/api/courses/${course}/completed-lessons${name && '/' + name}`, {
    method, credentials: 'include', ...(body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
  });
  const run = async () => {
    if (!nando('api') || lesson && !Object.keys(load().unsent).length) return;
    const answer = await call('GET');
    signIn.hidden = answer.status !== 401;
    if (!answer.ok) return;
    const names = (await answer.json()).map(c => c.lesson);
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

  // The course page.
  const signIn = document.createElement('span');
  const circles = lesson ? [] : [...document.querySelectorAll('ol.course-list a[href^="lessons/"]')].map((a, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'done'; b.textContent = i + 1;
    b.setAttribute('aria-label', 'Completed: ' + a.textContent);
    b.name = a.getAttribute('href').slice('lessons/'.length, -'.html'.length);
    b.onclick = () => set(b.name, !isDone(b.name));
    a.before(b);
    return b;
  });
  const draw = () => circles.forEach(b => b.setAttribute('aria-pressed', isDone(b.name)));
  if (circles.length) {
    const note = document.createElement('p');
    note.className = 'done-note';
    note.textContent = 'A circle fills when you have answered every question in its lesson, or when you tap it. ';
    signIn.hidden = true;
    if (nando('web')) signIn.innerHTML = `The circles stay in this browser only: <a href="${nando('web')}/sign-in">sign in</a> to see them on every device.`;
    note.append(signIn);
    circles[0].closest('ol').after(note);
    draw();
  }

  if (lesson) document.addEventListener('quiz:done', () => set(lesson, true));
  // Opening the page, coming back to it (also from the sign-in page), and being online again.
  addEventListener('pageshow', () => { draw(); sync(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { draw(); sync(); } });
  addEventListener('online', sync);
})();
