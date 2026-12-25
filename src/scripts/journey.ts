const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sec = document.querySelector<HTMLElement>('.exp')!;
const trip = sec.querySelector<HTMLElement>('.trip')!, track = sec.querySelector<HTMLElement>('.track')!;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (v: number) => { v = clamp(v); return v * v * (3 - 2 * v); };

// ───────── Dunia di dalam gelembung ─────────
// Semua digambar dalam kotak 600 × 600.
type Scene = { draw: (c: CanvasRenderingContext2D, t: number, k: number) => void; touch: (x: number, y: number) => void };
const kept = new Map<string, HTMLCanvasElement>();
const pearl = (c: CanvasRenderingContext2D, x: number, y: number, r: number, tone: string) => {
  let s = kept.get(tone);
  if (!s) {
    s = document.createElement('canvas'); s.width = s.height = 96; const o = s.getContext('2d')!, g = o.createRadialGradient(31, 29, 5, 48, 48, 48);
    g.addColorStop(0, '#fff'); g.addColorStop(.55, tone); g.addColorStop(1, '#c9929f'); o.fillStyle = g; o.beginPath(); o.arc(48, 48, 47, 0, 7); o.fill(); kept.set(tone, s);
  }
  c.drawImage(s, x - r, y - r, r * 2, r * 2);
};
const word = (c: CanvasRenderingContext2D, s: string, x: number, y: number, size = 19) => {
  if ('mini' in c.canvas.dataset) return; // terlalu kecil untuk dibaca
  c.font = `600 ${size}px 'Familjen Grotesk Variable', sans-serif`; c.textAlign = 'center'; c.fillStyle = '#74394a'; c.fillText(s, x, y);
};

// Pelindo Solusi Digital: pesan dari terminal → IBM ACE → REST API / Oracle
function routes(): Scene {
  const from = [[150, 170], [112, 300], [150, 430]], hub = [300, 300], to = [[458, 205], [458, 395]];
  const msgs: { a: number[]; b: number[]; p: number; v: number; n: number }[] = [];
  const pulse = { v: 0 }, seal = new Image(); seal.src = '/img/seal-rose.webp';
  const send = (a: number[]) => msgs.push({ a, b: to[Math.random() < .5 ? 0 : 1], p: 0, v: .007 + Math.random() * .004, n: Math.random() });
  const at = (m: { a: number[]; b: number[]; p: number }) => {
    const leg = m.p < 1 ? [m.a, hub, m.p] as const : [hub, m.b, m.p - 1] as const, q = ease(leg[2]);
    const x = leg[0][0] + (leg[1][0] - leg[0][0]) * q, y = leg[0][1] + (leg[1][1] - leg[0][1]) * q;
    return [x, y - Math.sin(q * Math.PI) * 26];
  };
  let wait = 0;
  return {
    draw(c, t, k) {
      if ((wait -= k) < 0) { wait = 34; if (msgs.length < 40) send(from[Math.floor(Math.random() * 3)]); }
      c.lineWidth = 2; c.strokeStyle = 'rgba(200,150,165,.8)';
      for (const [a, b] of [...from.map((f) => [f, hub]), ...to.map((f) => [hub, f])]) {
        c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 52, b[0], b[1]); c.stroke();
      }
      from.forEach((f, i) => { pearl(c, f[0], f[1] + Math.sin(t / 900 + i) * 3, 19, '#cfe2ec'); });
      word(c, 'Terminals', 150, 484);
      // segel lilin di tengah: semua pesan lewat sini
      pulse.v *= .94;
      const z = 52 + pulse.v * 9; c.save(); c.translate(hub[0], hub[1]); c.rotate(Math.sin(t / 2600) * .08);
      c.shadowColor = 'rgba(116,57,74,.35)'; c.shadowBlur = 16; c.shadowOffsetY = 6; if (seal.complete) c.drawImage(seal, -z, -z, z * 2, z * 2); c.restore();
      word(c, 'IBM ACE', hub[0], 388);
      to.forEach((f) => pearl(c, f[0], f[1], 24, '#f3c9cf')); word(c, 'REST API', 458, 262); word(c, 'Oracle DB', 458, 452);
      for (let i = msgs.length; i--;) {
        const m = msgs[i], was = m.p; m.p += m.v * k * 1.6;
        if (was < 1 && m.p >= 1) pulse.v = 1;
        if (m.p >= 2) { msgs.splice(i, 1); continue; }
        const [x, y] = at(m); c.shadowColor = '#fff'; c.shadowBlur = 14; pearl(c, x, y, 7 + m.n * 4, m.n < .5 ? '#fff4ea' : '#e6d6f4'); c.shadowBlur = 0;
      }
    },
    touch(x, y) { for (let i = 0; i < 4; i++) setTimeout(() => send([x, y]), i * 130); },
  };
}

