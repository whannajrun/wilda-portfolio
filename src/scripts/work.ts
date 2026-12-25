const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── PII: Levenshtein, tabel jarak edit dihitung ulang tiap ketikan ──
const fields = ['Nama', 'NIK', 'Alamat', 'Telepon', 'Email'];
const table = (a: string, b: string) => {
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d;
};
const input = document.querySelector<HTMLInputElement>('#ocr')!;
const grid = document.querySelector<HTMLElement>('.grid')!;
const out = document.querySelector<HTMLElement>('.out')!;
const cell = (t: string | number, c = '', v = 0) => {
  const s = document.createElement('span');
  s.textContent = String(t); s.className = c; s.style.setProperty('--v', String(v));
  return s;
};
function run() {
  const a = input.value.trim().toLowerCase();
  if (!a) { grid.replaceChildren(); out.textContent = 'Type a word to compare it with the known fields.'; return; }
  const { f, d } = fields
    .map((f) => ({ f, d: table(a, f.toLowerCase()) }))
    .sort((x, y) => x.d[a.length][x.f.length] - y.d[a.length][y.f.length])[0];
  const dist = d[a.length][f.length];
  // telusuri balik jalur termurah; hanya langkah yang biayanya cocok
  const on = new Set<string>();
  let i = a.length, j = f.length;
  on.add(`${i},${j}`);
  while (i || j) {
    const same = i && j && a[i - 1] === f[j - 1].toLowerCase() ? 0 : 1;
    if (i && j && d[i][j] === d[i - 1][j - 1] + same) { i--; j--; }
    else if (i && d[i][j] === d[i - 1][j] + 1) i--;
    else j--;
    on.add(`${i},${j}`);
  }
  grid.style.gridTemplateColumns = `repeat(${f.length + 2}, auto)`;
  const cells = [cell('', 'h'), cell('', 'h'), ...[...f].map((c) => cell(c, 'h'))];
  d.forEach((r, y) => {
    cells.push(cell(y ? a[y - 1] : '', 'h'));
    r.forEach((v, x) => cells.push(cell(v, on.has(`${y},${x}`) ? 'on' : '', v)));
  });
  grid.replaceChildren(...cells);
  out.textContent = dist <= Math.max(1, Math.floor(f.length / 3))
    ? `Distance ${dist} from “${f}”. Close enough, so the value beside it gets redacted.`
    : `Closest field is “${f}”, ${dist} edits away. Too far, so it is left alone.`;
}
input.addEventListener('input', run);
run();
document.querySelectorAll('.try button').forEach((b) =>
  b.addEventListener('click', () => { input.value = b.textContent!; run(); }));

