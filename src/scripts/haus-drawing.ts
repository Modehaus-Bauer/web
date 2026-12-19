/**
 * The drawing on /das-haus/: as you scroll, the house is sketched like an artist would.
 *  1. a few light construction lines (they overshoot the corners a little)
 *  2. the contours, uncovered along brush paths in sketching order (building first, ground last)
 *  3. graphite shading, built up with diagonal hatching
 *  4. the watercolour, bleeding in from a few spots, until it is exactly the original picture
 * Scroll only sets a target; the shown progress glides toward it every frame.
 * Without this script (or with reduced motion) the page simply shows the finished picture.
 */
import data from '../assets/haus-strokes.json';

const W = data.w;
const H = data.h;

// Construction lines along the main edges and perspective lines, in picture coordinates.
const GUIDES: [number, number, number, number][] = [
  [550, 745, 1075, 749], // front base
  [1075, 749, 1400, 736], // side base
  [778, 262, 500, 362], // roof, left wing
  [1080, 214, 1510, 376], // roof, right wing
  [1075, 232, 1075, 752], // the corner
  [550, 402, 550, 746], // left facade edge
  [550, 575, 1400, 580], // top of the shop windows
  [778, 212, 778, 476], // corner window, left edge
  [360, 572, 552, 556], // low building on the left
  [30, 742, 560, 760], // pavement edge
  [1400, 572, 1400, 738], // right end of the shop windows
];

type Img = HTMLImageElement;
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);

function load(src: string): Promise<Img> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// Small deterministic random numbers, so every visit draws the same way.
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
}

type Stroke = { pts: number[]; len: number; t0: number; t1: number };

function prepareStrokes(): Stroke[] {
  const raw = data.strokes.map((s) => {
    let len = 0;
    for (let i = 2; i < s.p.length; i += 2) len += Math.hypot(s.p[i] - s.p[i - 2], s.p[i + 1] - s.p[i - 1]);
    return { pts: s.p, len };
  });
  const total = raw.reduce((a, s) => a + s.len, 0);
  let cum = 0;
  return raw.map((s) => {
    const t0 = (cum / total) * 0.8;
    cum += s.len;
    return { ...s, t0, t1: t0 + 0.2 };
  });
}

type Hatch = { x1: number; y1: number; x2: number; y2: number; t0: number; t1: number };

// Diagonal hatching, cell by cell, starting at the building and working outwards; two passes.
function prepareHatches(): Hatch[] {
  const rand = rng(1925);
  const cells: { x: number; y: number; order: number }[] = [];
  const size = 150;
  for (let y = 0; y < H; y += size) {
    for (let x = 0; x < W; x += size) {
      const d = Math.hypot((x + size / 2 - 930) / W, (y + size / 2 - 470) / H);
      cells.push({ x, y, order: d + rand() * 0.25 });
    }
  }
  cells.sort((a, b) => a.order - b.order);
  const out: Hatch[] = [];
  const passes = [
    { angle: -0.85, from: 0, to: 0.6 },
    { angle: -0.35, from: 0.35, to: 0.95 },
  ];
  for (const pass of passes) {
    const dx = Math.cos(pass.angle);
    const dy = Math.sin(pass.angle);
    cells.forEach((c, i) => {
      const start = pass.from + (i / cells.length) * (pass.to - pass.from - 0.08);
      for (let k = 0; k < 6; k++) {
        const cx = c.x + rand() * size;
        const cy = c.y + rand() * size;
        const l = 90 + rand() * 90;
        out.push({
          x1: cx - dx * l, y1: cy - dy * l, x2: cx + dx * l, y2: cy + dy * l,
          t0: start + rand() * 0.04, t1: start + 0.06 + rand() * 0.04,
        });
      }
    });
  }
  return out;
}

