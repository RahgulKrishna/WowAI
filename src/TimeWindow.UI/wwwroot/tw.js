/* The guide's markup, reactions, background particles and "alive" behaviour. */
window.Mascot = (() => {
  const MOODS = ['happy', 'laugh', 'wow', 'think', 'wink', 'love', 'sleepy', 'oops', 'sad', 'excited'];
  const SVG = {
    spark: c => `<svg viewBox="0 0 24 24"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="${c}"/></svg>`,
    heart: c => `<svg viewBox="0 0 24 24"><path d="M12 21.5S3 15.6 3 9.5A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 9 2.5c0 6.1-9 12-9 12z" fill="${c}"/></svg>`,
    star: c => `<svg viewBox="0 0 24 24"><path d="M12 1.5l3.1 6.6 7.2.9-5.3 4.9 1.4 7.1L12 17.5l-6.4 3.5L7 13.9 1.7 9l7.2-.9z" fill="${c}"/></svg>`,
    drop: c => `<svg viewBox="0 0 24 24"><path d="M12 2s7 8.2 7 13a7 7 0 0 1-14 0c0-4.8 7-13 7-13z" fill="${c}"/></svg>`,
    note: c => `<svg viewBox="0 0 24 24"><path d="M9 17.5a3.2 3.2 0 1 1-2-3V4.2L20 2v12.5a3.2 3.2 0 1 1-2-3V6.3l-9 1.6z" fill="${c}"/></svg>`,
    dot: c => `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="${c}"/></svg>`,
    txt: (c, t) => `<svg viewBox="0 0 24 24"><text x="12" y="20" text-anchor="middle" font-family="Lexend,Arial,sans-serif" font-weight="800" font-size="22" fill="${c}">${t}</text></svg>`,
  };
  /* particles around the face for each reaction: [shape, colours, text] */
  const FX = {
    '': ['spark', ['#FFFFFF', '#FFE58A']],
    happy: ['spark', ['#FFFFFF', '#FFD84D', '#FFB13B']],
    laugh: ['note', ['#FF7A45', '#FFB13B', '#7A5CFF']],
    wow: ['txt', ['#2D8CFF', '#FFFFFF'], '!'],
    think: ['txt', ['#7A5CFF', '#B9A7FF'], '?'],
    wink: ['spark', ['#FFD84D', '#FFFFFF']],
    love: ['heart', ['#FF4D6D', '#FF8FB1', '#FFFFFF']],
    sleepy: ['txt', ['#6F8BFF', '#B5C4FF'], 'z'],
    oops: ['drop', ['#5AB8FF', '#9AD5FF']],
    sad: ['drop', ['#5A9CFF', '#9AC4FF']],
    excited: ['star', ['#FFC21A', '#FF8A00', '#FFFFFF']],
  };
  const SPOTS = [[14, 26], [86, 22], [8, 62], [92, 66], [30, 90], [72, 92], [50, 6]];
  const rnd = (a, b) => a + Math.random() * (b - a);
  let pointerAt = 0;

  const particles = mood => {
    const [shape, cols, t] = FX[mood] || FX[''];
    const n = mood ? 7 : 4;
    return SPOTS.slice(0, n).map(([x, y], k) => `<span style="left:${x}%;top:${y}%;animation-delay:${(k * .37).toFixed(2)}s;transform:scale(${(.75 + (k % 3) * .2).toFixed(2)})">${SVG[shape](cols[k % cols.length], t)}</span>`).join('');
  };

  /* opts: mood, plain (no background), follow (eyes follow pointer) */
  const html = (size, o = {}) => `<div class="sun" style="--s:${size}px" data-m="${o.mood || ''}" data-rest="${o.mood || ''}" ${o.plain ? 'data-plain' : ''} ${o.follow === false ? '' : 'data-follow'} ${o.talk ? 'data-talk' : ''}>
    <div class="sbg"></div><div class="pt">${particles(o.mood || '')}</div>
    <div class="ball"><div class="face"><span class="ck l"></span><span class="ck r"></span><span class="brow l"></span><span class="brow r"></span><span class="eye l"></span><span class="eye r"></span><span class="mouth"></span></div></div></div>`;

  const look = (el, x, y) => { el.style.setProperty('--lx', x.toFixed(2)); el.style.setProperty('--ly', y.toFixed(2)); };
  const blink = el => { const m = el.dataset.m; if (m === 'laugh' || m === 'love' || m === 'excited' || m === 'oops') return; el.classList.add('blink'); setTimeout(() => el.classList.remove('blink'), 140); };
  const setMood = (el, m) => { el.dataset.m = m; const pt = el.querySelector('.pt'); if (pt) pt.innerHTML = particles(m); };

  function react(el, mood, ms) {
    setMood(el, mood || '');
    clearTimeout(el._rt);
    if (ms) el._rt = setTimeout(() => setMood(el, el.dataset.rest || ''), ms);
  }
  function talk(el, ms) {
    el.classList.add('talk'); clearTimeout(el._tt);
    el._tt = setTimeout(() => el.classList.remove('talk'), ms);
  }
  /* never still: blinks, glances, and now and then a surprise reaction */
  function live(el, moods = MOODS) {
    if (el._alive) return; el._alive = true;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // the phone asks for no motion: Sunny keeps still
    const loop = (fn, a, b) => { const t = () => { fn(); setTimeout(t, rnd(a, b)); }; setTimeout(t, rnd(a, b)); };
    loop(() => blink(el), 2200, 5000);
    loop(() => { if (Date.now() - pointerAt > 2500) look(el, rnd(-1, 1), rnd(-.8, .8)); }, 900, 2400);
    loop(() => { if (el.dataset.auto !== 'off' && !el.classList.contains('talk')) react(el, moods[Math.floor(Math.random() * moods.length)], rnd(1800, 2800)); }, 4000, 7000);
  }
  addEventListener('pointermove', e => {
    pointerAt = Date.now();
    document.querySelectorAll('.sun[data-follow]').forEach(el => {
      const r = el.getBoundingClientRect(), k = v => Math.max(-1, Math.min(1, v));
      look(el, k((e.clientX - r.left - r.width / 2) / (innerWidth / 2.5)), k((e.clientY - r.top - r.height / 2) / (innerHeight / 2.5)));
    });
  });
  return { MOODS, html, react, talk, live, look };
})();

