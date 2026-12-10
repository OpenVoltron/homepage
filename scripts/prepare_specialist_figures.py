"""Render the specialist examples from recorded observations and replay geometry."""
import argparse
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

SITE = Path(__file__).resolve().parents[1]
PAPER = "#f6f2e9"
INK = "#302c27"
RED = "#a44832"
BLUE = "#355d76"
FONT = ImageFont.truetype("DejaVuSans.ttf", 21)
BOLD = ImageFont.truetype("DejaVuSans-Bold.ttf", 21)


def bottle_figures(logs, output):
    run = logs / "tc_esm_bottle_20261008_FgtpIR"
    frame = run / "snapshot_000/zed_link_1791440517905657924"
    rgb = Image.open(frame / "rgb.png").convert("RGB")
    mask = Image.open(frame / "target_mask.png").convert("L")
    left, top, right, bottom = mask.getbbox()
    extent = max(right - left, bottom - top) + 65
    mid_x, mid_y = (left + right) // 2, (top + bottom) // 2
    crop = (mid_x - extent // 2, mid_y - extent // 2,
            mid_x - extent // 2 + extent, mid_y - extent // 2 + extent)
    image = rgb.copy()
    tint = Image.new("RGB", rgb.size, BLUE)
    image.paste(Image.blend(rgb, tint, .48), mask=mask)
    d = ImageDraw.Draw(image)
    d.rectangle((left - 2, top - 2, right + 1, bottom + 1), outline=RED, width=2)
    image.crop(crop).resize((480, 480), Image.Resampling.LANCZOS).save(output / "bottle-mask.webp", quality=90)

    k = json.loads((frame / "metadata.json").read_text())["intrinsics"]
    grasp = json.loads((run / "candidates_000.jsonl").open().readline())["grasp_camera"]
    center = np.array(grasp["translation"])
    rotation = np.array(grasp["rotation_matrix"])

    depth_image = np.load(frame / "depth.npy")
    rows, cols = np.where((np.asarray(mask) > 0) & np.isfinite(depth_image) & (depth_image > 0))
    z = depth_image[rows, cols]
    points = np.column_stack(((cols - k["cx"]) * z / k["fx"], (rows - k["cy"]) * z / k["fy"], z))
    local_points = (points - center) @ rotation
    view_right = np.array([.35, .937, 0.])
    view_right /= np.linalg.norm(view_right)
    view_up = np.cross([0., 0., 1.], view_right) * .68 + np.array([0., 0., .73])

    def project(local):
        return (int(276 + 2750 * np.dot(local, view_right)),
                int(228 - 2750 * np.dot(local, view_up)))

    image = Image.new("RGB", (550, 440), PAPER)
    d = ImageDraw.Draw(image)
    for point in local_points:
        col, row = project(point)
        d.ellipse((col - 1, row - 1, col + 1, row + 1), fill="#7896a9")
    half = grasp["width"] / 2
    for sign in [-1, 1]:
        d.line([project([-.035, sign * half, 0]), project([grasp["depth"], sign * half, 0])],
               fill=RED, width=8)
    d.line([project([-.035, -half, 0]), project([-.035, half, 0])], fill=RED, width=8)
    d.line([project([-.07, 0, 0]), project([-.035, 0, 0])], fill=RED, width=7)
    image.save(output / "grasp-proposal.webp", lossless=True)


def depth_figure(logs, output):
    run = logs / "approach_depth_direction_20261029"
    case = "nav_c50efd1f743742249d4fc38a75a59c3f"
    points = np.load(run / "records" / f"{case}.depth_1.npz")["points_base"]
    replay = json.loads((run / "replay_checks.json").read_text())["cases"][case]
    x, y, z = points.T  # robot frame in metres: forward, left, up
    # Guard extents and chassis exclusion from the archived drive_safety.py.
    body_external = (abs(x) > .33) | (abs(y) > .265) | (z > .25)
    hit = (z > .10) & (z < 2) & (x > -.33) & (x < .46) & (abs(y) < .32) & body_external
    assert hit.sum() == replay["depth_checks"]["forward"]["obstacle_points"] == 11
    assert replay["initial_alignment"]["direction"] == "rotate_right"
    assert replay["initial_alignment_depth_clear"] and replay["initial_alignment_map_clear"]

    image = Image.new("RGB", (750, 500), PAPER)
    d = ImageDraw.Draw(image)

    def xy(x, y):
        return (round(367 - y * 238), round(399 - x * 238))

    for px, py, pz in points:
        u, v = xy(px, py)
        color = "#a3b4b6" if pz > .10 else "#d7d0c3"
        d.rectangle((u, v, u + 1, v + 1), fill=color)
    d.rectangle([xy(.46, .32), xy(-.33, -.32)], outline=RED, width=2)
    d.rounded_rectangle([xy(.33, .265), xy(-.33, -.265)], radius=9, fill="#454f50")
    d.text(xy(.06, 0), "ASR-01", anchor="mm", font=BOLD, fill=PAPER)
    for px, py, _ in points[hit]:
        u, v = xy(px, py)
        d.ellipse((u-4, v-4, u+4, v+4), fill=RED)
    u, v = xy(*points[hit, :2].mean(axis=0))
    d.line([(u,v),(u-36,v-45),(42,v-45)], fill=RED, width=2)
    d.text((42,v-72), "11 guard hits", font=BOLD, fill=RED)
    d.arc((367-117,399-117,367+117,399+117), 287, 348, fill=BLUE, width=5)
    d.polygon([(485,383),(472,368),(490,364)], fill=BLUE)
    d.text((497,369), "Turn right", font=BOLD, fill=BLUE)
    d.text((500,400), "Replay decision", font=FONT, fill=INK)
    d.line((28,468,147,468), fill=INK, width=3)
    d.text((28,437), "0.5 m", font=FONT, fill=INK)
    image.save(output / "depth-guard.webp", lossless=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, required=True)
    logs = parser.parse_args().source / "logs"
    output = SITE / "public/images/specialists"
    output.mkdir(parents=True, exist_ok=True)
    bottle_figures(logs, output)
    depth_figure(logs, output)
    source = Image.open(logs / "room_search_map_preview/room0.png").convert("RGB")
    source.save(output / "search-map.webp", lossless=True)
    run = logs / "bcb_v1/development_t2_bottle_conditional_place/full_voltron/t2b_terminal_verified_full_20261017_032540"
    image = Image.open(run / "video_4_last.png")
    image.crop((180, 0, 900, 330)).save(output / "bottle-placement.webp", quality=89)


if __name__ == "__main__":
    main()
