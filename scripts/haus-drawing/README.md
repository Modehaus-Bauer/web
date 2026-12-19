# The drawing on /das-haus/

The hero picture draws itself on the Das Haus page. These files were made once from
`src/assets/images/hero-haus-skizze.png` and are committed, so the site build needs none of this.
Only run it again if that picture changes.

```bash
cd scripts/haus-drawing
python3 pencil.py ../../src/assets/images/hero-haus-skizze.png ../../src/assets/images/haus-bleistift.webp ../../src/assets/images/haus-linien.webp
python3 edges.py ../../src/assets/images/hero-haus-skizze.png edges.png 24
npm install --no-save potrace@2
node strokes.cjs edges.png ../../src/assets/haus-strokes.json
rm edges.png
```

- `haus-bleistift.webp`: the picture as a graphite pencil drawing (shading stage).
- `haus-linien.webp`: the same with light tones removed (line stage).
- `haus-strokes.json`: invisible brush paths that uncover the lines in sketching order
  (building, figures in the windows, trees and plants, ground). Tree crowns get scribbles.
- The construction lines, hatching and watercolour bleed are made in `src/scripts/haus-drawing.ts`.