// Pelabuhan Indonesia: kontainer jatuh ke tumpukan yang rapi
function containers(): Scene {
  const tones = ['#f0b9c2', '#cbd8a4', '#d8c6ec', '#f6e2a8', '#bfd9e6'], w = 62, h = 30, base = 424;
  let boxes: { col: number; y: number; row: number; vy: number; t: number; x: number }[] = [], stack = [0, 0, 0, 0, 0], wait = 0, lift = 0;
  const goal = [3, 5, 4, 6, 3], X = (i: number) => 300 + (i - 2) * (w + 8);
  const drop = (col: number, x = X(col)) => { boxes.push({ col, x, y: 60, row: stack[col]++, vy: 0, t: col }); };
  return {
    draw(c, t, k) {
      // matahari pucat
      const g = c.createRadialGradient(410, 160, 8, 410, 160, 96); g.addColorStop(0, '#fffdf4'); g.addColorStop(.4, 'rgba(255,244,214,.9)'); g.addColorStop(1, 'rgba(255,244,214,0)');
      c.fillStyle = g; c.fillRect(300, 50, 220, 220);
      const open = goal.map((n, i) => (stack[i] < n ? i : -1)).filter((i) => i >= 0);
      if (!lift && (wait -= k) < 0) { wait = 26; if (open.length) drop(open[Math.floor(Math.random() * open.length)]); else { lift = .001; wait = 130; } }
      if (lift) { if (wait > 0) wait -= k; else lift += .012 * k; if (lift > 1.2) { boxes = []; stack = [0, 0, 0, 0, 0]; lift = 0; wait = 20; } }
      // laut
      const sea = (y: number, a: number, s: number, f: string) => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 600); for (let x = 0; x <= 600; x += 12) c.lineTo(x, y + Math.sin(x / 62 + t / s) * a); c.lineTo(600, 600); c.fill(); };
      sea(432, 7, 1100, 'rgba(178,208,222,.75)');
      c.fillStyle = '#fffaf3'; c.beginPath(); c.moveTo(82, base + 4); c.lineTo(520, base + 4); c.quadraticCurveTo(496, base + 52, 446, base + 54); c.lineTo(150, base + 54); c.quadraticCurveTo(100, base + 48, 82, base + 4); c.fill();
      for (const b of boxes) {
        const rest = base - (b.row + 1) * (h + 3);
        if (lift > .01) b.y -= (1.4 + b.col * .35) * k * lift * 3; else { b.vy += .32 * k; b.y += b.vy * k; if (b.y > rest) { b.y = rest; b.vy = b.vy > 2 ? -b.vy * .24 : 0; } }
        b.x += (X(b.col) - b.x) * .12 * k;
        c.globalAlpha = clamp(1.15 - lift); c.fillStyle = tones[b.t]; c.beginPath(); c.roundRect(b.x - w / 2, b.y, w, h, 5); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 2; c.beginPath(); for (let i = 1; i < 6; i++) { const x = b.x - w / 2 + i * w / 6; c.moveTo(x, b.y + 6); c.lineTo(x, b.y + h - 6); } c.stroke(); c.globalAlpha = 1;
      }
      sea(470, 9, 760, 'rgba(202,222,232,.92)'); sea(500, 8, 940, 'rgba(226,216,240,.85)');
    },
    touch(x) { if (lift) return; const col = clamp(Math.round((x - 300) / (w + 8)) + 2, 0, 4); if (stack[col] < 8) drop(col, x); },
  };
}

