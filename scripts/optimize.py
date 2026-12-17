"""Rebuild browser assets from originals, without changing source images."""
from pathlib import Path
from PIL import Image
import re
folder=Path('public/images')
names=re.findall(r'image: "./images/([^"]+)"',Path('src/data/products.js').read_text())
for name in names+['logo.png','family-cleaning.jpg']:
    src=folder/name
    img=Image.open(src)
    bound=200 if name=='logo.png' else 1100
    img.thumbnail((bound,bound),Image.Resampling.LANCZOS)
    img.save(src.with_suffix('.webp'),quality=88,method=6)
