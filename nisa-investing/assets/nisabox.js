// NISA box: invest year by year, sell, and watch both limits.
// <figure class="nisabox"></figure>
// Rules (FSA, JSDA Q&A Q7, Q8, Q27, Q28), in 万円: 120 a year in つみたて, 240 in 成長, 1,800 held at
// once, of which 成長 1,200. Room is counted at cost. Sold room returns the next January.
(() => {
  const YEAR = { t: 120, g: 240 }, ALL = 1800, GROWTH = 1200, LOT = 100, WORTH = 150;
  const fresh = () => ({ year: 0, t: 0, g: 0, lockT: 0, lockG: 0, usedT: 0, usedG: 0 });
  const room = s => ALL - s.t - s.g - s.lockT - s.lockG;
  // One calendar year: last year's sales free their room, then the plan is bought as far as it fits.
  const invest = (s, plan) => {
    const n = { ...s, year: s.year + 1, lockT: 0, lockG: 0 };
    n.usedT = Math.min(plan.t, YEAR.t, room(n)); n.t += n.usedT;
    n.usedG = Math.min(plan.g, YEAR.g, GROWTH - n.g, room(n)); n.g += n.usedG;
    return n;
  };
  // Sell one fund that cost LOT, from the bigger part.
  const sell = s => {
    const part = s.g >= s.t ? 'g' : 't', lock = part === 'g' ? 'lockG' : 'lockT';
    return s[part] < LOT ? s : { ...s, [part]: s[part] - LOT, [lock]: s[lock] + LOT };
  };
  globalThis.nisaBox = { fresh, room, invest, sell };
  if (typeof document === 'undefined') return;

  const yen = man => '¥' + (man * 10000).toLocaleString('en-US');
  const PLANS = [
    { key: 't', label: 'つみたて', options: [[0, 'nothing'], [12, '¥10,000 a month'], [36, '¥30,000 a month'], [120, '¥100,000 a month']] },
    { key: 'g', label: '成長', options: [[0, 'nothing'], [60, '¥600,000 a year'], [240, '¥2,400,000 a year']] },
  ];
  document.querySelectorAll('.nisabox').forEach(fig => {
    let s = fresh(); const plan = { t: 36, g: 0 };
    fig.innerHTML = PLANS.map(p => `
      <div class="lab-picker" role="radiogroup" aria-label="${p.label}"><span class="lab-label">${p.label}</span>
        ${p.options.map(([v, l]) => `<button type="button" role="radio" data-k="${p.key}" data-v="${v}">${l}</button>`).join('')}
      </div>`).join('') + `
      <div class="rw-controls nb-act"><button type="button" data-a="1">Invest for 1 year</button><button type="button" data-a="5">Invest for 5 years</button>
        <button type="button" data-a="sell">Sell one fund</button><button type="button" data-a="reset">Start again</button></div>
      <div class="nb-row"><span>This year, つみたて</span><div class="nb-bar"><i class="t" data-b="yt"></i></div><b data-n="yt"></b></div>
      <div class="nb-row"><span>This year, 成長</span><div class="nb-bar"><i class="g" data-b="yg"></i></div><b data-n="yg"></b></div>
      <div class="nb-row nb-life"><span>Lifetime</span><div class="nb-bar"><i class="t" data-b="t"></i><i class="g" data-b="g"></i><i class="lock" data-b="lock"></i></div><b data-n="all"></b></div>
      <p class="nb-key"><span class="t">つみたて</span><span class="g">成長</span><span class="lock">sold, room back next January</span></p>
      <p class="nb-msg" aria-live="polite"></p>`;
    const show = msg => {
      const lock = s.lockT + s.lockG;
      for (const [k, w] of Object.entries({ yt: s.usedT / YEAR.t, yg: s.usedG / YEAR.g, t: s.t / ALL, g: s.g / ALL, lock: lock / ALL }))
        fig.querySelector(`[data-b="${k}"]`).style.width = 100 * w + '%';
      fig.querySelector('[data-n="yt"]').textContent = `${s.usedT} / ${YEAR.t}万`;
      fig.querySelector('[data-n="yg"]').textContent = `${s.usedG} / ${YEAR.g}万`;
      fig.querySelector('[data-n="all"]').textContent = `${(ALL - room(s)).toLocaleString('en-US')} / 1,800万`;
      fig.querySelectorAll('[data-k]').forEach(b => {
        const on = plan[b.dataset.k] === +b.dataset.v;
        b.classList.toggle('on', on); b.setAttribute('aria-checked', on);
      });
      fig.querySelector('[data-a="sell"]').disabled = Math.max(s.t, s.g) < LOT;
      fig.querySelector('.nb-msg').innerHTML = msg;
    };
    const run = years => {
      const before = s; let back = 0;
      for (let i = 0; i < years; i++) { back += s.lockT + s.lockG; s = invest(s, plan); }
      const put = s.t + s.g - before.t - before.g;
      const out = [`<strong>Year ${s.year}.</strong> You invested ${yen(put)}${years > 1 ? ` over ${years} years` : ''}. Lifetime room left: ${yen(room(s))}.`];
      if (back) out.push(`The ${yen(back)} of room from your sale came back in January.`);
      if (!room(s)) out.push('The box is full. What you hold stays tax-free for as long as you keep it.');
      else if (plan.g && s.g === GROWTH) out.push('成長 has reached its own ¥12,000,000 limit. Only つみたて still has room.');
      show(out.join(' '));
    };
    fig.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.k) { plan[b.dataset.k] = +b.dataset.v; show('Plan changed. It applies from the next year you invest.'); }
      else if (b.dataset.a === 'reset') { s = fresh(); show('Empty box. Pick a plan, then invest for a year.'); }
      else if (b.dataset.a === 'sell') {
        s = sell(s);
        show(`Sold a fund that cost ${yen(LOT)} and is now worth ${yen(WORTH)}. You receive all ${yen(WORTH)}, tax-free. The room that comes back is ${yen(LOT)}, what it <em>cost</em>, and only next January.`);
      } else run(+b.dataset.a);
    });
    show('Empty box. Pick a plan, then invest for a year.');
  });
})();