// XLSMART: 10.000 titik = 10.000 aset, berkumpul menjadi cincin 80%
function assets(mini = false): Scene {
  const N = mini ? 2500 : 10000, tones = ['#d98a9b', '#b79ad6', '#a9b878', '#e3c069'];
  const pts = Array.from({ length: N }, (_, i) => {
    const a = (i / N) * Math.PI * 2 - Math.PI / 2, r = 142 + Math.sqrt(Math.random()) * 58, s = Math.random() * 7, q = Math.sqrt(Math.random()) * 255;
    return { hx: 300 + Math.cos(a) * r, hy: 300 + Math.sin(a) * r, cx: 300 + Math.cos(s) * q, cy: 300 + Math.sin(s) * q, x: 300, y: 300, vx: 0, vy: 0, in: i / N < .8, z: 1.3 + Math.random() * 1.3 };
  });
  let form = 0, img: ImageData | null = null, px = new Uint32Array(0);
  const ink = tones.map((h) => (0xff000000 | (parseInt(h.slice(5, 7), 16) << 16) | (parseInt(h.slice(3, 5), 16) << 8) | parseInt(h.slice(1, 3), 16)) >>> 0);
  return {
    draw(c, t, k) {
      form = Math.min(1, form + .008 * k);
      const f = ease(form), num = Math.round(80 * f);
      for (const p of pts) {
        const w = 1 - f, gx = p.cx * w + p.hx * f + Math.sin(t / 700 + p.cy) * 2.4, gy = p.cy * w + p.hy * f + Math.cos(t / 800 + p.cx) * 2.4;
        p.vx = (p.vx + (gx - p.x) * .012 * k) * .88; p.vy = (p.vy + (gy - p.y) * .012 * k) * .88; p.x += p.vx * k; p.y += p.vy * k;
      }
      // tulis titik langsung ke piksel: jauh lebih ringan daripada 10.000 fillRect
      const S = c.canvas.width, z = S / 600;
      if (!img || img.width !== S) { img = c.createImageData(S, S); px = new Uint32Array(img.data.buffer); }
      px.fill(0);
      for (let i = 0; i < N; i++) {
        const p = pts[i], w = Math.max(1, Math.round(p.z * z)), X = Math.round(p.x * z), Y = Math.round(p.y * z), col = p.in ? ink[i % 4] : 0xf2ffffff;
        if (X < 0 || Y < 0 || X + w >= S || Y + w >= S) continue;
        for (let v = 0; v < w; v++) for (let u = 0; u < w; u++) px[(Y + v) * S + X + u] = col;
      }
      c.putImageData(img, 0, 0);
      c.globalAlpha = f; c.textAlign = 'center'; c.fillStyle = '#74394a'; c.font = "400 92px 'Mazius Display', serif"; c.fillText(num + '%', 300, 310); word(c, 'precision and recall', 300, 358, 18); c.globalAlpha = 1;
    },
    touch(x, y) { form = .15; for (const p of pts) { const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) + 14, f = 900 / d; p.vx += dx / d * f; p.vy += dy / d * f; } },
  };
}

