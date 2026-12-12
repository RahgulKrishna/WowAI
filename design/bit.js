/* Bit: markup, reactions and "alive" behaviour (blinks, glances, follows the pointer, random reactions). */
window.Bit = (() => {
  const MOODS = ['happy', 'laugh', 'wow', 'think', 'wink', 'love', 'sleepy', 'oops', 'sad', 'excited'];
  const rnd = (a, b) => a + Math.random() * (b - a);
  let pointerAt = 0;

  const html = (size, rings = [], attrs = '') =>
    `<div class="bit" style="--s:${size}px" ${attrs}>${rings.map((c, k) => `<span class="ring" style="--c:${c};--r:${k * 36 - 20}deg"></span>`).join('')}<div class="ball"><div class="face"><span class="eye l"></span><span class="eye r"></span><span class="mouth"></span></div></div><span class="fx"></span></div>`;

  const look = (el, x, y) => { el.style.setProperty('--lx', x.toFixed(2)); el.style.setProperty('--ly', y.toFixed(2)); };
  const blink = el => { el.classList.add('blink'); setTimeout(() => el.classList.remove('blink'), 140); };

  /* show a reaction; with ms it goes back to calm afterwards */
  function react(el, mood, ms) {
    el.dataset.m = mood || '';
    clearTimeout(el._rt);
    if (ms) el._rt = setTimeout(() => { el.dataset.m = el.dataset.rest || ''; }, ms);
  }

  /* talk for ms milliseconds (mouth moves) */
  function talk(el, ms) {
    el.classList.add('talk');
    clearTimeout(el._tt);
    el._tt = setTimeout(() => el.classList.remove('talk'), ms);
  }

  /* keep Bit alive: never still for long */
  function live(el, moods = MOODS) {
    if (el._alive) return; el._alive = true;
    const loop = (fn, a, b) => { const t = () => { fn(); el._timers.push(setTimeout(t, rnd(a, b))); }; el._timers.push(setTimeout(t, rnd(a, b))); };
    el._timers = [];
    loop(() => blink(el), 2200, 5000);
    loop(() => { if (Date.now() - pointerAt > 2500 && !el.dataset.m) look(el, rnd(-1, 1), rnd(-.8, .8)); }, 900, 2400);
    loop(() => { if (el.dataset.auto !== 'off' && !el.classList.contains('talk')) react(el, moods[Math.floor(Math.random() * moods.length)], rnd(1600, 2600)); }, 3500, 6500);
  }

  /* eyes follow the pointer or finger */
  addEventListener('pointermove', e => {
    pointerAt = Date.now();
    document.querySelectorAll('.bit[data-follow]').forEach(el => {
      if (el.dataset.m === 'think' || el.dataset.m === 'sleepy') return;
      const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const k = v => Math.max(-1, Math.min(1, v));
      look(el, k((e.clientX - cx) / (innerWidth / 2.5)), k((e.clientY - cy) / (innerHeight / 2.5)));
    });
  });

  return { MOODS, html, react, talk, live, look, blink };
})();
