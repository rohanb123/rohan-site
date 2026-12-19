"""Regrade a photo to 'blue hour': a luminance gradient map from night navy through cobalt to a cyan-white glow.

The mood comes from painted night skies (deep cobalt overhead, cyan light at the horizon): shadows sink into
the page color, midtones go cobalt, and the brightest light (the sliver between the towers) becomes ice white.
A little of the original color is kept so the photo still reads as a photo, not a flat duotone.

usage (from the repo root):
  python3 -I scripts/bake-bluehour.py assets/photography/port1-5-melt.jpg assets/photography/port1-5-blue.jpg
Needs numpy and Pillow.
"""

import sys

import numpy as np
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
img = np.asarray(Image.open(src).convert("RGB")).astype(np.float32) / 255.0

# Perceived luminance, with a gentle S-curve for contrast
L = img @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
L = np.clip(L, 0, 1)
L = L * L * (3 - 2 * L) * 0.55 + L * 0.45


def hex_rgb(h):
    return np.array([int(h[i : i + 2], 16) for i in (1, 3, 5)], dtype=np.float32) / 255.0


# Stops: (luminance, color). The first stop is the page's --bg, so the photo's shadows are the page.
stops = [
    (0.00, "#070d1c"),  # night navy (--bg)
    (0.22, "#0c2456"),  # deep cobalt
    (0.45, "#1856a8"),  # cobalt
    (0.68, "#2f9fd8"),  # sky blue
    (0.86, "#8fe2f5"),  # horizon cyan
    (1.00, "#effcff"),  # ice white
]
xs = np.array([s[0] for s in stops], dtype=np.float32)
cs = np.stack([hex_rgb(s[1]) for s in stops])
mapped = np.stack([np.interp(L, xs, cs[:, c]) for c in range(3)], axis=-1)

# Keep a trace of the original color (window grid, warm interiors) so it stays photographic
out = mapped * 0.9 + img * 0.1
out = np.clip(out, 0, 1)

Image.fromarray((out * 255).round().astype(np.uint8)).save(dst, quality=88, optimize=True, progressive=True)
print(f"wrote {dst}")
