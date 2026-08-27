# -*- coding: utf-8 -*-
"""A galéria 113 telefonos fotója eredetiben ~39 MB. A rácsban 300 px széles
csempéken jelennek meg, a lightboxban legfeljebb 82vh magasan — 3000 px-es
eredetit egyikhez sem kell letölteni.

  · az eredetiket 1600 px hosszabb élre zsugorítjuk (ennyi kell a lightboxnak)
  · mellé készül egy 720 px-es változat a thumb/ alá, ezt kéri a rács

Idempotens: ami már elég kicsi, azt nem nyúlja meg újra.
"""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "public", "munkak")
THUMB = os.path.join(SRC, "thumb")
os.makedirs(THUMB, exist_ok=True)

FULL_EDGE = 1600
THUMB_EDGE = 720

before = after = 0
n = 0
for f in sorted(os.listdir(SRC)):
    p = os.path.join(SRC, f)
    if not os.path.isfile(p) or not f.lower().endswith((".webp", ".jpg", ".jpeg", ".png")):
        continue
    before += os.path.getsize(p)
    im = Image.open(p)
    im = im.convert("RGBA") if im.mode in ("RGBA", "LA", "P") else im.convert("RGB")

    if max(im.size) > FULL_EDGE:
        big = im.copy()
        big.thumbnail((FULL_EDGE, FULL_EDGE), Image.LANCZOS)
        big.save(p, "WEBP", quality=82, method=5)

    t = os.path.join(THUMB, os.path.splitext(f)[0] + ".webp")
    small = im.copy()
    small.thumbnail((THUMB_EDGE, THUMB_EDGE), Image.LANCZOS)
    small.save(t, "WEBP", quality=78, method=5)

    after += os.path.getsize(p) + os.path.getsize(t)
    n += 1

print(f"{n} kép · előtte {before/1e6:.1f} MB · utána {after/1e6:.1f} MB (teljes + thumb)")
