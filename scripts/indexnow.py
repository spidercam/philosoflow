#!/usr/bin/env python3
"""Ping IndexNow with the current sitemap URLs after a production deploy."""

from __future__ import annotations

import json
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
HOST = "www.philosoflow.org"
ORIGIN = f"https://{HOST}"
USER_AGENT = "Mozilla/5.0 (compatible; IndexNow; +https://www.bing.com/indexnow)"


def fetch(url: str, timeout: int = 30) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as response:
        return response.read()


def sitemap_text() -> str:
    local = DIST / "sitemap.xml"
    if local.exists():
        return local.read_text(encoding="utf-8")
    return fetch(f"{ORIGIN}/sitemap.xml").decode("utf-8")


def key_value() -> str:
    for folder in (DIST, ROOT / "public"):
        keys = [p for p in folder.glob("*.txt") if len(p.stem) == 32]
        if keys:
            return keys[0].stem
    raise SystemExit("IndexNow key file missing")


def wait_for_key(key: str) -> None:
    url = f"{ORIGIN}/{key}.txt"
    last_error: Exception | None = None
    for attempt in range(8):
        try:
            if fetch(url, timeout=15).decode().strip() == key:
                return
        except (urllib.error.URLError, TimeoutError) as error:
            last_error = error
        time.sleep(2 + attempt)
    raise SystemExit(f"IndexNow key file not reachable at {url}: {last_error}")


def submit(payload: dict) -> int:
    req = urllib.request.Request(
        "https://api.indexnow.org/indexnow",
        data=json.dumps(payload).encode(),
        headers={
            "Content-Type": "application/json; charset=utf-8",
            "User-Agent": USER_AGENT,
        },
        method="POST",
    )
    last_error: Exception | None = None
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=30) as response:
                return response.status
        except urllib.error.HTTPError as error:
            last_error = error
            if error.code not in {403, 429, 500, 502, 503}:
                raise
            time.sleep(2 + attempt)
    raise SystemExit(f"IndexNow failed after retries: {last_error}")


def main() -> None:
    key = key_value()
    wait_for_key(key)
    sitemap = sitemap_text()
    urls = [part.split("</loc>", 1)[0] for part in sitemap.split("<loc>")[1:]]
    payload = {
        "host": HOST,
        "key": key,
        "keyLocation": f"{ORIGIN}/{key}.txt",
        "urlList": urls[:10000],
    }
    status = submit(payload)
    print(f"IndexNow {status} for {len(payload['urlList'])} URLs")


if __name__ == "__main__":
    main()