// Noise field for the watercolour: low values get colour first.
function prepareBleed(mw: number, mh: number): Float32Array {
  const rand = rng(67);
  const grid = 9;
  const fine = grid / 2.3;
  // one lattice, big enough for the finer of the two noise scales
  const gw = Math.ceil(mw / fine) + 10;
  const gh = Math.ceil(mh / fine) + 6;
  const g = new Float32Array(gw * gh).map(() => rand());
  const smooth = (x: number, y: number) => {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = ease(x - ix), fy = ease(y - iy);
    const a = g[iy * gw + ix], b = g[iy * gw + ix + 1], c = g[(iy + 1) * gw + ix], d = g[(iy + 1) * gw + ix + 1];
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
  const seeds = [[0.55, 0.42], [0.74, 0.47], [0.18, 0.4], [0.4, 0.72], [0.9, 0.6]];
  const f = new Float32Array(mw * mh);
  for (let y = 0; y < mh; y++) {
    for (let x = 0; x < mw; x++) {
      let dist = 9;
      for (const [sx, sy] of seeds) dist = Math.min(dist, Math.hypot(x / mw - sx, (y / mh - sy) * 0.6));
      const n = smooth(x / grid, y / grid) * 0.6 + smooth(x / fine + 7.3, y / fine + 3.1) * 0.4;
      f[y * mw + x] = dist * 1.3 + n * 0.55;
    }
  }
  // normalise to 0..1
  let max = 0;
  for (const v of f) max = Math.max(max, v);
  for (let i = 0; i < f.length; i++) f[i] /= max;
  return f;
}

export function initHausDrawing(stage: HTMLElement) {
  const figure = stage.querySelector<HTMLElement>('.drawing')!;
  const canvas = figure.querySelector('canvas')!;
  const ctx = canvas.getContext('2d')!;
  const layer = document.createElement('canvas');
  const lctx = layer.getContext('2d')!;
  const MW = 166;
  const MH = 95;
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = MW;
  maskCanvas.height = MH;
  const mctx = maskCanvas.getContext('2d')!;
  const maskData = mctx.createImageData(MW, MH);

  const strokes = prepareStrokes();
  const hatches = prepareHatches();
  const bleed = prepareBleed(MW, MH);
  const guideRand = rng(5);
  const guides = GUIDES.map(([x1, y1, x2, y2], i) => {
    const over = 0.05 + guideRand() * 0.05; // overshoot
    const dx = (x2 - x1) * over, dy = (y2 - y1) * over;
    return { x1: x1 - dx, y1: y1 - dy, x2: x2 + dx, y2: y2 + dy, alpha: 0.28 + guideRand() * 0.18, t0: (i / GUIDES.length) * 0.7 };
  });

  let pencil: Img, lines: Img, color: Img;
  let scale = 1;
  let target = 0;
  let shown = -1;
  let drawnAt = -1;
  let last = 0;
  let running = false;

  // On phones the picture starts a little zoomed in and settles as it is finished (CSS: --zoom-from)
  let zoomFrom = 0;

  function size() {
    zoomFrom = parseFloat(getComputedStyle(figure).getPropertyValue('--zoom-from')) || 0;
    const width = figure.offsetWidth * (1 + zoomFrom);
    const px = Math.min(W, Math.round(width * Math.min(devicePixelRatio || 1, zoomFrom ? 2 : 1.5)));
    if (canvas.width !== px) {
      canvas.width = layer.width = px;
      canvas.height = layer.height = Math.round((px * H) / W);
      scale = px / W;
      drawnAt = -1;
    }
  }

  function readTarget() {
    const vh = innerHeight;
    const travel = stage.offsetHeight - figure.offsetHeight;
    const stickyTop = parseFloat(getComputedStyle(figure).top) || 0;
    const startAt = vh * 0.92;
    const top = stage.getBoundingClientRect().top;
    target = clamp((startAt - top) / (startAt - stickyTop + travel));
  }

  function render(p: number) {
    const w = canvas.width, h = canvas.height;
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, w, h);

    const guideP = span(p, 0, 0.16);
    const lineP = span(p, 0.08, 0.5);
    const shadeP = span(p, 0.42, 0.76);
    const colorP = span(p, 0.7, 1);

    // 3) shading: hatching uncovers the pencil rendering
    if (shadeP > 0) {
      lctx.globalCompositeOperation = 'source-over';
      lctx.clearRect(0, 0, w, h);
      lctx.setTransform(scale, 0, 0, scale, 0, 0);
      lctx.lineCap = 'round';
      lctx.lineWidth = 30;
      lctx.strokeStyle = 'rgba(0,0,0,0.55)';
      lctx.beginPath();
      for (const s of hatches) {
        const t = span(shadeP, s.t0, s.t1);
        if (t <= 0) continue;
        lctx.moveTo(s.x1, s.y1);
        lctx.lineTo(s.x1 + (s.x2 - s.x1) * t, s.y1 + (s.y2 - s.y1) * t);
      }
      lctx.stroke();
      const fill = span(shadeP, 0.8, 1);
      if (fill > 0) {
        lctx.fillStyle = `rgba(0,0,0,${fill})`;
        lctx.fillRect(0, 0, W, H);
      }
      lctx.setTransform(1, 0, 0, 1, 0, 0);
      lctx.globalCompositeOperation = 'source-in';
      lctx.drawImage(pencil, 0, 0, w, h);
      ctx.drawImage(layer, 0, 0);
    }

    // 4) watercolour: a soft, uneven bleed from a few spots
    if (colorP > 0) {
      const d = maskData.data;
      const t = colorP * 1.25;
      for (let i = 0; i < bleed.length; i++) {
        const a = clamp((t - bleed[i]) / 0.16);
        d[i * 4 + 3] = a * 255;
      }
      mctx.putImageData(maskData, 0, 0);
      lctx.globalCompositeOperation = 'source-over';
      lctx.clearRect(0, 0, w, h);
      lctx.imageSmoothingEnabled = true;
      lctx.drawImage(maskCanvas, 0, 0, w, h);
      lctx.globalCompositeOperation = 'source-in';
      lctx.drawImage(color, 0, 0, w, h);
      ctx.drawImage(layer, 0, 0);
    }

    // 2) contours: brush paths uncover the pencil lines; they soften away at the end
    const lineAlpha = 1 - ease(span(p, 0.78, 1));
    if (lineP > 0 && lineAlpha > 0) {
      lctx.globalCompositeOperation = 'source-over';
      lctx.clearRect(0, 0, w, h);
      lctx.setTransform(scale, 0, 0, scale, 0, 0);
      lctx.lineCap = 'round';
      lctx.lineJoin = 'round';
      lctx.lineWidth = 18;
      lctx.strokeStyle = '#000';
      const done = new Path2D();
      for (const s of strokes) {
        const t = span(lineP, s.t0, s.t1);
        if (t <= 0) continue;
        const pts = s.pts;
        if (t >= 1) {
          done.moveTo(pts[0], pts[1]);
          for (let i = 2; i < pts.length; i += 2) done.lineTo(pts[i], pts[i + 1]);
          continue;
        }
        lctx.setLineDash([s.len * t, s.len]);
        lctx.beginPath();
        lctx.moveTo(pts[0], pts[1]);
        for (let i = 2; i < pts.length; i += 2) lctx.lineTo(pts[i], pts[i + 1]);
        lctx.stroke();
      }
      lctx.setLineDash([]);
      lctx.stroke(done);
      lctx.setTransform(1, 0, 0, 1, 0, 0);
      lctx.globalCompositeOperation = 'source-in';
      lctx.drawImage(lines, 0, 0, w, h);
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = lineAlpha;
      ctx.drawImage(layer, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    // 1) construction lines: light, straight, fading once the shading is in
    const guideAlpha = 1 - span(p, 0.5, 0.75);
    if (guideP > 0 && guideAlpha > 0) {
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineWidth = 1.3 / Math.min(scale, 1) * 0.8;
      for (const g of guides) {
        const t = ease(span(guideP, g.t0, g.t0 + 0.3));
        if (t <= 0) continue;
        ctx.strokeStyle = `rgba(74, 66, 56, ${g.alpha * guideAlpha})`;
        ctx.beginPath();
        ctx.moveTo(g.x1, g.y1);
        ctx.lineTo(g.x1 + (g.x2 - g.x1) * t, g.y1 + (g.y2 - g.y1) * t);
        ctx.stroke();
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }
  }

  function paint(p: number) {
    // At the very end show the original picture itself, so it matches exactly.
    const done = p > 0.998;
    figure.classList.toggle('is-done', done);
    figure.style.setProperty('--hint', (1 - span(p, 0.03, 0.12)).toFixed(3));
    if (zoomFrom) figure.style.setProperty('--zoom', (1 + zoomFrom * (1 - ease(span(p, 0, 0.9)))).toFixed(4));
    if (!done && Math.abs(p - drawnAt) > 0.0004) {
      render(p);
      drawnAt = p;
    }
  }

  function frame(now: number) {
    const dt = Math.min(64, now - last || 16);
    last = now;
    shown = shown < 0 ? target : shown + (target - shown) * (1 - Math.exp(-dt / 140));
    if (Math.abs(target - shown) < 0.0005) shown = target;
    paint(shown);
    if (shown !== target) requestAnimationFrame(frame);
    else running = false;
  }

  function wake() {
    readTarget();
    if (!running) {
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    }
  }

  Promise.all([load(stage.dataset.pencil!), load(stage.dataset.lines!), load(stage.dataset.color!)])
    .then(([a, b, c]) => {
      pencil = a;
      lines = b;
      color = c;
      size();
      stage.classList.add('is-ready');
      wake();
      addEventListener('scroll', wake, { passive: true });
      addEventListener('resize', () => { size(); wake(); });
    })
    .catch(() => stage.classList.remove('is-drawing'));

  // for checking single frames by hand: window.__hausDrawing(0.35)
  (window as unknown as { __hausDrawing: (p: number) => void }).__hausDrawing = (p: number) => {
    removeEventListener('scroll', wake);
    shown = target = p;
    drawnAt = -1;
    paint(p);
  };
}
