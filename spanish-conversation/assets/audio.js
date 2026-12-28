// Sound. Load it on every page. How the files in ../audio are made is in NOTES.md.
// <button type="button" class="say" data-say="hola">hola</button> plays ../audio/hola.mp3, also when a widget adds it later.
// <figure class="dialogue"><ol><li><b>Luis</b><button class="say" data-say="…">Spanish</button><span class="tr">Japanese</span></li>…</ol></figure>
//   gets three buttons: play all, slower, and show the Japanese, which is hidden at first.
// <figure class="dialogue repeat"> leaves a gap after each line, for saying it aloud. Nothing is recorded.
(() => {
  const folder = new URL('../audio/', document.currentScript.src);
  const player = new Audio(); // only one: an iPhone lets it go on to the next line because a tap started it
  let lit = null, playing = 0; // playing: which tap the sound belongs to, so an older one stops
  const light = el => { lit?.classList.remove('playing'); lit = el; el?.classList.add('playing'); };
  const play = (el, slow) => new Promise((ended, failed) => {
    player.src = folder + el.dataset.say + '.mp3';
    player.defaultPlaybackRate = player.playbackRate = slow ? .75 : 1;
    player.onended = () => { light(null); ended(); };
    player.onerror = () => { light(null); failed(); };
    light(el);
    player.play().catch(() => {}); // a newer tap interrupted it, or onerror tells
  });
  const stop = () => { playing++; player.pause(); light(null); document.querySelectorAll('.dialogue').forEach(f => f.dispatchEvent(new Event('stopped'))); };

  document.addEventListener('click', e => {
    const el = e.target.closest('.say');
    if (!el) return;
    e.preventDefault(); // inside a question's label it would also choose the answer
    stop();
    play(el, el.closest('.dialogue')?.classList.contains('slow')).catch(() => {});
  });

  document.querySelectorAll('.dialogue').forEach(fig => {
    const repeat = fig.classList.contains('repeat'), start = repeat ? 'まねして言う' : 'ぜんぶ聞く';
    const lines = [...fig.querySelectorAll('.say')];
    fig.insertAdjacentHTML('afterbegin', `<div class="dl-nav"><button type="button" class="dl-play">${start}</button>
      <button type="button" class="dl-slow" aria-pressed="false">ゆっくり</button>
      <button type="button" class="dl-tr" aria-pressed="false">日本語</button></div>`);
    fig.insertAdjacentHTML('beforeend', '<p class="dl-msg" aria-live="polite"></p>');
    fig.classList.add('js');
    const [all, slow, tr, msg] = ['.dl-play', '.dl-slow', '.dl-tr', '.dl-msg'].map(s => fig.querySelector(s));
    const toggle = (b, name) => { b.onclick = () => b.setAttribute('aria-pressed', fig.classList.toggle(name)); };
    toggle(slow, 'slow'); toggle(tr, 'show-tr');
    const reset = () => { all.textContent = start; all.classList.remove('on'); msg.textContent = ''; lines.forEach(l => l.classList.remove('your-turn')); };
    fig.addEventListener('stopped', reset);
    all.onclick = async () => {
      const wasOn = all.classList.contains('on');
      stop();
      if (wasOn) return;
      const mine = playing;
      all.textContent = 'とめる'; all.classList.add('on');
      try {
        for (const line of lines) {
          await play(line, slow.getAttribute('aria-pressed') === 'true');
          if (mine !== playing) return;
          if (repeat) { line.classList.add('your-turn'); msg.textContent = 'どうぞ！'; }
          await new Promise(next => setTimeout(next, repeat ? 1200 + 1500 * player.duration / player.playbackRate : 350));
          if (mine !== playing) return;
          line.classList.remove('your-turn'); msg.textContent = '';
        }
        reset();
        if (repeat) msg.textContent = '¡Muy bien! よくできました。';
      } catch { if (mine === playing) { reset(); msg.textContent = '音が出ませんでした。電波のいいところで、もう一度どうぞ。'; } }
    };
  });
})();
