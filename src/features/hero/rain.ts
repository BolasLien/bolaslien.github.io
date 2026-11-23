/** 落下的字塊：一格一格疊在名字上，打字或點擊就消掉（打字遊戲的玩法）。 */

interface Block {
  col: number;
  order: number;
  x: number;
  y: number;
  v: number;
  ty: number;
  a: number;
  landed: boolean;
  ch: string;
  latin: boolean;
  dead?: boolean;
}

interface Burst {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  gold: boolean;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPRSTUVWY'.split('');
const DECOR = 'あいうかきくㄅㄆㄇㄈ水木火'.split('');

export function startRain(): void {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.getElementById('rain') as HTMLCanvasElement | null;
  const nameEl = document.querySelector<HTMLElement>('.name');
  const scoreEl = document.getElementById('score');
  const hero = document.querySelector<HTMLElement>('.hero');
  const ctx = cv?.getContext('2d');
  if (!cv || !ctx || !nameEl || !scoreEl || !hero) return;

  let W = 0, H = 0, dpr = 1, S = 40, GAP = 6, ncol = 0, x0 = 0, ground = 0, maxRows = 4;
  let cols: Block[][] = [];
  let blocks: Block[] = [];
  const bursts: Burst[] = [];
  let score = 0, last = 0, spawnT = 0.6, decayT = 6, running = true, order = 0;

  function restack() {
    for (const c of cols) {
      c.sort((a, b) => a.order - b.order);
      c.forEach((b, i) => { b.ty = ground - (i + 1) * S - i * GAP; });
    }
  }

  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    const r = cv!.getBoundingClientRect(); W = r.width; H = r.height;
    cv!.width = Math.round(W * dpr); cv!.height = Math.round(H * dpr); ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    S = W < 600 ? 30 : (W < 1000 ? 36 : 42); GAP = W < 600 ? 4 : 6;
    const n = nameEl!.getBoundingClientRect();
    ground = n.top - r.top - 14;
    maxRows = Math.max(1, Math.min(5, Math.floor((ground - 80) / (S + GAP))));
    const span = Math.min(W - 40, n.width + 40);
    ncol = Math.max(4, Math.floor(span / (S + GAP)));
    x0 = n.left - r.left + (n.width - ncol * (S + GAP)) / 2;
    cols = [];
    for (let i = 0; i < ncol; i++) cols.push([]);
    for (const b of blocks) {
      if (b.col >= ncol) b.dead = true;
      else { b.x = x0 + b.col * (S + GAP); cols[b.col]!.push(b); }
    }
    blocks = blocks.filter((b) => !b.dead);
    restack();
  }

  function spawn() {
    const open: number[] = [];
    for (let i = 0; i < ncol; i++) if (cols[i]!.length < maxRows) open.push(i);
    if (!open.length) return;
    const c = open[(Math.random() * open.length) | 0]!;
    const latin = Math.random() < 0.75;
    const b: Block = {
      col: c, order: order++, x: x0 + c * (S + GAP), y: -S - 20, v: 0, ty: 0, a: 0, landed: false,
      ch: latin ? GLYPHS[(Math.random() * GLYPHS.length) | 0]! : DECOR[(Math.random() * DECOR.length) | 0]!, latin,
    };
    cols[c]!.push(b); blocks.push(b); restack();
  }

  function burst(b: Block, gold: boolean) {
    for (let i = 0; i < 16; i++) {
      const ang = Math.random() * Math.PI * 2, sp = 80 + Math.random() * 220;
      bursts.push({ x: b.x + S / 2, y: b.y + S / 2, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 90, life: 1, gold });
    }
  }

  function remove(b: Block, byUser: boolean) {
    burst(b, byUser);
    blocks.splice(blocks.indexOf(b), 1);
    const c = cols[b.col]!;
    c.splice(c.indexOf(b), 1);
    for (const o of c) o.landed = false;
    restack();
    if (byUser) { score++; scoreEl!.textContent = String(score); }
  }

  function rr(x: number, y: number, w: number, h: number, r: number) {
    ctx!.beginPath(); ctx!.moveTo(x + r, y);
    ctx!.arcTo(x + w, y, x + w, y + h, r); ctx!.arcTo(x + w, y + h, x, y + h, r);
    ctx!.arcTo(x, y + h, x, y, r); ctx!.arcTo(x, y, x + w, y, r); ctx!.closePath();
  }

