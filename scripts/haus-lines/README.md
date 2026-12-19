# Line art for the Das Haus drawing

`src/assets/haus-lines.json` holds the pencil lines that draw themselves on /das-haus/.
It was made once from `src/assets/images/hero-haus-skizze.png` and is committed, so the
site build needs none of this. Only run it again if the hero picture changes.

```bash
cd scripts/haus-lines
python3 edges.py ../../src/assets/images/hero-haus-skizze.png edges.png 24   # needs Pillow + numpy
npm install --no-save potrace@2
node trace.cjs edges.png ../../src/assets/haus-lines.json
rm edges.png
```

`24` is the edge threshold (higher = fewer lines). `trace.cjs` keeps the 340 largest shapes.
