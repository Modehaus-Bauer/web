// Traces the edge image into SVG path data for the Das Haus drawing. See README.md.
const potrace = require('potrace');
const fs = require('fs');
const [input = 'edges.png', output = 'haus-lines.json'] = process.argv.slice(2);
potrace.trace(input, { turdSize: 30, optTolerance: 0.6, alphaMax: 1.0, threshold: 128 }, (err, svg) => {
  if (err) throw err;
  const d = svg.match(/ d="([^"]+)"/)[1];
  const subs = d.split(/(?=M)/).map(s => s.trim()).filter(Boolean);
  const r = n => Math.round(n);
  const items = subs.map(s => {
    const nums = s.match(/-?\d+(\.\d+)?/g).map(Number);
    let xs=[],ys=[]; for (let i=0;i<nums.length;i+=2){xs.push(nums[i]);ys.push(nums[i+1]);}
    const w=Math.max(...xs)-Math.min(...xs), h=Math.max(...ys)-Math.min(...ys);
    // round coordinates to integers to save bytes
    const t = s.replace(/-?\d+\.\d+/g, m => String(r(+m)));
    return { t, size: w + h, cx: (Math.max(...xs)+Math.min(...xs))/2 };
  });
  console.log('subpaths', items.length);
  const kept = items.filter(i => i.size > 18).sort((a,b) => b.size - a.size).slice(0, 340);
  console.log('kept', kept.length);
  fs.writeFileSync(output, JSON.stringify(kept.map(k => k.t)));
});
