# Finds the pencil lines in the hero picture: pixels clearly darker than their surroundings. See README.md.
import sys, numpy as np
from PIL import Image, ImageFilter
src, out, thr = sys.argv[1], sys.argv[2], float(sys.argv[3])
g = Image.open(src).convert('L')
a = np.asarray(g).astype(float)
blur = np.asarray(g.filter(ImageFilter.GaussianBlur(6))).astype(float)
# local darkness relative to surroundings (pencil-dodge idea)
d = blur - a
mask = (d > thr).astype(np.uint8)
img = Image.fromarray(255 - mask*255)
img = img.filter(ImageFilter.MedianFilter(3))
img.save(out)
print(mask.mean())