// Asisten dosen AI: regresi logistik sungguhan yang belajar ulang tiap ada data baru
function lecture(): Scene {
  const pts: { x: number; y: number; k: number; s: number }[] = [];
  const add = (x: number, y: number, k: number) => { pts.push({ x, y, k, s: 0 }); if (pts.length > 90) pts.shift(); };
  const near = (cx: number, cy: number, k: number, s = 95) => { const a = Math.random() * 7, r = Math.sqrt(Math.random()) * s; add(cx + Math.cos(a) * r, cy + Math.sin(a) * r, k); };
  for (let i = 0; i < 17; i++) { near(210, 250, 0); near(395, 345, 1); }
  let w = [-1.2, 1.5, 0], turn = 0;
  const score = (x: number, y: number) => w[0] * (x - 300) / 100 + w[1] * (y - 300) / 100 + w[2];
  return {
    draw(c, t, k) {
      for (let n = 0; n < 4; n++) {
        const g = [0, 0, 0];
        for (const p of pts) { const e = 1 / (1 + Math.exp(-score(p.x, p.y))) - p.k; g[0] += e * (p.x - 300) / 100; g[1] += e * (p.y - 300) / 100; g[2] += e; }
        w = w.map((v, i) => v - .07 * k * (g[i] / pts.length + .012 * (i < 2 ? v : 0)));
      }
      const len = Math.hypot(w[0], w[1]) || 1, ang = Math.atan2(w[1], w[0]), off = -w[2] * 100 / len;
      c.save(); c.translate(300, 300); c.rotate(ang);
      let g = c.createLinearGradient(off - 260, 0, off + 260, 0);
      g.addColorStop(0, 'rgba(240,176,190,.6)'); g.addColorStop(.5, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(190,164,222,.62)');
      c.fillStyle = g; c.fillRect(-500, -500, 1000, 1000);
      c.strokeStyle = '#74394a'; c.lineWidth = 2.5; c.setLineDash([2, 9]); c.lineCap = 'round'; c.beginPath(); c.moveTo(off, -420); c.lineTo(off, 420); c.stroke(); c.restore();
      let good = 0;
      for (const p of pts) { p.s += (1 - p.s) * .12 * k; const ok = score(p.x, p.y) > 0 === (p.k === 1); if (ok) good++; pearl(c, p.x, p.y + Math.sin(t / 800 + p.x) * 2, 11 * p.s, p.k ? '#cbb2e6' : '#f2aebb'); if (!ok) { c.strokeStyle = '#74394a'; c.lineWidth = 2; c.beginPath(); c.arc(p.x, p.y + Math.sin(t / 800 + p.x) * 2, 16, 0, 7); c.stroke(); } }
      if (!('mini' in c.canvas.dataset)) { c.fillStyle = 'rgba(255,252,249,.88)'; c.beginPath(); c.roundRect(190, 478, 220, 40, 20); c.fill(); } word(c, `${good} of ${pts.length} sorted correctly`, 300, 504, 18);
    },
    touch(x, y) { const k = turn++ % 2; for (let i = 0; i < 5; i++) near(x, y, k, 34); },
  };
}

// Bawaan untuk pengalaman tanpa scene khusus: nama tools melayang sebagai mutiara
function tools(names: string[]): Scene {
  const tones = ['#f3c3cb', '#d9c8ee', '#d3dfb0', '#f6e4ae', '#c8dfea'], list = names.slice(0, 7);
  const balls = list.map((s, i) => { const a = i / list.length * Math.PI * 2, r = 54 + Math.min(26, s.length * 2.6); return { s, r, x: 300 + Math.cos(a) * 130, y: 300 + Math.sin(a) * 130, vx: Math.sin(a) * .8, vy: -Math.cos(a) * .8, c: tones[i % 5] }; });
  return {
    draw(c, _t, k) {
      for (const b of balls) {
        b.vx += (300 - b.x) * .00016 * k; b.vy += (300 - b.y) * .00016 * k;
        for (const o of balls) { const dx = b.x - o.x, dy = b.y - o.y, d = Math.hypot(dx, dy) || 1, gap = b.r + o.r + 6 - d; if (o !== b && gap > 0) { b.vx += dx / d * gap * .012 * k; b.vy += dy / d * gap * .012 * k; } }
        const d = Math.hypot(b.x - 300, b.y - 300), out = d + b.r - 262; if (out > 0) { b.vx -= (b.x - 300) / d * out * .02 * k; b.vy -= (b.y - 300) / d * out * .02 * k; }
        const v = Math.hypot(b.vx, b.vy), q = v > 1 ? .97 : 1; b.vx *= q; b.vy *= q; b.x += b.vx * k; b.y += b.vy * k;
        pearl(c, b.x, b.y, b.r, b.c); word(c, b.s, b.x, b.y + 6, 18);
      }
    },
    touch(x, y) { for (const b of balls) { const dx = b.x - x, dy = b.y - y, d = Math.hypot(dx, dy) + 30; b.vx += dx / d * 700 / d; b.vy += dy / d * 700 / d; } },
  };
}

const make: Record<string, (mini?: boolean) => Scene> = { routes, containers, assets, lecture };
sec.querySelectorAll<HTMLCanvasElement>('canvas').forEach((cv) => {
  const c = cv.getContext('2d')!, mini = 'mini' in cv.dataset, scene = make[cv.dataset.scene ?? '']?.(mini) ?? tools((cv.dataset.tools ?? '').split('|'));
  let raf = 0, last = 0, seen = false;
  const fit = () => { const q = Math.round(cv.clientWidth * Math.min(devicePixelRatio, 1.5)); if (q && q !== cv.width) { cv.width = cv.height = q; seen = false; } };
  const paint = (t: number, k: number) => { const z = cv.width / 600; c.setTransform(z, 0, 0, z, 0, 0); c.clearRect(0, 0, 600, 600); scene.draw(c, t, k); };
  const loop = (t: number) => { raf = requestAnimationFrame(loop); const k = Math.min(2.5, (t - last) / 16.7); if (k < .8) return; last = t; paint(t, k); };
  addEventListener('resize', () => { fit(); if ((calm || mini) && cv.clientWidth) settle(); });
  // click, bukan pointerdown: menggulir di atas gelembung tidak ikut memicunya
  if (!mini) cv.addEventListener('click', (e) => { const b = cv.getBoundingClientRect(); scene.touch((e.clientX - b.left) / b.width * 600, (e.clientY - b.top) / b.height * 600); });
  const settle = () => { if (seen) return; seen = true; for (let i = 0; i < (mini ? 240 : 420); i++) paint(i * 16, 1); };
  const play = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop); };
  // gelembung kecil diam di keadaan jadi, dan hidup saat disentuh kursor
  if (mini && !calm) { const b = cv.closest('button')!; b.addEventListener('pointerenter', play); b.addEventListener('pointerleave', () => cancelAnimationFrame(raf)); }
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf);
    if (!e.isIntersecting) return;
    fit(); if (calm || mini) settle(); else play();
  }).observe(cv);
});

