#!/usr/bin/env python3
"""Create smaller WebP replacements for raster images in public/.

Requires Pillow: python -m pip install Pillow
The source files are kept until the caller reviews the conversion report.
"""

import base64
import argparse
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageOps, UnidentifiedImageError


ROOT = Path(__file__).resolve().parents[1] / "public"
RASTER_EXTENSIONS = {".jpg", ".jpeg", ".png"}
SKIP_NAMES = {"apple-icon.png"}
MINIMUM_SAVING = 0.03
TEXT_EXTENSIONS = {".css", ".html", ".js", ".jsx", ".json", ".md", ".mjs", ".scss", ".ts", ".tsx"}


def read_text(path: Path) -> str:
    with path.open("r", encoding="utf-8", newline="") as stream:
        return stream.read()


def write_text(path: Path, content: str) -> None:
    with path.open("w", encoding="utf-8", newline="") as stream:
        stream.write(content)


def convert(source: Path) -> tuple[Path | None, int]:
    target = source.with_suffix(".webp")
    if (
        target.is_file()
        and target.stat().st_mtime >= source.stat().st_mtime
        and target.stat().st_size <= source.stat().st_size * (1 - MINIMUM_SAVING)
    ):
        return target, source.stat().st_size - target.stat().st_size

    source_bytes = source.read_bytes()
    source_stream = BytesIO(source_bytes)
    try:
        original = Image.open(source_stream)
    except UnidentifiedImageError:
        encoded = source_bytes.decode("ascii").strip()
        if encoded.startswith("data:image/"):
            encoded = encoded.split(",", 1)[1]
        source_stream = BytesIO(base64.b64decode(encoded, validate=True))
        original = Image.open(source_stream)

    with original:
        image = ImageOps.exif_transpose(original)
        has_alpha = "A" in image.getbands() or "transparency" in image.info
        image = image.convert("RGBA" if has_alpha else "RGB")
        options = {
            "format": "WEBP",
            "method": 6,
            "icc_profile": original.info.get("icc_profile"),
        }

        if source.suffix.lower() == ".png" and (
            has_alpha or "screenshot" in source.name.lower()
        ):
            options["lossless"] = True
        else:
            options["quality"] = 84 if source.suffix.lower() in {".jpg", ".jpeg"} else 90

        image.save(target, **options)

    saved = source.stat().st_size - target.stat().st_size
    if saved < source.stat().st_size * MINIMUM_SAVING:
        target.unlink(missing_ok=True)
        return None, 0
    return target, saved


def replace_references_and_sources(project_root: Path, replacements: list[tuple[Path, Path]]) -> None:
    text_files = [
        path
        for path in project_root.rglob("*")
        if path.is_file()
        and path.suffix.lower() in TEXT_EXTENSIONS
        and not {".git", "node_modules", "out"}.intersection(path.parts)
    ]
    service_images_file = project_root / "lib" / "service-images.ts"
    updated_references = 0

    for text_file in text_files:
        content = read_text(text_file)
        original_content = content
        for source, target in replacements:
            source_path = "/" + source.relative_to(ROOT).as_posix()
            target_path = "/" + target.relative_to(ROOT).as_posix()
            if source_path in content:
                content = content.replace(source_path, target_path)
                updated_references += 1
            if source.parent == ROOT / "images" and text_file == service_images_file:
                if source.name in content:
                    content = content.replace(source.name, target.name)
                    updated_references += 1
        if content != original_content:
            write_text(text_file, content)

    removed_sources = 0
    retained_sources = 0
    for source, target in replacements:
        remains_referenced = any(source.name in read_text(path) for path in text_files)
        if remains_referenced:
            retained_sources += 1
            print(f"KEPT_SOURCE\t{source.relative_to(ROOT).as_posix()}\tstill referenced")
            continue
        source.unlink(missing_ok=True)
        removed_sources += 1

    print(
        f"Updated {updated_references} code reference(s); removed {removed_sources} "
        f"source image(s); retained {retained_sources} source image(s) still referenced."
    )


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--replace-originals",
        action="store_true",
        help="update local public image references and remove replaced source files",
    )
    args = parser.parse_args()

    if args.replace_originals:
        replacements = []
        for source in sorted(ROOT.rglob("*")):
            if not source.is_file() or source.suffix.lower() not in RASTER_EXTENSIONS:
                continue
            target = source.with_suffix(".webp")
            if (
                target.is_file()
                and target.stat().st_size <= source.stat().st_size * (1 - MINIMUM_SAVING)
            ):
                replacements.append((source, target))
        replace_references_and_sources(ROOT.parent, replacements)
        return

    converted = 0
    skipped = 0
    saved_bytes = 0
    replacements: list[tuple[Path, Path]] = []

    for source in sorted(ROOT.rglob("*")):
        if not source.is_file() or source.suffix.lower() not in RASTER_EXTENSIONS:
            continue
        if source.name.lower() in SKIP_NAMES:
            skipped += 1
            continue

        try:
            target, saved = convert(source)
        except (OSError, ValueError, UnidentifiedImageError) as error:
            print(f"SKIPPED\t{source.relative_to(ROOT).as_posix()}\t{error}")
            skipped += 1
            continue
        if target is None:
            skipped += 1
            continue

        converted += 1
        saved_bytes += saved
        replacements.append((source, target))
        print(f"{source.relative_to(ROOT).as_posix()}\t{target.relative_to(ROOT).as_posix()}\t{saved}")

    print(
        f"Converted {converted} image(s); skipped {skipped}; "
        f"saved {saved_bytes:,} bytes from converted files."
    )


if __name__ == "__main__":
    main()
