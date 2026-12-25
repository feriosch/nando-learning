// Practice: a mock app, one screen at a time. Tap the button that does what the goal says.
// <figure class="practice" data-config='{"screens":[{"goal":"what to do","title":"screen title","rows":[["label","value"]],
//   "btns":["購入","積立設定"],"ok":1,"yes":"why it's right","no":{"0":"what that button does"}}]}'></figure>
// "ok" is the index of the right button. Every other button needs an entry in "no".
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  document.querySelectorAll('.practice').forEach(fig => {
    const { screens } = JSON.parse(fig.dataset.config);
    let at = 0, misses = 0;
    fig.innerHTML = '<p class="pr-goal"></p><p class="pr-msg" aria-live="polite"></p><div class="pr-phone"></div>';
    const [goal, msg, phone] = fig.children;
    const say = (cls, text) => { msg.className = 'pr-msg ' + cls; msg.textContent = text; };
    const render = () => {
      const s = screens[at];
      if (!s) {
        goal.innerHTML = `<strong>Done.</strong> ${screens.length} screens, ${misses} wrong tap${misses === 1 ? '' : 's'}.`;
        phone.innerHTML = '<button type="button" class="pr-btn">Start again</button>';
        phone.firstChild.onclick = () => { at = misses = 0; say('', ''); render(); };
        return;
      }
      goal.innerHTML = `<strong>Screen ${at + 1} of ${screens.length}.</strong> ${esc(s.goal)}`;
      phone.innerHTML = `<p class="pr-title" lang="ja">${esc(s.title)}</p>`
        + (s.rows || []).map(([k, v]) => `<div class="pr-row" lang="ja"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')
        + s.btns.map((b, i) => `<button type="button" class="pr-btn" lang="ja" data-i="${i}">${esc(b)}</button>`).join('');
      phone.querySelectorAll('.pr-btn').forEach((b, i) => b.addEventListener('click', () => {
        if (i === s.ok) { at++; say('good', s.yes); render(); fig.querySelector('.pr-btn').focus({ preventScroll: true }); }
        else { misses++; b.classList.add('wrong'); say('bad', s.no[i]); }
      }));
    };
    render();
  });
})();
