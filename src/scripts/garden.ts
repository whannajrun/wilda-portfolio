// Taman di footer: bunga menunduk ke kursor, klik atau mengetik surat menanam bunga baru.
const foot = document.querySelector<HTMLElement>('footer')!, cv = foot.querySelector('canvas')!, view = cv.getContext('2d')!;
let c = view;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hues = [['#f7c3cd', '#e58fa4'], ['#e2d2f4', '#b698db'], ['#fdf1cd', '#efc76b'], ['#fbd9cb', '#eda48c'], ['#fffdfb', '#f2cfd8'], ['#d6e8f3', '#98bfd8']];
type F = { x: number; h: number; s: number; k: number; hue: string[]; g: number; b: number; z: number; ph: number };
let W = 0, H = 0, mx = -999, my = 0, fs: F[] = [], raf = 0;
const plant = (x: number, g = 0) => {
  const z = Math.random();
  fs.push({ x, h: (.3 + Math.random() * .4) * (.75 + z * .35), s: (13 + Math.random() * 12) * (.75 + z * .5), k: Math.floor(Math.random() * 4), hue: hues[Math.floor(Math.random() * hues.length)], g, b: 0, z, ph: Math.random() * 7 });
  fs.sort((a, b) => a.z - b.z); if (fs.length > 110) fs.splice(Math.floor(Math.random() * 30), 1);
};
const size = () => { W = cv.clientWidth; H = cv.clientHeight; const q = Math.min(devicePixelRatio, 1.25); cv.width = W * q; cv.height = H * q; c.setTransform(q, 0, 0, q, 0, 0); if (calm) draw(0); };
const petal = (n: number, w: number, l: number, hue: string[]) => {
  const g = c.createRadialGradient(0, 0, l * .2, 0, 0, l * 1.6); g.addColorStop(0, hue[1]); g.addColorStop(1, hue[0]); c.fillStyle = g; c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1;
  for (let i = 0; i < n; i++) { c.rotate(Math.PI * 2 / n); c.beginPath(); c.ellipse(0, -l * .85, w, l * .8, 0, 0, 7); c.fill(); c.stroke(); }
};
const head = (f: F, s: number) => {
  if (f.k === 0) { petal(5, s * .5, s, f.hue); }
  else if (f.k === 1) { petal(13, s * .2, s * 1.1, f.hue); }
  else if (f.k === 2) { // tulip
    for (const [r, i] of [[-.42, 0], [.42, 0], [0, 1]]) { c.save(); c.rotate(r); const g = c.createLinearGradient(0, 0, 0, -s * 2); g.addColorStop(0, f.hue[1]); g.addColorStop(1, f.hue[0]); c.fillStyle = g; c.beginPath(); c.moveTo(0, s * .3); c.bezierCurveTo(-s * (.9 - i * .2), 0, -s * .6, -s * 1.3, 0, -s * 2); c.bezierCurveTo(s * .6, -s * 1.3, s * (.9 - i * .2), 0, 0, s * .3); c.fill(); c.restore(); } return;
  } else { // lavender
    for (let i = 0; i < 8; i++) { c.fillStyle = f.hue[i % 2]; for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * s * .24, -i * s * .36 + s, s * .3 * (1 - i * .07), s * .2, d * -.6, 0, 7); c.fill(); } } return;
  }
  c.fillStyle = '#f5d880'; c.beginPath(); c.arc(0, 0, s * .32, 0, 7); c.fill();
};
// tiap jenis bunga digambar sekali saja, lalu dipakai ulang tiap frame
const kept = new Map<string, HTMLCanvasElement>();
const bloom = (f: F) => {
  const key = f.k + f.hue[0]; let s = kept.get(key);
  if (!s) { s = document.createElement('canvas'); s.width = s.height = 160; c = s.getContext('2d')!; c.translate(80, 80); head(f, 30); c = view; kept.set(key, s); }
  return s;
};
function draw(t: number) {
  c.clearRect(0, 0, W, H);
  const hill = (y: number, a: number, q: number, f: string) => { c.fillStyle = f; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 20; x += 20) c.lineTo(x, y + Math.sin(x / q) * a); c.lineTo(W, H); c.fill(); };
  hill(H * .72, 12, 210, 'rgba(214,226,182,.7)');
  for (const f of fs) {
    f.g += (1 - f.g) * .035; const base = H * (.8 + f.z * .12), h = f.h * H * f.g * 1.05;
    const d = mx - f.x, want = Math.abs(d) < 200 ? (d / 200) * (1 - Math.abs(d) / 200) * 95 * (my > 0 ? 1 : 0) : 0;
    f.b += (want - f.b) * .07; const sway = Math.sin(t / 1300 + f.ph) * 6 + f.b, tx = f.x + sway, ty = base - h;
    c.strokeStyle = f.z > .5 ? '#93a56a' : '#aebd88'; c.lineWidth = 1.6 + f.z * 1.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(f.x, base + 14); c.quadraticCurveTo(f.x, base - h * .55, tx, ty); c.stroke();
    c.fillStyle = f.z > .5 ? '#a9ba7f' : '#c3cf9f';
    for (const e of [-1, 1]) { c.save(); c.translate(f.x + sway * .12, base - h * (.24 + e * .06)); c.rotate(e * .9); c.beginPath(); c.ellipse(0, -h * .1, 5 + f.z * 3, h * .12, 0, 0, 7); c.fill(); c.restore(); }
    c.save(); c.translate(tx, ty); c.rotate(sway / 75); { const r = f.s * f.g * 80 / 30; c.drawImage(bloom(f), -r, -r, r * 2, r * 2); } c.restore();
  }
  hill(H * .9, 8, 150, '#dfe8c6');
}
const loop = (t: number) => { raf = requestAnimationFrame(loop); draw(t); };
if (calm) { size(); }
for (let n = Math.round(Math.min(46, innerWidth / 24)), i = 0; i < n; i++) plant((i + .2 + Math.random() * .6) / n * foot.clientWidth, calm ? 1 : 0);
size(); let w0 = W; addEventListener('resize', () => { size(); if (W !== w0) { fs.forEach((f) => (f.x *= W / w0)); w0 = W; } });
foot.addEventListener('pointermove', (e) => { const b = cv.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; }, { passive: true });
foot.addEventListener('pointerleave', () => { mx = -999; });
cv.addEventListener('click', (e) => { plant(e.clientX - cv.getBoundingClientRect().left, calm ? 1 : 0); if (calm) draw(0); });
if (!calm) new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); }).observe(cv);

const form = foot.querySelector<HTMLFormElement>('.note')!, text = form.querySelector('textarea')!; let typed = 0;
text.addEventListener('input', () => { if (++typed % 4 === 0) { plant(Math.random() * W, calm ? 1 : 0); if (calm) draw(0); } });
form.addEventListener('submit', (e) => { e.preventDefault(); location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent('A letter from your portfolio')}&body=${encodeURIComponent(`Dear Wilda,\n\n${text.value}`)}`; });
const b = foot.querySelector<HTMLButtonElement>('[data-mail]')!;
b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(b.dataset.mail!); b.textContent = 'Copied'; } catch { b.textContent = 'Select it above'; } setTimeout(() => (b.textContent = 'Copy email'), 1800); });
