# Turns the watercolour hero picture into a detailed graphite pencil drawing (colour-dodge sketch).
import sys, numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1], sys.argv[2]
g = Image.open(src).convert('L')
a = np.asarray(g).astype(float)
inv_blur = np.asarray(Image.fromarray((255 - a).astype(np.uint8)).filter(ImageFilter.GaussianBlur(8))).astype(float)
sketch = np.clip(a * 255.0 / np.maximum(1, 255 - inv_blur), 0, 255)
# deepen the graphite a little, keep paper white
sketch = 255 - np.clip((255 - sketch) * 1.6, 0, 255)
# a faint paper grain (fixed seed, so the file is reproducible)
rng = np.random.default_rng(1925)
grain = np.asarray(Image.fromarray((rng.random(a.shape) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))).astype(float) / 255
sketch = sketch * (1 - 0.12 * grain * (1 - sketch / 255) ** 0.7)  # only where there is graphite; the paper stays white
s = Image.fromarray(sketch.astype(np.uint8))
s.save(out, quality=82)
# The line layer: the same drawing with the light tones removed, so mostly the lines remain.
lines = 255 - np.clip((255 - sketch - 28) * 1.2, 0, 255)
if len(sys.argv) > 3:
    Image.fromarray(lines.astype(np.uint8)).save(sys.argv[3], quality=80)
