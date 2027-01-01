#!/usr/bin/env python3
"""Write unique Open Graph cards for Philosoflow pages."""

from __future__ import annotations

import html
import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
OG_DIR = DIST / "og"
ORIGIN = "https://www.philosoflow.org"
W, H = 1200, 630


def font(size: int):
    for candidate in (
        "/System/Library/Fonts/Supplemental/Georgia.ttf",
        "/Library/Fonts/Georgia.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf",
    ):
        if Path(candidate).exists():
            return ImageFont.truetype(candidate, size)
    return ImageFont.load_default()


def wrap(draw, text, face, width):
    words = text.split()
    lines, current = [], ""
    for word in words:
        trial = word if not current else f"{current} {word}"
        if draw.textlength(trial, font=face) <= width:
            current = trial
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines[:4]


def card(title: str, subtitle: str, dest: Path) -> None:
    img = Image.new("RGB", (W, H), "#faf6eb")
    draw = ImageDraw.Draw(img)
    draw.rectangle((0, 0, 28, H), fill="#8c3b2a")
    draw.rectangle((0, H - 18, W, H), fill="#8c3b2a")
    title_font, sub_font, brand_font = font(60), font(30), font(28)
    y = 150
    for line in wrap(draw, title, title_font, 1040):
        draw.text((80, y), line, fill="#302c26", font=title_font)
        y += 74
    y += 10
    for line in wrap(draw, subtitle, sub_font, 1040)[:2]:
        draw.text((80, y), line, fill="#5c5348", font=sub_font)
        y += 40
    draw.text((80, 540), "Philosoflow", fill="#8c3b2a", font=brand_font)
    dest.parent.mkdir(parents=True, exist_ok=True)
    img.save(dest, "JPEG", quality=72, optimize=True)


def page_meta(path: Path) -> tuple[str, str]:
    text = path.read_text(encoding="utf-8")
    title = re.search(r"<title>(.*?)</title>", text, re.S)
    desc = re.search(r'<meta name="description" content="(.*?)"', text)
    raw_title = html.unescape(title.group(1) if title else "Philosoflow")
    raw_desc = html.unescape(desc.group(1) if desc else "Maps and timelines of philosophy")
    return raw_title.replace(" | Philosoflow", "").replace(" — Philosoflow", ""), raw_desc


def og_name(rel: str) -> str:
    if rel == "index.html":
        return "home.jpg"
    return rel.replace("/index.html", "").replace("/", "-") + ".jpg"


def rewrite(path: Path, image_url: str) -> None:
    text = path.read_text(encoding="utf-8")
    text = re.sub(r'(<meta property="og:image" content=")[^"]+(">)', rf"\1{image_url}\2", text, count=1)
    path.write_text(text, encoding="utf-8")


def main() -> None:
    pages = [DIST / "index.html", *sorted(DIST.glob("*/index.html")), *sorted(DIST.glob("*/*/index.html"))]
    count = 0
    for page in pages:
        if not page.exists():
            continue
        rel = str(page.relative_to(DIST))
        essay_pages = {
            "thinkers/plato/index.html",
            "thinkers/aristotle/index.html",
            "thinkers/socrates/index.html",
            "thinkers/augustine-of-hippo/index.html",
            "thinkers/thomas-aquinas/index.html",
            "thinkers/immanuel-kant/index.html",
            "thinkers/david-hume/index.html",
            "thinkers/confucius/index.html",
            "thinkers/laozi/index.html",
            "thinkers/friedrich-nietzsche/index.html",
            "thinkers/rene-descartes/index.html",
            "thinkers/karl-marx/index.html",
            "thinkers/mary-wollstonecraft/index.html",
            "thinkers/maimonides/index.html",
            "thinkers/averroes/index.html",
            "thinkers/gautama-buddha/index.html",
            "thinkers/nagarjuna/index.html",
            "thinkers/simone-weil/index.html",
            "thinkers/hannah-arendt/index.html",
            "thinkers/john-locke/index.html",
            "thinkers/baruch-spinoza/index.html",
            "thinkers/jean-jacques-rousseau/index.html",
            "thinkers/avicenna/index.html",
        }
        if rel not in essay_pages and rel not in {
            "index.html",
            "about/index.html",
            "thinkers/index.html",
        }:
            continue
        title, desc = page_meta(page)
        image_name = og_name(rel)
        card(title, desc, OG_DIR / image_name)
        rewrite(page, f"{ORIGIN}/og/{image_name}")
        count += 1
    print(f"Wrote Open Graph cards for {count} pages")


if __name__ == "__main__":
    main()
