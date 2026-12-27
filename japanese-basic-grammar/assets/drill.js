// Drill: one sentence at a time, with two to four choices. What you miss comes back at the end, until it's all right.
// <figure class="drill" data-config='{"ask":"に or で?","items":[
//   {"say":"駅前{}コンビニがある。","options":["に","で"],"answer":0,"why":"plain text"}, …]}'></figure>
// {} is the gap that the choice fills. Without it, the choices sort the whole sentence.
// The first round keeps this order; "Again" shuffles it.
// For practice only: it doesn't count for the score, the review list or the lesson's circle.
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  document.querySelectorAll('.drill').forEach(fig => {
    const { ask, items } = JSON.parse(fig.dataset.config);
    let queue = items.map((_, i) => i), first = 0, missed = new Set();
    const go = (html, label, next) => {
      fig.insertAdjacentHTML('beforeend', `<p class="dr-msg" aria-live="polite">${html}</p><button type="button" class="dr-next">${label}</button>`);
      const b = fig.querySelector('.dr-next'); b.onclick = next; b.focus({ preventScroll: true });
    };
    const show = () => {
      const { say, options, answer, why } = items[queue[0]], sentence = fill => esc(say).replace('{}', `<mark>${fill}</mark>`);
      fig.classList.remove('good', 'bad');
      fig.innerHTML = `<p class="tl-say">${esc(ask)}<span class="dr-left">${queue.length} to go</span></p><p class="dr-say">${sentence('　')}</p>
        <div class="dr-options">${options.map(o => `<button type="button" class="tl-tile">${esc(o)}</button>`).join('')}</div>`;
      const buttons = [...fig.querySelectorAll('.tl-tile')];
      buttons.forEach((b, i) => { b.onclick = () => {
        const ok = i === answer, item = queue.shift();
        if (!ok) { missed.add(item); queue.push(item); } else if (!missed.has(item)) first++;
        buttons.forEach((x, j) => { x.disabled = true; x.classList.toggle('yes', j === answer); x.classList.toggle('no', j === i && !ok); });
        fig.querySelector('.dr-say').innerHTML = sentence(esc(options[answer]));
        fig.classList.add(ok ? 'good' : 'bad');
        go((ok ? 'Right. ' : 'Not quite. It comes back later. ') + esc(why), queue.length ? 'Next' : 'Finish', queue.length ? show : done);
      }; });
    };
    const done = () => {
      fig.classList.remove('bad'); fig.classList.add('good');
      fig.innerHTML = `<p class="tl-say">${esc(ask)}</p>`;
      go(`All ${items.length} right, ${first} of them on the first try.`, 'Again', () => { queue = items.map((_, i) => i).sort(() => Math.random() - .5); first = 0; missed = new Set(); show(); fig.querySelector('.tl-tile').focus({ preventScroll: true }); });
    };
    show();
  });
})();