// ───────── Untaian mutiara yang turun bersama guliran ─────────
const stem = sec.querySelector<SVGPathElement>('.stem')!, beads = sec.querySelector<SVGGElement>('.beads')!, guide = sec.querySelector<HTMLElement>('.guide')!;
const blooms = [...sec.querySelectorAll<HTMLElement>('.fl')];
const stops = [...track.querySelectorAll<HTMLElement>('.stop')], row = track.querySelector<HTMLElement>('.more ul'), cards = stops.map((s) => s.querySelector<HTMLElement>('.card')!), orbs = stops.map((s) => s.querySelector<HTMLElement>('.orb')!);
const small = matchMedia('(max-width: 860px)'), GAP = 17, STEP = 6;
let L = 0, lo = 0, raf = 0, on = false, shown = 0, wing = 46;
let ys: number[] = [], strung: SVGCircleElement[] = [], spots: number[] = [], boxes: { top: number; h: number }[] = [], into: number[] = [];

function layout() {
  const W = track.clientWidth, H = track.offsetHeight;
  boxes = stops.map((s) => ({ top: s.offsetTop, h: s.offsetHeight })); into = stops.map(() => -1); wing = guide.offsetWidth / 2;
  // layar lebar: lewat celah gelembung dan kartu, lalu menyapu di bawah gelembung. HP: memeluk sisi gelembung.
  const pts: number[][] = [[W * (small.matches ? .5 : .1), 0]];
  boxes.forEach(({ top, h }, i) => {
    const odd = i % 2, last = !row && i === boxes.length - 1;
    if (small.matches) pts.push([W * (odd ? .95 : .05), top + 44 + orbs[i].offsetHeight / 2], [W * .5, top + h * .7]);
    else { const c = cards[i], x = odd ? (c.offsetLeft + c.offsetWidth + W * .035) : c.offsetLeft - W * .035; pts.push([x, top + h * .24], [x, top + h * .87]); }
    pts.push([W * (last ? .5 : odd ? .8 : .2), top + h + (last ? -10 : small.matches ? 0 : 26)]);
  });
  // menyeberang di belakang gelembung kecil, seperti liontin di kalung
  if (row) {
    const more = row.parentElement!, y = more.offsetTop + row.offsetTop + row.querySelector<HTMLElement>('.orb')!.offsetHeight / 2, odd = boxes.length % 2, side = (v: number) => W * (odd ? 1 - v : v);
    pts.push([side(.93), y - 90], [side(.84), y - 6], [W * .5, y + 22], [side(.1), y + 4]);
  }
  let d = `M${pts[0]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)];
    d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`;
  }
  stem.setAttribute('d', d); L = stem.getTotalLength(); stem.style.strokeDasharray = `${L}`;
  // tinggi tiap titik di untaian, dibuat selalu naik supaya bisa dicari dari posisi gulir
  ys = []; for (let i = 0, m = 0; i * STEP <= L; i++) ys.push(m = Math.max(m, stem.getPointAtLength(i * STEP).y));
  strung = Array.from({ length: Math.floor(L / GAP) }, (_, i) => {
    const q = stem.getPointAtLength(i * GAP), el = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    el.setAttribute('cx', q.x.toFixed(1)); el.setAttribute('cy', q.y.toFixed(1)); el.setAttribute('r', String((small.matches ? 5.2 : 6.4) + (i % 9 ? 0 : 2.2))); el.setAttribute('fill', 'url(#bead)'); el.style.display = 'none'; return el;
  });
  beads.replaceChildren(...strung); shown = 0;
  // bunga: satu di tiap sambungan antar pekerjaan, yang terakhir di ujung kalung
  spots = blooms.map((b, i) => {
    const tail = i >= boxes.length, at = tail ? L - 10 : reach(boxes[i].top + boxes[i].h + (small.matches ? 0 : 24)), q = stem.getPointAtLength(at);
    b.style.left = `${clamp(q.x - b.offsetWidth * (tail ? .5 : .4), 4, W - b.offsetWidth - 4)}px`; b.style.top = `${Math.min(q.y - b.offsetHeight * (tail ? .5 : small.matches ? .6 : .3), H - b.offsetHeight)}px`; return at;
  });
  draw(performance.now(), true);
}
// panjang untaian yang sudah mencapai ketinggian y
function reach(y: number) { let a = 0, b = ys.length - 1; while (a < b) { const m = (a + b) >> 1; if (ys[m] < y) a = m + 1; else b = m; } return Math.min(L, a * STEP); }