  function frame(t: number) {
    if (!running) { last = 0; return; }
    const dt = last ? Math.min((t - last) / 1000, 0.05) : 0; last = t;
    spawnT -= dt; if (spawnT <= 0) { spawn(); spawnT = 0.28 + Math.random() * 0.45; }
    decayT -= dt;
    if (decayT <= 0) {
      const tops = cols.filter((c) => c.length >= maxRows);
      if (tops.length) { const c = tops[(Math.random() * tops.length) | 0]!; remove(c[0]!, false); }
      decayT = 1.6;
    }
    const c2 = ctx!;
    c2.clearRect(0, 0, W, H);
    const font = `700 ${Math.round(S * 0.46)}px "JetBrains Mono","Noto Sans TC",monospace`;
    c2.textAlign = 'center'; c2.textBaseline = 'middle';
    for (const b of blocks) {
      b.a = Math.min(1, b.a + dt * 3);
      if (!b.landed) {
        b.v += 1500 * dt; b.y += b.v * dt;
        if (b.y >= b.ty) { b.y = b.ty; b.v = -b.v * 0.18; if (Math.abs(b.v) < 40) { b.landed = true; b.v = 0; } }
      } else if (b.y < b.ty) { b.landed = false; }
      c2.globalAlpha = b.a * (b.latin ? 1 : 0.7);
      rr(b.x, b.y, S, S, Math.round(S * 0.18));
      c2.fillStyle = b.latin ? '#e8ebf4' : '#1d2440'; c2.fill();
      c2.fillStyle = b.latin ? 'rgba(11,14,23,.16)' : 'rgba(0,0,0,0)'; c2.fillRect(b.x + 3, b.y + S - 5, S - 6, 3);
      if (!b.latin) { c2.strokeStyle = '#3a4566'; c2.lineWidth = 1; c2.stroke(); }
      c2.fillStyle = b.latin ? '#0b0e17' : '#aab2cc'; c2.font = font; c2.fillText(b.ch, b.x + S / 2, b.y + S / 2 + 1);
    }
    for (let j = bursts.length - 1; j >= 0; j--) {
      const p = bursts[j]!; p.life -= dt * 1.8;
      if (p.life <= 0) { bursts.splice(j, 1); continue; }
      p.vy += 420 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      c2.globalAlpha = p.life * (p.gold ? 1 : 0.45); c2.fillStyle = p.gold ? '#ffd23f' : '#8a92ab'; c2.fillRect(p.x - 2, p.y - 2, 4, 4);
    }
    c2.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  size();
  addEventListener('resize', size);
  if (document.fonts?.ready) void document.fonts.ready.then(size);
  const lastCap = document.querySelector('.name .w:last-child .cap:last-child');
  lastCap?.addEventListener('animationend', (e) => { if ((e as AnimationEvent).animationName.endsWith('drop')) size(); });

  // 開場先下一陣字塊，首屏不空
  for (let k = 0; k < ncol * 1.6; k++) spawn();
  for (const b of blocks) b.y -= Math.random() * 600;
  if (!reduce) {
    requestAnimationFrame(frame);
    new IntersectionObserver((e) => { running = e[0]!.isIntersecting; if (running) requestAnimationFrame(frame); }).observe(cv);
  }

  // 按鍵：清掉同字母、讓名字鍵帽亮一下
  const caps = [...document.querySelectorAll<HTMLElement>('.cap')];
  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    const k = e.key.toUpperCase();
    for (const c of caps) {
      if (c.textContent === k) {
        c.classList.remove('hit'); void c.offsetWidth; c.classList.add('hit');
        setTimeout(() => c.classList.remove('hit'), 600);
      }
    }
    let target: Block | null = null;
    for (const b of blocks) if (b.latin && b.ch === k && (!target || b.y > target.y)) target = b;
    if (target) remove(target, true);
  });

  // 觸控：點字塊就清掉
  hero.addEventListener('pointerdown', (e) => {
    if ((e.target as Element).closest('a,button')) return;
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const pad = e.pointerType === 'touch' ? 16 : 6;
    for (let i = blocks.length - 1; i >= 0; i--) {
      const b = blocks[i]!;
      if (x > b.x - pad && x < b.x + S + pad && y > b.y - pad && y < b.y + S + pad) { remove(b, true); break; }
    }
  });
}
