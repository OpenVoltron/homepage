"""Derive web images from the two supplied logos; keep originals unchanged."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import binary_propagation

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public/images"
OUTPUT.mkdir(parents=True, exist_ok=True)

source = Image.open(ROOT / "assets/voltron-logo.png").convert("RGBA")
# Isolate the eye, including its lower rays, from the painted illustration.
eye = source.crop((240, 64, 800, 328))
outline = [
    (3, 96), (39, 75), (76, 56), (114, 40), (151, 30), (193, 23), (232, 20),
    (274, 20), (316, 23), (353, 29), (394, 39), (436, 55), (473, 77),
    (530, 99), (467, 108), (526, 160), (435, 128), (472, 211), (393, 145),
    (375, 151), (380, 244), (342, 157), (321, 159), (296, 247), (292, 159),
    (280, 157), (214, 239), (247, 152), (218, 144), (137, 196), (186, 131),
    (165, 119), (72, 152), (132, 96), (122, 92),
]
mask = Image.new("L", eye.size)
ImageDraw.Draw(mask).polygon(outline, fill=255)
eye.putalpha(mask)

# Clear the filament with adjacent paper for the Architecture Brain glyph.
bulb = eye.crop((254, 28, 355, 148))
bulb_mask = Image.new("L", bulb.size)
ImageDraw.Draw(bulb_mask).polygon([
    (49, 1), (62, 4), (77, 14), (89, 29), (97, 48), (99, 64),
    (95, 81), (86, 92), (75, 99), (72, 114), (33, 118),
    (29, 98), (16, 87), (7, 72), (2, 54), (5, 39), (14, 23),
    (28, 10),
], fill=255)
bulb.putalpha(bulb_mask)
bulb.paste(eye.crop((185, 60, 227, 119)), (30, 42))
bulb = bulb.resize((134, 148), Image.Resampling.LANCZOS)
eye.alpha_composite(bulb, (238, 10))
eye.crop((0, 6, 534, 250)).save(OUTPUT / "voltron-eye.webp", lossless=True)

pixels = np.array(source)
white = (pixels[:, :, :3].min(axis=2) > 240)
edge = np.zeros(white.shape, dtype=bool)
edge[0, :] = edge[-1, :] = True
edge[:, 0] = edge[:, -1] = True
background = binary_propagation(edge & white, mask=white)
pixels[background, 3] = 0
# Remove paper from enclosed letter shapes as well as the exterior background.
wordmark = pixels[1005:, :, :3].astype(float)
luminance = wordmark.mean(axis=2) / 255
ink = np.clip((1 - luminance) * 1.2, 0, 1)
pixels[1005:, :, 3] = (ink * pixels[1005:, :, 3]).astype(np.uint8)
pixels[1005:, :, :3] = np.array([32, 30, 26], dtype=np.uint8)
light = Image.fromarray(pixels)
light.thumbnail((1400, 1400))
light.save(OUTPUT / "voltron-light.webp", quality=91)

# The handwritten wordmark is dark ink. Render its ink in warm cream on dark paper.
pixels[1005:, :, :3] = np.array([237, 225, 202], dtype=np.uint8)
dark = Image.fromarray(pixels)
dark.thumbnail((1400, 1400))
dark.save(OUTPUT / "voltron-dark.webp", quality=91)

lab = Image.open(ROOT / "assets/bigs-logo.png").convert("RGBA")
lab_source = np.array(lab)
hsv = np.array(lab.convert("RGB").convert("HSV"))
hue, saturation, value = (hsv[:, :, index] for index in range(3))
height, width = lab_source.shape[:2]
cube_width = round(width * 0.282)
lettering = np.indices((height, width))[1] >= cube_width
subtitle = lettering & (np.indices((height, width))[0] > height * 0.63)
warm = (hue < 23) & (saturation > 85)
gold = (hue >= 23) & (hue < 60) & (saturation > 85)
blue = (hue >= 100) & (saturation > 85)

# Use the site's pigment palette rather than the original saturated gradients.
# Original geometry, lettering and transparency remain the source of both variants.
palettes = {
    "bigs-logo.webp": {
        "ink": [81, 73, 62], "caption": [113, 105, 94],
        "rust": [157, 98, 76], "ochre": [168, 140, 80],
        "blue": [100, 121, 132], "paper": [242, 234, 219],
    },
    "bigs-logo-dark.webp": {
        "ink": [222, 210, 190], "caption": [186, 179, 166],
        "rust": [191, 136, 105], "ochre": [193, 166, 109],
        "blue": [133, 153, 164], "paper": [242, 234, 219],
    },
}
for filename, palette in palettes.items():
    result = lab_source.copy()
    neutral = value[:, :, None] / 255
    ink_color = np.array([81, 73, 62])
    paper_color = np.array(palette["paper"])
    colors = ink_color + neutral * (paper_color - ink_color)
    shading = 0.88 + 0.12 * value / 255
    for mask, pigment in [(warm, "rust"), (gold, "ochre"), (blue, "blue")]:
        colors[mask] = np.array(palette[pigment]) * shading[mask, None]
    colors[lettering] = palette["ink"]
    colors[lettering & warm] = palette["rust"]
    colors[subtitle] = palette["caption"]
    result[:, :, :3] = colors.astype(np.uint8)
    # Trim the faint colored fringe in the supplied transparent raster.
    result[:, :, 3] = np.clip((result[:, :, 3].astype(float) - 18) * 255 / 237, 0, 255)
    image = Image.fromarray(result)
    image.thumbnail((636, 222), Image.LANCZOS)
    image.save(OUTPUT / filename, quality=94)
