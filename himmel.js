/*
Webseite captain.multifredding.de - Himmel. skripte/make_seite.py kopiert diese Datei als himmel.js
neben die Seiten. Derselbe Himmel wie in der Story (web/regelwerk/regelwerk.js): Nebel in Petrol,
drei Ebenen Sterne, die funkeln und verschieden schnell ziehen, ab und zu eine Sternschnuppe. Beim
Scrollen ziehen die Ebenen mit (hinten langsam, vorn schneller). Gezeichnet wird in Himmelspixeln
(PX Bildschirmpixel je Himmelspixel), 20 Bilder je Sekunde, und nur, solange die Seite zu sehen ist.
Wie in der Story laufen die Animationen immer, auch wenn das System wenig Bewegung wuenscht.
*/
(() => {
  'use strict';
  const canvas = document.querySelector('.himmel canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const css = getComputedStyle(document.documentElement);
  const hex = v => { const s = css.getPropertyValue(v).trim().replace('#', ''); return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16)); };
  const base = hex('--nacht-0'), deep = hex('--nacht-1'), tint = hex('--eis-1');
  const starColors = ['--weiss', '--eis-4', '--bernstein-4', '--metall-5'].map(hex);
  const PX = 3;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + 0.5) / 16);
  let w = 0, h = 0, image = null, buf = null, fogBuf = null, fogKey = '', stars = [], comet = null;
  let t = 0, last = 0, next = 2500, running = false, seed = 11;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // weiches, kachelbares Rauschen fuer die Nebel
  const N = 64, noise = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) noise[i] = rand();
  const smooth = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
    const at = (a, b) => noise[((b % N + N) % N) * N + ((a % N + N) % N)];
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    return (at(xi, yi) * (1 - sx) + at(xi + 1, yi) * sx) * (1 - sy) + (at(xi, yi + 1) * (1 - sx) + at(xi + 1, yi + 1) * sx) * sy;
  };
  const fog = (x, y) => smooth(x / 22, y / 22) * 0.65 + smooth(x / 9 + 17, y / 9 + 5) * 0.35;
  const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const pack = (r, g, b) => 0xff000000 | (b << 16) | (g << 8) | r;
  const levels = [base, mix(base, deep, 0.6), mix(deep, tint, 0.28), mix(deep, tint, 0.5)].map(c => pack(...c));

  function layout() {
    w = Math.ceil(innerWidth / PX); h = Math.ceil(innerHeight / PX);
    canvas.width = w; canvas.height = h;
    image = ctx.createImageData(w, h);
    buf = new Uint32Array(image.data.buffer);
    fogBuf = new Uint32Array(w * h);
    fogKey = '';
    seed = 11;
    stars = Array.from({ length: Math.round(w * h / 90) }, () => ({
      x: rand() * 4000, y: rand() * 4000, layer: rand() < 0.6 ? 0 : rand() < 0.75 ? 1 : 2,
      phase: rand() * 6.28, speed: 0.5 + rand() * 1.5, color: starColors[Math.floor(rand() * starColors.length)],
    }));
    draw();
  }

  function dot(x, y, c, alpha) {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const i = y * w + x, old = buf[i];
    const r = old & 255, g = (old >> 8) & 255, b = (old >> 16) & 255;
    buf[i] = pack(Math.round(r + (c[0] - r) * alpha), Math.round(g + (c[1] - g) * alpha), Math.round(b + (c[2] - b) * alpha));
  }

  function draw() {
    if (!buf) return;
    const camY = scrollY / PX;
    // der Nebel zieht in ganzen Himmelspixeln: nur neu rechnen, wenn er weiterrueckt
    const ox = Math.round(t * 0.4), oy = Math.round(camY * 0.25);
    const key = `${ox},${oy}`;
    if (key !== fogKey) {
      fogKey = key;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const v = fog(x + ox, y + oy);
          const d = BAYER[(y & 3) * 4 + (x & 3)] * 0.22;
          fogBuf[y * w + x] = levels[v + d > 0.86 ? 3 : v + d > 0.74 ? 2 : v + d > 0.55 ? 1 : 0];
        }
      }
    }
    buf.set(fogBuf);
    for (const s of stars) {
      const speed = [0.35, 0.6, 1][s.layer];
      const x = Math.floor(((s.x - t * speed * 1.5) % w + w) % w);
      const y = Math.floor(((s.y - camY * speed) % h + h) % h);
      const glow = running ? 0.35 + 0.65 * Math.max(0, Math.sin(t * s.speed * 0.6 + s.phase)) : 0.7;
      dot(x, y, s.color, glow);
      if (s.layer === 2 && glow > 0.8) { dot(x - 1, y, s.color, glow * 0.5); dot(x + 1, y, s.color, glow * 0.5); dot(x, y - 1, s.color, glow * 0.5); dot(x, y + 1, s.color, glow * 0.5); }
    }
    if (comet) {
      const age = t - comet.start;
      if (age > 1.3) comet = null;
      else for (let i = 0; i < 14; i++) dot(Math.round(comet.x + (age * 90 - i) * 1.7), Math.round(comet.y + (age * 90 - i)), starColors[0], (1 - i / 14) * (1 - age / 1.3));
    }
    ctx.putImageData(image, 0, 0);
  }

  function frame(now) {
    if (!running) return;
    if (now - last > 50) {  // 20 Bilder je Sekunde reichen
      t += Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!comet && now > next) { comet = { start: t, x: Math.random() * w * 0.6, y: Math.random() * h * 0.3 }; next = now + 6000 + Math.random() * 9000; }
      draw();
    }
    requestAnimationFrame(frame);
  }

  function wake() {
    const on = !document.hidden;
    if (on === running) return;
    running = on;
    if (running) { last = performance.now(); requestAnimationFrame(frame); } else draw();
  }

  addEventListener('resize', layout);
  addEventListener('scroll', () => { if (!running) draw(); }, { passive: true });
  document.addEventListener('visibilitychange', wake);
  layout();
  wake();
})();
