"""Build the website's selected media from the formal experiment archive."""
import argparse
import hashlib
import json
import shutil
import subprocess
from pathlib import Path

from PIL import Image

SITE = Path(__file__).resolve().parents[1]


def sha256(path):
    digest = hashlib.sha256()
    with path.open("rb") as source:
        for block in iter(lambda: source.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, required=True, help="Voltron repository root")
    parser.add_argument("--only", nargs="+", help="Rebuild selected output filenames")
    args = parser.parse_args()
    manifest_path = SITE / "docs/media-sources.json"
    manifest = json.loads(manifest_path.read_text())
    output = SITE / "public/media"
    output.mkdir(parents=True, exist_ok=True)
    for item in manifest["assets"]:
        if args.only and item["file"] not in args.only:
            continue
        source = args.source / item["source"]
        target = output / item["file"]
        if item["kind"] == "showcase":
            shutil.copyfile(source, target)
        elif item["kind"] == "image":
            x, y, width, height = item["crop"]
            with Image.open(source) as original:
                image = original.convert("RGB").crop((x, y, x + width, y + height))
                image.thumbnail((960, 720), Image.Resampling.LANCZOS)
                image.save(target, format="WEBP", quality=86, method=6)
        else:
            x, y, width, height = item["crop"]
            subprocess.run([
                "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
                "-ss", str(item["start_s"]), "-i", str(source),
                "-t", str(item["duration_s"]), "-map", "0:v:0", "-an",
                "-vf", f"crop={width}:{height}:{x}:{y},scale=in_range=auto:out_range=tv,format=yuv420p,setsar=1",
                "-c:v", "libx264", "-preset", "medium", "-crf", "24",
                "-pix_fmt", "yuv420p", "-color_range", "tv", "-movflags", "+faststart", "-map_metadata", "-1",
                str(target),
            ], check=True)
        item["source_sha256"] = sha256(source)
        item["output_sha256"] = sha256(target)
        item["bytes"] = target.stat().st_size
        print(f"{item['file']}: {item['bytes']:,} bytes", flush=True)
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")


if __name__ == "__main__":
    main()
