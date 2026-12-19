// Builds the brush paths that reveal the pencil lines on /das-haus/, in the order a sketcher would draw.
// Input: an edge image (edges.py). Output: JSON with polylines in picture coordinates.
const potrace = require('potrace');
const fs = require('fs');
const [input = 'edges.png', output = 'haus-strokes.json'] = process.argv.slice(2);
const W = 1661, H = 947;
const crowns = [ // tree crowns get loose scribbles instead of traced shapes
  { cx: 305, cy: 370, rx: 205, ry: 215 },
  { cx: 1515, cy: 520, rx: 115, ry: 125 },
];
const inCrown = (x, y) => crowns.some(c => ((x - c.cx) / c.rx) ** 2 + ((y - c.cy) / c.ry) ** 2 < 1);

potrace.trace(input, { turdSize: 40, optTolerance: 1, alphaMax: 1.2 }, (err, svg) => {
  if (err) throw err;
  const d = svg.match(/ d="([^"]+)"/)[1];
  const polys = d.split(/(?=M)/).map(s => {
    // keep each segment's end point: enough for an invisible brush that follows the line
    const segs = s.match(/[MLC][^MLC]*/g) || [];
    const pts = [];
    for (const seg of segs) {
      const n = seg.slice(1).trim().split(/[\s,]+/).map(Number);
      pts.push([n[n.length - 2], n[n.length - 1]]);
    }
    const out = [];
    for (const p of pts) {
      const q = out[out.length - 1];
      if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) > 5) out.push(p);
    }
    if (out.length > 2) out.push(out[0]); // potrace shapes are closed
    let len = 0, cx = 0, cy = 0;
    for (let i = 1; i < out.length; i++) len += Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]);
    for (const p of out) { cx += p[0]; cy += p[1]; }
    cx /= out.length; cy /= out.length;
    return { pts: out, len, cx, cy };
  }).filter(p => p.len > 60 && !inCrown(p.cx, p.cy));

  const group = p => {
    if (p.cy > 760) return 3;                                     // ground
    if (p.cx > 640 && p.cx < 1360 && p.cy > 640 && p.len < 260) return 1; // figures in the windows
    if (p.cx > 360 && p.cx < 1520 && p.cy > 130) return 0;          // building
    return 2;                                                     // plants, neighbours, trunks
  };
  const sorted = polys.map(p => ({ ...p, g: group(p) }))
    .sort((a, b) => a.g - b.g || b.len - a.len);

  // deterministic scribbles for the tree crowns
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const scribbles = [];
  for (const c of crowns) {
    for (let k = 0; k < 16; k++) {
      const pts = []; let a = rnd() * 6.28;
      const ox = c.cx + (rnd() - 0.5) * c.rx * 1.3, oy = c.cy + (rnd() - 0.5) * c.ry * 1.3;
      const r = c.rx * (0.18 + rnd() * 0.18);
      for (let s = 0; s < 22; s++) {
        a += 0.9 + rnd() * 0.5;
        const rr = r * (0.6 + rnd() * 0.6);
        pts.push([ox + Math.cos(a) * rr + s * (rnd() - 0.5) * 6, oy + Math.sin(a) * rr * 0.9]);
      }
      scribbles.push({ pts, g: 2, len: 0 });
    }
  }
  const all = [...sorted.filter(p => p.g < 2), ...scribbles, ...sorted.filter(p => p.g >= 2)];
  const flat = all.map(p => ({ g: p.g, p: p.pts.flat().map(Math.round) }));
  fs.writeFileSync(output, JSON.stringify({ w: W, h: H, strokes: flat }));
  console.log('strokes', flat.length, [0,1,2,3].map(g => flat.filter(f => f.g === g).length));
});
