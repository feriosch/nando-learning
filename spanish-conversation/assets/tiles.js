// Tiles: build a sentence by tapping its pieces. Tap a placed piece to take it back; the next one fills the gap.
// <figure class="tiles" data-config='{"say":"What the sentence has to say, in Japanese",
//   "tiles":["No,","soy","de","Perú."], "audio":"no-soy-de-peru",
//   "rules":[["last",3,"why"], ["first",0,"why"], ["touch",1,2,"why"], ["before",0,2,"why"]],
//   "why":"shown once it's right"}'></figure>
// "tiles" is the usual order. Every order that keeps the rules is right too, so a rule must say why its order is wrong,
// and the first broken one is shown: put the most telling rule first. audio: the file that says the whole sentence (audio.js). touch: a right before b. before: a anywhere before b.
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const keeps = {
    first: (at, a) => at[a] === 0,
    last: (at, a) => at[a] === at.length - 1,
    touch: (at, a, b) => at[a] + 1 === at[b],
    before: (at, a, b) => at[a] < at[b],
  };
  document.querySelectorAll('.tiles').forEach(fig => {
    const { say, tiles, rules, why, audio } = JSON.parse(fig.dataset.config);
    const usual = tiles.map((_, i) => i);
    // line: the tile in each place, or null. at: the place of each tile.
    const broken = line => { const at = usual.map(t => line.indexOf(t)); return rules.find(([kind, ...r]) => !keeps[kind](at, ...r)); };
    console.assert(!broken(usual), 'tiles: the usual order breaks its own rule', say);
    const line = tiles.map(() => null), pool = [...usual].sort((a, b) => tiles[a] < tiles[b] ? -1 : 1);
    let misses = 0, done = false, moved = null;
    fig.innerHTML = `<p class="tl-say">${esc(say)}</p><div class="tl-line"></div><div class="tl-pool"></div><p class="tl-msg" aria-live="polite"></p>`;
    const [lineEl, poolEl, msg] = ['.tl-line', '.tl-pool', '.tl-msg'].map(s => fig.querySelector(s));
    const tile = (t, place) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'tl-tile' + (t === moved ? ' moved' : ''); b.textContent = tiles[t]; b.dataset.t = t;
      b.onclick = () => { if (!done) place(); };
      return b;
    };
    const slot = () => Object.assign(document.createElement('span'), { className: 'tl-slot' });
    const draw = () => {
      const typing = fig.contains(document.activeElement); // on a keyboard, redrawing would lose the place
      lineEl.replaceChildren(...line.map((t, i) => t === null ? slot() : tile(t, () => { line[i] = null; moved = t; fig.classList.remove('bad'); msg.textContent = ''; draw(); })));
      poolEl.replaceChildren(...pool.filter(t => !line.includes(t)).map(t => tile(t, () => { line[line.indexOf(null)] = moved = t; draw(); check(); })));
      if (typing) (poolEl.firstElementChild || lineEl.firstElementChild).focus({ preventScroll: true });
    };
    const finish = text => { done = true; fig.classList.remove('bad'); fig.classList.add('good'); msg.textContent = text + why;
      msg.insertAdjacentHTML('beforeend', ` <button type="button" class="say" data-say="${esc(audio)}">聞く</button>`); };
    const check = () => {
      if (line.includes(null)) return;
      const rule = broken(line);
      if (!rule) return finish(line.every((t, i) => t === i) ? 'できました！' : `それも正解！いちばん自然なのは「${tiles.join(' ')}」です。`);
      misses++;
      fig.classList.add('bad');
      rule.slice(1, -1).forEach(t => lineEl.querySelector(`[data-t="${t}"]`).classList.add('off'));
      msg.textContent = rule.at(-1) + 'ピースをタップすると戻せます。';
      if (misses < 2) return;
      const show = document.createElement('button');
      show.type = 'button'; show.className = 'sb-show'; show.textContent = '答えを見る';
      show.onclick = () => { usual.forEach(t => { line[t] = t; }); draw(); finish('答えはこちら。'); };
      msg.append(show);
    };
    draw();
  });
})();