function draw(t: number, jump = false) {
  if (!L) return;
  const vh = innerHeight, top = track.getBoundingClientRect().top, goal = calm ? L : reach(vh * .64 - top);
  lo = jump ? goal : lo + (goal - lo) * .13;
  stem.style.strokeDashoffset = `${L - lo}`;
  const n = Math.min(strung.length, Math.floor(lo / GAP));
  while (shown < n) strung[shown++].style.display = ''; while (shown > n) strung[--shown].style.display = 'none';
  blooms.forEach((b, i) => { const s = ease((lo - spots[i] + 40) / 260); b.style.transform = `scale(${s}) rotate(${(1 - s) * -60 + (calm ? 0 : Math.sin(t / 1600 + i) * 3)}deg)`; });
  if (calm) return;
  // gelembung melayang masuk dari samping, selesai sebelum kartunya mulai dibaca
  stops.forEach((s, i) => { const v = Math.round(ease((vh - (boxes[i].top + top)) / (vh * .55)) * 500) / 500; if (v !== into[i]) s.style.setProperty('--in', String(into[i] = v)); });
  const q = stem.getPointAtLength(lo), nx = stem.getPointAtLength(Math.min(L, lo + 6));
  guide.style.transform = `translate(${q.x - wing}px,${q.y - wing * .55 + Math.sin(t / 300) * 6}px) rotate(${clamp((nx.x - q.x) * 5, -30, 30)}deg)`;
}
function loop(t: number) { raf = on && !calm ? requestAnimationFrame(loop) : 0; draw(t); }
// untaian baru dihitung saat pengunjung mendekat, supaya halaman pembuka tetap ringan
const watch = new ResizeObserver(layout);
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); watch.observe(track); } }, { rootMargin: '900px 0px' }).observe(track);
new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !calm && !raf) raf = requestAnimationFrame(loop); }).observe(track);

// ───────── Gelembung kecil: buka satu cerita, yang lain menutup ─────────
const minis = [...sec.querySelectorAll<HTMLButtonElement>('.mini')], tale = (b: HTMLElement) => document.getElementById(b.getAttribute('aria-controls')!)!;
const open = (pick: HTMLButtonElement | null) => minis.forEach((b) => { b.setAttribute('aria-expanded', String(b === pick)); tale(b).hidden = b !== pick; });
const glide = (y: number) => scrollBy({ top: y, behavior: calm ? 'auto' : 'smooth' });
minis.forEach((b) => {
  b.addEventListener('click', () => {
    if (b.getAttribute('aria-expanded') === 'true') return open(null);
    open(b); const s = tale(b); s.focus({ preventScroll: true }); glide(s.getBoundingClientRect().top - (small.matches ? 40 : 10));
  });
  tale(b).querySelector('.shut')!.addEventListener('click', () => { open(null); b.focus({ preventScroll: true }); glide(b.getBoundingClientRect().top - innerHeight * .3); });
});
