import evo from '../data/evolvia.json';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pj = document.querySelector<HTMLElement>('.pj')!;

// ── Geser antarproyek ──
const rail = pj.querySelector<HTMLElement>('.rail')!, slides = [...rail.children] as HTMLElement[], tabs = [...pj.querySelectorAll('nav button')];
const settle = () => {
  const mid = rail.scrollLeft + rail.clientWidth / 2; let best = 0, near = 1e9;
  slides.forEach((s, i) => { const d = Math.abs(s.offsetLeft - rail.offsetLeft + s.offsetWidth / 2 - mid); s.style.setProperty('--d', String(Math.min(1, d / s.offsetWidth))); if (d < near) { near = d; best = i; } });
  tabs.forEach((t, i) => t.classList.toggle('on', i === best));
};
const show = (i: number) => rail.scrollTo({ left: slides[i].offsetLeft - rail.offsetLeft - (rail.clientWidth - slides[i].offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
tabs.forEach((t, i) => t.addEventListener('click', () => show(i)));
slides.forEach((s, i) => s.addEventListener('click', () => { if (!tabs[i].classList.contains('on')) show(i); }));
rail.addEventListener('scroll', settle, { passive: true }); addEventListener('resize', settle); settle();

// ── Helomet: lepas pasang perlengkapan, kotaknya ikut berubah ──
const wear = [...pj.querySelectorAll<HTMLButtonElement>('[data-wear]')], note = pj.querySelector('.note')!;
wear.forEach((b) => b.addEventListener('click', () => {
  const g = b.dataset.wear!, on = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', String(on));
  pj.querySelector(`[data-gear="${g}"]`)!.classList.toggle('off', !on);
  const box = pj.querySelector(`[data-box="${g}"]`)!; box.classList.toggle('off', !on); box.querySelector('text')!.textContent = on ? g : `no ${g}`;
  const miss = wear.filter((w) => w.getAttribute('aria-pressed') !== 'true').map((w) => w.dataset.wear);
  note.textContent = miss.length ? `Missing: ${miss.join(', ')}` : 'Everything detected. Try taking something off.';
}));

// ── RFID: tempelkan kartu, empat langkah menyala ──
const tap = pj.querySelector<HTMLElement>('.tap')!;
let timers: number[] = [];
tap.querySelector('.tag')!.addEventListener('click', () => {
  timers.forEach(clearTimeout);
  tap.classList.remove('go', 'ok'); void tap.offsetWidth; tap.classList.add('go');
  timers = [window.setTimeout(() => tap.classList.add('ok'), 650), window.setTimeout(() => tap.classList.remove('go'), 1500)];
});

// ── IndQNER: labeli kata, format BIO terbentuk sendiri ──
const labels = [...pj.querySelectorAll<HTMLButtonElement>('[data-label]')], words = [...pj.querySelectorAll<HTMLButtonElement>('.sent button')], got = pj.querySelector('.got')!;
let label = 'LOC'; const picked = ['PER', '', '', '', ''];
const tagAll = () => {
  let right = 0;
  words.forEach((w, i) => {
    const l = picked[i], tag = !l ? '' : l === 'O' ? 'O' : (picked[i - 1] === l ? 'I-' : 'B-') + l;
    w.dataset.tag = tag; w.querySelector('small')!.textContent = tag || '?'; if (tag === w.dataset.want) right++;
  });
  got.textContent = right === words.length ? 'All 5 tokens right. Now imagine 62,027 of them.' : `${right} of ${words.length} tokens right`;
};
labels.forEach((b) => b.addEventListener('click', () => { label = b.dataset.label!; labels.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); }));
words.forEach((w, i) => w.addEventListener('click', () => { picked[i] = label; tagAll(); }));
tagAll();

// ── Evolvia: PCA + K-Means yang sama dengan repo tim, dihitung di browser ──
const ev = pj.querySelector<HTMLElement>('.evo')!, dots = ev.querySelector('.dots')!, me = ev.querySelector<SVGGElement>('.me')!, res = ev.querySelector('.res')!;
const evTones = ['#cfe0a8', '#f2aebb', '#c9b0e6', '#f3d383'];
const dot = evo.pts.map(([x, y, k]) => { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('cx', String(x)); c.setAttribute('cy', String(-y)); c.setAttribute('r', '.13'); c.setAttribute('fill', evTones[k]); dots.append(c); return { c, k }; });
const [hours, tired] = [...ev.querySelectorAll('input')], ask = [...ev.querySelectorAll<HTMLButtonElement>('[data-ask]')];
const guess = () => {
  const v = [(+hours.value - evo.mean[0]) / evo.std[0], (+tired.value - evo.mean[1]) / evo.std[1], ...ask.map((b) => +(b.getAttribute('aria-pressed') === 'true'))];
  const [x, y] = evo.v.map((w) => w.reduce((a, q, i) => a + q * (v[i] - evo.m[i]), 0));
  const far = evo.groups.map((g) => Math.hypot(g.c[0] - x, g.c[1] - y)), k = far.indexOf(Math.min(...far)), g = evo.groups[k];
  me.style.transform = `translate(${Math.max(-2.95, Math.min(3.95, x))}px,${Math.max(-2.8, Math.min(2.3, -y))}px)`;
  dot.forEach((d) => d.c.classList.toggle('dim', d.k !== k));
  res.textContent = `Closest to ${g.n} of ${evo.pts.length} people, who sleep ${g.hours} hours on average. ${g.breakfast}% eat breakfast.`;
  hours.previousElementSibling!.querySelector('output')!.textContent = hours.value; tired.previousElementSibling!.querySelector('output')!.textContent = tired.value;
};
[hours, tired].forEach((i) => i.addEventListener('input', guess));
ask.forEach((b) => b.addEventListener('click', () => { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); guess(); }));
guess();
