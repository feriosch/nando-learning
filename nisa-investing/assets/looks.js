// Looks: one square per look at a fund, so the reader sees how looking less often means fewer falls.
// <figure class="looks" data-config='{"options":[{"label":"every month","looks":"+-+…"}]}'></figure>
// "+" is up since the look before, "-" is down. Every string must be worked out from cited data.
document.querySelectorAll('.looks').forEach(fig => {
  const { options } = JSON.parse(fig.dataset.config);
  fig.innerHTML = `<div class="lab-picker" role="radiogroup" aria-label="How often you look"><span class="lab-label">You look</span>
    ${options.map(o => `<button type="button" role="radio">${o.label}</button>`).join('')}</div>
    <p class="lk-sum" aria-live="polite"></p><div class="lk-grid" aria-hidden="true"></div>`;
  const buttons = [...fig.querySelectorAll('button')];
  const show = i => {
    const { label, looks } = options[i], falls = looks.split('-').length - 1;
    buttons.forEach((b, j) => { b.classList.toggle('on', i === j); b.setAttribute('aria-checked', i === j); });
    fig.querySelector('.lk-sum').innerHTML = `Looking ${label}: ${looks.length} looks, and <strong>${falls} of them show a fall</strong>.`;
    fig.querySelector('.lk-grid').innerHTML = [...looks].map(c => `<i${c === '-' ? ' class="dn"' : ''}></i>`).join('');
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => show(i)));
  show(0);
});
