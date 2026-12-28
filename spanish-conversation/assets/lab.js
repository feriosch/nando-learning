// Lab: pick options, see the verified output for that combination.
// <figure class="lab" data-config='{"pickers":[{"label":"Go value","options":["A","B"]}, ...],
//   "code":"json.Marshal(User{Nickname: {0}}) // tag {1}",
//   "out":{"0|0":"…","1|0":"…"}, "warn":{"1|0":"why this combination is a trap"}}'></figure>
// {n} in "code" is replaced by picker n's choice; without "code", only the result shows. Keys join the chosen indexes with "|".
// "label": what the result is called. "say": {"0|0":"hola"} adds a button that plays that file (audio.js).
// Every entry in "out" must be worked out from a cited rule.
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  document.querySelectorAll('.lab').forEach(fig => {
    const cfg = JSON.parse(fig.dataset.config);
    const pick = cfg.pickers.map(() => 0);
    fig.innerHTML = cfg.pickers.map((p, i) => `
      <div class="lab-picker" role="radiogroup" aria-label="${esc(p.label)}"><span class="lab-label">${esc(p.label)}</span>
        ${p.options.map((o, j) => `<button type="button" role="radio" data-p="${i}" data-o="${j}"><code>${esc(o)}</code></button>`).join('')}
      </div>`).join('') + `
      <pre class="lab-code"${cfg.code ? '' : ' hidden'}></pre>
      <div class="lab-out" aria-live="polite"><span class="lab-arrow">${esc(cfg.label)}</span><code class="lab-result"></code>${cfg.say ? '<button type="button" class="say">聞く</button>' : ''}</div>
      <p class="lab-warn" aria-live="polite"></p>`;
    const render = () => {
      const key = pick.join('|');
      fig.querySelectorAll('.lab-picker button').forEach(b => {
        const on = pick[b.dataset.p] == b.dataset.o;
        b.classList.toggle('on', on); b.setAttribute('aria-checked', on);
      });
      fig.querySelector('.lab-code').innerHTML = esc(cfg.code || '').replace(/\{(\d)\}/g, (_, n) => `<mark>${esc(cfg.pickers[n].options[pick[n]])}</mark>`);
      const out = fig.querySelector('.lab-result');
      out.textContent = cfg.out[key];
      out.classList.remove('flip'); void out.offsetWidth; out.classList.add('flip');
      if (cfg.say) fig.querySelector('.say').dataset.say = cfg.say[key];
      const warn = (cfg.warn || {})[key] || '';
      const w = fig.querySelector('.lab-warn');
      w.textContent = warn; w.classList.toggle('on', !!warn);
      fig.classList.toggle('danger', !!warn);
    };
    fig.querySelectorAll('.lab-picker button').forEach(b => b.addEventListener('click', () => { pick[b.dataset.p] = +b.dataset.o; render(); }));
    render();
  });
})();