// ── Helomet: kotak mengikuti objek yang diseret ──
const scene = document.querySelector<HTMLElement>('.scene')!;
const objs = [...scene.querySelectorAll<HTMLElement>('.obj')].map((el) => {
  const box = document.createElement('div');
  box.className = 'box'; box.innerHTML = `<b>${el.dataset.l}</b>`; scene.append(box);
  const o = { el, box, x: 0, y: 0, bx: 0, by: 0, px: 0, py: 0, held: false };
  el.addEventListener('pointerdown', (e) => { o.held = true; o.px = e.clientX; o.py = e.clientY; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', (e) => { if (!o.held) return; o.x += e.clientX - o.px; o.y += e.clientY - o.py; o.px = e.clientX; o.py = e.clientY; });
  for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, () => { o.held = false; });
  return o;
});
const track = (t: number) => objs.forEach((o, i) => {
  const fly = i === 2 && !o.held && !calm;
  const x = o.x + (fly ? Math.sin(t / 900) * 34 : 0), y = o.y + (fly ? Math.cos(t / 640) * 20 : 0);
  o.bx += (x - o.bx) * .3; o.by += (y - o.by) * .3;
  o.el.style.transform = `translate(${x}px,${y}px)`;
  o.box.style.width = `${o.el.offsetWidth}px`; o.box.style.height = `${o.el.offsetHeight}px`;
  o.box.style.transform = `translate(${o.el.offsetLeft + o.bx}px,${o.el.offsetTop + o.by}px)`;
});

// ── RFID: tempelkan kartu, empat langkah menyala ──
const tap = document.querySelector<HTMLElement>('.tap')!;
let timers: number[] = [];
tap.querySelector('.tag')!.addEventListener('click', () => {
  timers.forEach(clearTimeout);
  tap.classList.remove('go', 'ok'); void tap.offsetWidth; tap.classList.add('go');
  timers = [window.setTimeout(() => tap.classList.add('ok'), 650), window.setTimeout(() => tap.classList.remove('go'), 1500)];
});

// ── IndQNER: 3.117 titik = 3.117 kalimat, 20 kelopak = 20 kategori ──
const cv = document.querySelector<HTMLCanvasElement>('.ner canvas')!;
const c = cv.getContext('2d')!;
const tones = ['#d98a9b', '#a3b26d', '#b295d4', '#dcb95c'];
const dots = Array.from({ length: 3117 }, (_, i) => {
  const petal = i % 20, k = Math.floor(i / 20), long = petal % 2 ? 1 : .74;
  const u = Math.sqrt((k + .5) / 156), v = ((k * .618034) % 1) * 2 - 1;
  const r = (.15 + .82 * u) * long, half = Math.sin(Math.PI * u ** 1.15) * .142 * long + .004;
  const a = (petal / 20) * Math.PI * 2;
  return { x: Math.cos(a) * r - Math.sin(a) * v * half, y: Math.sin(a) * r + Math.cos(a) * v * half, ox: 0, oy: 0, s: .7 + u * .9, t: petal % 4 };
});
let S = 0, px = 9, py = 9, grow = calm ? 1 : 0;
const fit = () => {
  S = cv.clientWidth; const q = Math.min(devicePixelRatio, 1.5);
  cv.width = cv.height = S * q; c.setTransform(q, 0, 0, q, 0, 0);
};
const bloom = (t: number) => {
  grow += (1 - grow) * .03; c.clearRect(0, 0, S, S);
  const R = S * .49, spin = calm ? 0 : t / 26000, co = Math.cos(spin), si = Math.sin(spin), z = Math.max(1, S / 520);
  for (let n = 0; n < 4; n++) {
    c.fillStyle = tones[n]; c.beginPath();
    for (const d of dots) {
      if (d.t !== n) continue;
      const x = (d.x * co - d.y * si) * grow, y = (d.x * si + d.y * co) * grow;
      const dx = x - px, dy = y - py, q = dx * dx + dy * dy, f = q < .06 ? ((.06 - q) * 2.2) / (Math.sqrt(q) + .05) : 0;
      d.ox += (dx * f - d.ox) * .14; d.oy += (dy * f - d.oy) * .14;
      const X = S / 2 + (x + d.ox) * R, Y = S / 2 + (y + d.oy) * R, r = d.s * z;
      c.moveTo(X + r, Y); c.arc(X, Y, r, 0, 6.3);
    }
    c.fill();
  }
};
cv.addEventListener('pointermove', (e) => {
  const b = cv.getBoundingClientRect();
  px = (((e.clientX - b.left) / S) * 2 - 1) / .98; py = (((e.clientY - b.top) / S) * 2 - 1) / .98;
});
cv.addEventListener('pointerleave', () => { px = py = 9; });
addEventListener('resize', () => { fit(); if (calm) bloom(0); });
fit();

// animasi hanya berjalan saat bagiannya terlihat
const live = (el: Element, fn: (t: number) => void) => {
  let raf = 0;
  const loop = (t: number) => { fn(t); raf = requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); }).observe(el);
};
live(scene, track);
if (calm) bloom(0); else live(cv, bloom);
