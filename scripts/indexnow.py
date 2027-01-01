#!/usr/bin/env python3
"""Ping IndexNow with the current sitemap URLs after a production deploy."""

from __future__ import annotations

import json
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
HOST = "www.philosoflow.org"
ORIGIN = f"https://{HOST}"


def sitemap_text() -> str:
    local = DIST / "sitemap.xml"
    if local.exists():
        return local.read_text(encoding="utf-8")
    with urllib.request.urlopen(f"{ORIGIN}/sitemap.xml", timeout=30) as response:
        return response.read().decode("utf-8")


def key_value() -> str:
    for folder in (DIST, ROOT / "public"):
        keys = [p for p in folder.glob("*.txt") if len(p.stem) == 32]
        if keys:
            return keys[0].stem
    raise SystemExit("IndexNow key file missing")


def main() -> None:
    key = key_value()
    sitemap = sitemap_text()
    urls = [part.split("</loc>", 1)[0] for part in sitemap.split("<loc>")[1:]]
    payload = {
        "host": HOST,
        "key": key,
        "keyLocation": f"{ORIGIN}/{key}.txt",
        "urlList": urls[:10000],
    }
    req = urllib.request.Request(
        "https://api.indexnow.org/indexnow",
        data=json.dumps(payload).encode(),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as response:
        print(f"IndexNow {response.status} for {len(payload['urlList'])} URLs")


if __name__ == "__main__":
    main()