/* Bridges for the Razor screens (TimeWindow.UI): Sunny, the voice and saved progress. */
window.tw = {
  /* draws Sunny inside host; auto = now and then a surprise reaction */
  mount(host, size, mood, plain, auto, follow) {
    if (!host) return; /* the page was left before Sunny drew */
    host.innerHTML = Mascot.html(size, { mood, plain, follow });
    const s = host.firstElementChild; if (!s) return;
    if (!auto) s.dataset.auto = 'off';
    Mascot.live(s);
  },
  mood(host, mood) {
    const s = host && host.firstElementChild; if (!s) return;
    s.dataset.rest = mood || ''; Mascot.react(s, mood || '');
  },
  react(host, mood, ms) { const s = host && host.firstElementChild; if (s) Mascot.react(s, mood, ms); },
  talk(host, ms) { const s = host && host.firstElementChild; if (s) Mascot.talk(s, ms); },
  speak(text) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.95; u.pitch = 1.15; u.lang = 'en-IN';
    const v = speechSynthesis.getVoices().find(v => v.lang === 'en-IN') || speechSynthesis.getVoices().find(v => v.lang.startsWith('en'));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  },
  stopSpeaking() { if ('speechSynthesis' in window) speechSynthesis.cancel(); },
  // Sunny's recorded voice (wwwroot/voice): one clip at a time
  play(url) {
    tw.stopAudio();
    const a = new Audio(url);
    tw._audio = a;
    a.play().catch(() => { });
  },
  stopAudio() { if (tw._audio) { tw._audio.pause(); tw._audio = null; } },
  // Little sound effects, made on the spot with Web Audio (no files): 'warp' for time travel, 'pop' for a page turn,
  // 'chime' for a right answer or the end of a story.
  sfx(kind) {
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      const ctx = tw._ctx || (tw._ctx = new C());
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime, out = ctx.createGain();
      out.gain.value = 0.5; out.connect(ctx.destination);
      const tone = (f1, f2, at, len, type, vol) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type || 'sine';
        o.frequency.setValueAtTime(f1, t + at);
        o.frequency.exponentialRampToValueAtTime(f2, t + at + len);
        g.gain.setValueAtTime(0.0001, t + at);
        g.gain.exponentialRampToValueAtTime(vol || 0.3, t + at + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + at + len);
        o.connect(g); g.connect(out); o.start(t + at); o.stop(t + at + len + 0.05);
      };
      if (kind === 'warp') {
        // a rushing wind that sweeps up, then sparkly bells as we land
        const n = ctx.sampleRate * 1.4, buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        const src = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
        src.buffer = buf; bp.type = 'bandpass'; bp.Q.value = 1.2;
        bp.frequency.setValueAtTime(250, t); bp.frequency.exponentialRampToValueAtTime(3200, t + 0.9); bp.frequency.exponentialRampToValueAtTime(600, t + 1.4);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.9, t + 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
        src.connect(bp); bp.connect(g); g.connect(out); src.start(t); src.stop(t + 1.45);
        tone(180, 900, 0, 0.9, 'triangle', 0.12);
        [1318, 1568, 2093].forEach((f, i) => tone(f, f, 1.0 + i * 0.09, 0.5, 'sine', 0.18));
      } else if (kind === 'shimmer' || kind === 'travel') {
        // soft fairy bells running up the scale over a gentle airy breath: a sparkle, not a bang
        const long = kind === 'travel', len = long ? 1.4 : 0.8;
        const n = Math.floor(ctx.sampleRate * len), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        const src = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), g = ctx.createGain();
        src.buffer = buf; hp.type = 'highpass'; hp.frequency.value = 6000;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(long ? 0.09 : 0.05, t + len * 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
        src.connect(hp); hp.connect(g); g.connect(out); src.start(t); src.stop(t + len);
        const notes = long ? [1047, 1319, 1568, 1760, 2093, 2349, 2637, 3136] : [1568, 2093, 2349, 2637, 3136];
        notes.forEach((f, i) => tone(f, f, i * (long ? 0.11 : 0.07), long ? 0.9 : 0.6, 'sine', 0.07));
      } else if (kind === 'chak') {
        // a comic page snapping in: a quick swish, then a sharp "chak"
        const n = Math.floor(ctx.sampleRate * 0.22), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
        const src = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), g = ctx.createGain();
        src.buffer = buf; hp.type = 'highpass';
        hp.frequency.setValueAtTime(900, t); hp.frequency.exponentialRampToValueAtTime(4000, t + 0.18);
        g.gain.value = 0.8; src.connect(hp); hp.connect(g); g.connect(out); src.start(t);
        tone(2200, 300, 0.17, 0.06, 'square', 0.22);
        tone(140, 60, 0.17, 0.12, 'sine', 0.5);
        tone(700, 1400, 0.42, 0.1, 'sine', 0.18);
      } else if (kind === 'pop') {
        tone(500, 900, 0, 0.12, 'sine', 0.25);
      } else if (kind === 'chime') {
        [784, 988, 1175, 1568].forEach((f, i) => tone(f, f, i * 0.1, 0.6, 'sine', 0.2));
      }
    } catch { }
  },
  load(key) { try { return localStorage.getItem(key); } catch { return null; } },
  save(key, value) { try { localStorage.setItem(key, value); } catch { } },
  top() { const m = document.querySelector('.screen'); if (m) m.scrollTop = 0; window.scrollTo(0, 0); },
};
