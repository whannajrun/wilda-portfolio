const sec = document.querySelector<HTMLElement>('.aw')!;
const deck = sec.querySelector<HTMLElement>('.deck')!, cards = [...deck.children] as HTMLElement[], n = cards.length;
const count = sec.querySelector('.ctl b')!, [prev, next] = sec.querySelectorAll<HTMLButtonElement>('.ctl button');
let at = 0;
const lay = () => {
  cards.forEach((c, i) => { const k = (i - at + n) % n; c.style.setProperty('--k', String(Math.min(k, 3))); c.classList.toggle('far', k > 3); c.inert = k > 0; });
  count.textContent = String(at + 1);
};
// kartu depan terbang ke samping lalu masuk ke belakang tumpukan
const go = (dir: number, side = -1) => {
  const front = cards[at];
  if (dir > 0) { front.style.setProperty('--x', `${side * innerWidth}px`); setTimeout(() => { at = (at + 1) % n; lay(); front.style.setProperty('--x', '0px'); }, 300); }
  else { at = (at - 1 + n) % n; const c = cards[at]; c.classList.add('held'); c.style.setProperty('--x', `${-innerWidth}px`); lay(); void c.offsetWidth; c.classList.remove('held'); c.style.setProperty('--x', '0px'); }
};
let busy = 0;
const move = (d: number, side?: number) => { if (performance.now() - busy < 380) return; busy = performance.now(); go(d, side); };
next.addEventListener('click', () => move(1)); prev.addEventListener('click', () => move(-1));
sec.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); });

let x0 = 0, dx = 0, held: HTMLElement | null = null;
deck.addEventListener('pointerdown', (e) => { if (e.button || (e.target as Element).closest('a, .doc')) return; held = cards[at]; x0 = e.clientX; dx = 0; });
addEventListener('pointermove', (e) => { if (!held) return; dx = e.clientX - x0; if (Math.abs(dx) > 5) { held.classList.add('held'); held.style.setProperty('--x', `${dx}px`); } }, { passive: true });
const drop = () => { if (!held) return; const h = held; held = null; h.classList.remove('held'); if (Math.abs(dx) > 90) move(1, Math.sign(dx)); else h.style.setProperty('--x', '0px'); };
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
lay();

// ── Pemindai: ejaan OCR dibetulkan, data pribadi ditutup ──
const doc = sec.querySelector<HTMLElement>('.doc');
if (doc) {
  const beam = doc.querySelector<HTMLElement>('.beam')!, rows = [...doc.querySelectorAll<HTMLElement>('.r')], say = sec.querySelector('.say')!;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scan = (y: number) => {
    beam.style.transform = `translateY(${y}px)`; let hid = 0;
    for (const r of rows) {
      const read = r.offsetTop + r.offsetHeight * .6 < y, s = r.firstElementChild as HTMLElement;
      if (r.classList.contains('read') !== read) { r.classList.toggle('read', read); s.textContent = (read ? s.dataset.real : s.dataset.ocr)!; } if (read && r.dataset.hide === '1') hid++;
    }
    const now = hid ? `${hid} private ${hid > 1 ? 'fields' : 'field'} found and hidden` : 'Move over the page to scan it';
    if (say.textContent !== now) say.textContent = now;
  };
  let hands = 0, raf = 0;
  doc.addEventListener('pointermove', (e) => { hands = performance.now(); scan(e.clientY - doc.getBoundingClientRect().top); });
  doc.addEventListener('pointerdown', (e) => { hands = performance.now(); scan(e.clientY - doc.getBoundingClientRect().top); });
  // tanpa disentuh, sinarnya turun naik sendiri
  const idle = (t: number) => { raf = requestAnimationFrame(idle); if (t - hands > 2600) scan((.5 - .5 * Math.cos(t / 1900)) * (doc.offsetHeight + 30)); };
  if (calm) scan(doc.offsetHeight || 420);
  else new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(idle); }).observe(doc);
}
