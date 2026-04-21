#!/usr/bin/env python3
"""
Migrate blog posts from runllm.com/blog into Sanity CMS.

Steps:
  1. Delete all existing post / author / category / series documents in Sanity.
  2. Scrape every post from runllm.com/blog.
  3. Write raw scraped data to a temp directory.
  4. Upload authors, categories, images, and posts to Sanity.

Usage:
  SANITY_TOKEN=<write-token> python3 scripts/migrate_blog.py
"""

import os
import re
import sys
import json
import time
import uuid
import hashlib
import tempfile
import mimetypes
from pathlib import Path
from datetime import datetime, timezone
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup

# ---------------------------------------------------------------------------
# Config
# ---------------------------------------------------------------------------
PROJECT_ID = "b3uvbvvc"
DATASET = "production"
API_VERSION = "2024-01-01"
BASE_URL = f"https://{PROJECT_ID}.api.sanity.io/v{API_VERSION}"
BLOG_URL = "https://runllm.com/blog"

TOKEN = os.environ.get("SANITY_TOKEN", "")
if not TOKEN:
    sys.exit("ERROR: Set SANITY_TOKEN environment variable to a Sanity write token.")

HEADERS = {
    "Authorization": f"Bearer {TOKEN}",
    "Content-Type": "application/json",
}

SESSION = requests.Session()
SESSION.headers.update({"User-Agent": "Mozilla/5.0 (compatible; RunLLM-migrator/1.0)"})

# ---------------------------------------------------------------------------
# Helpers: Sanity REST API
# ---------------------------------------------------------------------------

def sanity_query(groq: str) -> list:
    resp = requests.get(
        f"{BASE_URL}/data/query/{DATASET}",
        params={"query": groq},
        headers=HEADERS,
        timeout=30,
    )
    resp.raise_for_status()
    return resp.json().get("result", [])


def sanity_mutate(mutations: list, return_ids: bool = False) -> dict:
    payload = {"mutations": mutations}
    if return_ids:
        payload["returnIds"] = True
    resp = requests.post(
        f"{BASE_URL}/data/mutate/{DATASET}",
        json=payload,
        headers=HEADERS,
        timeout=60,
    )
    if not resp.ok:
        print(f"  Mutation error {resp.status_code}: {resp.text[:400]}")
        resp.raise_for_status()
    return resp.json()


def upload_image_to_sanity(image_bytes: bytes, filename: str) -> str | None:
    """Upload raw image bytes; return asset _id string or None on failure."""
    mime = mimetypes.guess_type(filename)[0] or "image/jpeg"
    resp = requests.post(
        f"{BASE_URL}/assets/images/{DATASET}",
        headers={
            "Authorization": f"Bearer {TOKEN}",
            "Content-Type": mime,
        },
        params={"filename": filename},
        data=image_bytes,
        timeout=60,
    )
    if not resp.ok:
        print(f"    Image upload failed ({resp.status_code}): {resp.text[:200]}")
        return None
    return resp.json()["document"]["_id"]


# ---------------------------------------------------------------------------
# Helpers: unique keys / IDs
# ---------------------------------------------------------------------------

def make_key(seed: str = "") -> str:
    return hashlib.md5((seed + str(uuid.uuid4())).encode()).hexdigest()[:12]


def slug_from(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9\s-]", "", text)
    text = re.sub(r"[\s-]+", "-", text)
    return text.strip("-")[:96]


# ---------------------------------------------------------------------------
# Step 1: Delete existing Sanity content
# ---------------------------------------------------------------------------

def delete_all_blog_content():
    print("\n--- Step 1: Deleting existing Sanity blog content ---")
    for doc_type in ("post", "author", "category", "series"):
        ids = sanity_query(f'*[_type == "{doc_type}"]._id')
        if not ids:
            print(f"  No {doc_type} documents to delete.")
            continue
        # Sanity allows max 200 mutations per request
        for chunk_start in range(0, len(ids), 200):
            chunk = ids[chunk_start : chunk_start + 200]
            mutations = [{"delete": {"id": _id}} for _id in chunk]
            sanity_mutate(mutations)
        print(f"  Deleted {len(ids)} {doc_type} document(s).")


# ---------------------------------------------------------------------------
# Step 2: Scrape runllm.com/blog
# ---------------------------------------------------------------------------

def fetch_soup(url: str) -> BeautifulSoup:
    resp = SESSION.get(url, timeout=30)
    resp.raise_for_status()
    return BeautifulSoup(resp.text, "html.parser")


def get_post_links() -> list[dict]:
    """
    Use a headless browser to click 'Load More' until exhausted,
    then collect all /blog/<slug> links.
    """
    from playwright.sync_api import sync_playwright

    print(f"\n--- Step 2a: Fetching blog index (headless) from {BLOG_URL} ---")

    links = []
    seen = set()

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto(BLOG_URL, wait_until="networkidle", timeout=30000)

        round_num = 0
        while True:
            # Click any visible "Load More" / "load more" button
            btn = page.locator(
                "button:has-text('Load more'), button:has-text('Load More'), "
                "a:has-text('Load more'), a:has-text('Load More')"
            ).first
            if not btn.is_visible():
                break
            round_num += 1
            print(f"  Clicking 'Load More' (round {round_num})…")
            btn.click()
            page.wait_for_load_state("networkidle", timeout=10000)
            time.sleep(0.5)

        html = page.content()
        browser.close()

    soup = BeautifulSoup(html, "html.parser")
    for a in soup.find_all("a", href=True):
        href = a["href"]
        if re.match(r"^/blog/[^/]+/?$", href) or re.match(r"^https://runllm\.com/blog/[^/]+/?$", href):
            full_url = urljoin("https://runllm.com", href).rstrip("/")
            slug = full_url.rstrip("/").split("/")[-1]
            if slug not in seen and slug != "blog":
                seen.add(slug)
                links.append({"url": full_url, "slug": slug})

    print(f"  Found {len(links)} post link(s) after {round_num} 'Load More' click(s).")
    return links


def download_image(url: str, tmp_dir: Path) -> tuple[bytes | None, str]:
    """Download an image URL; return (bytes, filename)."""
    if not url:
        return None, ""
    try:
        parsed = urlparse(url)
        filename = Path(parsed.path).name or "image.jpg"
        resp = SESSION.get(url, timeout=30)
        resp.raise_for_status()
        return resp.content, filename
    except Exception as e:
        print(f"    Could not download image {url}: {e}")
        return None, ""


def html_to_portable_text(element) -> list:
    """
    Convert a BeautifulSoup element's children into a Sanity Portable Text array.
    Handles: p, h2-h4, ul/ol, blockquote, pre/code, img.
    """
    blocks = []

    def make_span(text: str, marks: list = None) -> dict:
        return {"_type": "span", "_key": make_key(text), "text": text, "marks": marks or []}

    def inline_children(el) -> list:
        """Convert inline HTML into spans with marks."""
        children = []
        for child in el.children:
            if isinstance(child, str):
                if child.strip() or child == " ":
                    children.append(make_span(child))
            elif child.name in ("strong", "b"):
                text = child.get_text()
                if text:
                    children.append(make_span(text, ["strong"]))
            elif child.name in ("em", "i"):
                text = child.get_text()
                if text:
                    children.append(make_span(text, ["em"]))
            elif child.name in ("code",):
                text = child.get_text()
                if text:
                    children.append(make_span(text, ["code"]))
            elif child.name == "a":
                text = child.get_text()
                href = child.get("href", "")
                mark_key = make_key(href)
                if text:
                    children.append({
                        "_type": "span",
                        "_key": make_key(text),
                        "text": text,
                        "marks": [mark_key],
                    })
                # Return the link def alongside children — caller merges
                children.append({"__linkDef__": {"_key": mark_key, "_type": "link", "href": href}})
            else:
                # Recurse into unknown inline elements
                text = child.get_text()
                if text.strip():
                    children.append(make_span(text))
        return children

    def make_block(style: str, el) -> dict:
        raw = inline_children(el)
        spans = [c for c in raw if "__linkDef__" not in c]
        link_defs = [c["__linkDef__"] for c in raw if "__linkDef__" in c]
        return {
            "_type": "block",
            "_key": make_key(style),
            "style": style,
            "markDefs": link_defs,
            "children": spans if spans else [make_span("")],
        }

    for child in element.children:
        if isinstance(child, str):
            text = child.strip()
            if text:
                blocks.append({
                    "_type": "block",
                    "_key": make_key(text),
                    "style": "normal",
                    "markDefs": [],
                    "children": [make_span(text)],
                })
            continue

        tag = getattr(child, "name", None)
        if not tag:
            continue

        if tag == "p":
            text = child.get_text(strip=True)
            if text:
                blocks.append(make_block("normal", child))

        elif tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            style = tag if tag != "h1" else "h2"  # map h1 -> h2 in body
            text = child.get_text(strip=True)
            if text:
                blocks.append(make_block(style, child))

        elif tag in ("ul", "ol"):
            list_type = "bullet" if tag == "ul" else "number"
            for li in child.find_all("li", recursive=False):
                raw = inline_children(li)
                spans = [c for c in raw if "__linkDef__" not in c]
                link_defs = [c["__linkDef__"] for c in raw if "__linkDef__" in c]
                text = li.get_text(strip=True)
                if text:
                    blocks.append({
                        "_type": "block",
                        "_key": make_key(text),
                        "style": "normal",
                        "listItem": list_type,
                        "level": 1,
                        "markDefs": link_defs,
                        "children": spans if spans else [make_span(text)],
                    })

        elif tag == "blockquote":
            text = child.get_text(strip=True)
            if text:
                blocks.append({
                    "_type": "block",
                    "_key": make_key(text),
                    "style": "blockquote",
                    "markDefs": [],
                    "children": [make_span(text)],
                })

        elif tag == "pre":
            code_el = child.find("code")
            code_text = (code_el or child).get_text()
            # Detect language from class like "language-python"
            lang = "text"
            classes = (code_el or child).get("class", [])
            for cls in classes:
                m = re.match(r"language-(\w+)", cls)
                if m:
                    lang = m.group(1)
                    break
            if code_text.strip():
                blocks.append({
                    "_type": "code",
                    "_key": make_key(code_text[:20]),
                    "language": lang,
                    "code": code_text,
                })

        elif tag == "img":
            # Inline images are handled separately after upload; store placeholder
            src = child.get("src", "")
            alt = child.get("alt", "")
            if src:
                blocks.append({
                    "_type": "__pendingImage__",
                    "_key": make_key(src),
                    "src": src,
                    "alt": alt,
                })

        elif tag in ("div", "section", "article", "figure"):
            # Recurse into container elements
            blocks.extend(html_to_portable_text(child))

        elif tag == "figcaption":
            pass  # handled with figure/img

    return blocks


def wayback_date(url: str) -> str | None:
    """Return ISO date string from Wayback Machine CDX (first-seen proxy for pub date)."""
    try:
        slug = url.rstrip("/").split("/")[-1]
        cdx_url = (
            "http://web.archive.org/cdx/search/cdx"
            f"?url={url}&output=json&fl=timestamp&limit=1&filter=statuscode:200"
        )
        resp = requests.get(cdx_url, timeout=15)
        rows = resp.json()
        if len(rows) > 1:  # row 0 is header
            ts = rows[1][0]  # e.g. "20240315123045"
            dt = datetime(int(ts[:4]), int(ts[4:6]), int(ts[6:8]), tzinfo=timezone.utc)
            return dt.isoformat()
    except Exception:
        pass
    return None


def scrape_post(url: str, tmp_dir: Path) -> dict | None:
    """Scrape a single blog post; return raw post dict or None."""
    print(f"  Scraping: {url}")
    try:
        soup = fetch_soup(url)
    except Exception as e:
        print(f"    Failed to fetch: {e}")
        return None

    slug = url.rstrip("/").split("/")[-1]

    # --- Hero section: title, subtitle (excerpt), author ---
    # runllm.com structure:
    #   .blog-template-hero
    #     h1.h2-2025          → title
    #     .paragraph-s.text-center.margin-12  → subtitle / excerpt
    #     .flex-horizontal-center.gap-4 > div:nth(1)  → author name
    hero = soup.select_one(".blog-template-hero")

    title = ""
    if hero:
        h1 = hero.select_one("h1")
        title = h1.get_text(strip=True) if h1 else ""
    if not title:
        title = soup.title.get_text(strip=True) if soup.title else slug

    subtitle = ""
    if hero:
        # The subtitle div has text-center + margin-12 classes
        sub_el = hero.select_one(".text-center.margin-12, .paragraph-s.text-center")
        if sub_el:
            subtitle = sub_el.get_text(strip=True)

    author_name = ""
    if hero:
        byline = hero.select_one(".flex-horizontal-center")
        if byline:
            # Children: ["by" div, author-name div] — grab the last non-empty one
            divs = [d.get_text(strip=True) for d in byline.find_all("div", recursive=False)]
            names = [t for t in divs if t and t.lower() != "by"]
            author_name = names[0] if names else ""

    # --- Published date via Wayback Machine ---
    pub_date = wayback_date(url)
    if pub_date:
        print(f"    Date (Wayback): {pub_date[:10]}")
    else:
        print(f"    Date: not found")

    # --- Excerpt: prefer subtitle, fall back to meta description ---
    excerpt = subtitle
    if not excerpt:
        meta_desc = soup.find("meta", attrs={"name": "description"})
        if meta_desc:
            excerpt = meta_desc.get("content", "")
    if not excerpt:
        og_desc = soup.find("meta", attrs={"property": "og:description"})
        if og_desc:
            excerpt = og_desc.get("content", "")

    # --- Main image: OG image is most reliable ---
    main_image_url = ""
    og_img = soup.find("meta", attrs={"property": "og:image"})
    if og_img:
        main_image_url = og_img.get("content", "")
    if not main_image_url:
        cover = soup.select_one(".blog-template-main-image img, .cover-image")
        if cover:
            main_image_url = urljoin(url, cover.get("src", ""))

    # --- Body: use only .blog-rich-text to avoid hero/nav noise ---
    body_html = soup.select_one(".blog-rich-text, .w-richtext")
    body_blocks = html_to_portable_text(body_html) if body_html else []

    # --- Category (not present on runllm.com, skip) ---
    category_name = ""
    author_role = ""

    # --- Collect inline image URLs from body ---
    inline_images = [b for b in body_blocks if b.get("_type") == "__pendingImage__"]

    post = {
        "url": url,
        "slug": slug,
        "title": title,
        "excerpt": excerpt[:300] if excerpt else "",
        "publishedAt": pub_date,
        "author_name": author_name or "RunLLM Team",
        "author_role": author_role,
        "category_name": category_name,
        "main_image_url": main_image_url,
        "body_blocks": body_blocks,
        "inline_image_urls": [img["src"] for img in inline_images],
    }

    # Save raw to tmp
    out_path = tmp_dir / f"{slug}.json"
    out_path.write_text(json.dumps(post, indent=2, default=str))
    print(f"    Saved raw data → {out_path}")

    # Download main image
    if main_image_url:
        img_bytes, img_filename = download_image(main_image_url, tmp_dir)
        if img_bytes:
            img_path = tmp_dir / f"{slug}_cover_{img_filename}"
            img_path.write_bytes(img_bytes)
            post["main_image_local"] = str(img_path)
            post["main_image_filename"] = img_filename

    # Download inline images
    post["inline_image_local"] = {}
    for img_url in post["inline_image_urls"]:
        img_bytes, img_filename = download_image(urljoin(url, img_url), tmp_dir)
        if img_bytes:
            safe_name = re.sub(r"[^a-zA-Z0-9._-]", "_", urlparse(img_url).path.split("/")[-1]) or "img.jpg"
            img_path = tmp_dir / f"{slug}_inline_{safe_name}"
            img_path.write_bytes(img_bytes)
            post["inline_image_local"][img_url] = {
                "path": str(img_path),
                "filename": img_filename or safe_name,
            }

    time.sleep(0.5)  # polite crawl delay
    return post


# ---------------------------------------------------------------------------
# Step 4: Upload to Sanity
# ---------------------------------------------------------------------------

def ensure_author(name: str, role: str, author_cache: dict) -> str:
    """Create author doc if not yet seen; return _id."""
    if name in author_cache:
        return author_cache[name]
    _id = f"author-{slug_from(name)}"
    sanity_mutate([{
        "createOrReplace": {
            "_id": _id,
            "_type": "author",
            "name": name,
            "slug": {"_type": "slug", "current": slug_from(name)},
            "role": role or "",
            "isEmployee": True,
        }
    }])
    author_cache[name] = _id
    print(f"  Created author: {name} ({_id})")
    return _id


def ensure_category(name: str, cat_cache: dict) -> str | None:
    """Create category doc if not yet seen; return _id."""
    if not name:
        return None
    if name in cat_cache:
        return cat_cache[name]
    _id = f"category-{slug_from(name)}"
    sanity_mutate([{
        "createOrReplace": {
            "_id": _id,
            "_type": "category",
            "title": name,
            "slug": {"_type": "slug", "current": slug_from(name)},
        }
    }])
    cat_cache[name] = _id
    print(f"  Created category: {name} ({_id})")
    return _id


def resolve_inline_images(body_blocks: list, inline_map: dict) -> list:
    """Replace __pendingImage__ blocks with real Sanity image refs."""
    resolved = []
    for block in body_blocks:
        if block.get("_type") == "__pendingImage__":
            src = block["src"]
            if src in inline_map:
                resolved.append({
                    "_type": "image",
                    "_key": block["_key"],
                    "asset": {"_type": "reference", "_ref": inline_map[src]},
                    "alt": block.get("alt", ""),
                })
            # else: skip unresolved images
        else:
            resolved.append(block)
    return resolved


def upload_post(post: dict, author_cache: dict, cat_cache: dict) -> bool:
    print(f"\n  Uploading: {post['title']}")

    # Author
    author_id = ensure_author(post["author_name"], post.get("author_role", ""), author_cache)

    # Category
    cat_id = ensure_category(post.get("category_name", ""), cat_cache)

    # Main image
    main_image_ref = None
    if post.get("main_image_local"):
        img_bytes = Path(post["main_image_local"]).read_bytes()
        asset_id = upload_image_to_sanity(img_bytes, post.get("main_image_filename", "cover.jpg"))
        if asset_id:
            main_image_ref = {
                "_type": "image",
                "asset": {"_type": "reference", "_ref": asset_id},
                "alt": post["title"],
            }
            print(f"    Main image uploaded: {asset_id}")

    # Inline images
    inline_asset_map: dict[str, str] = {}
    for orig_url, local_info in post.get("inline_image_local", {}).items():
        img_bytes = Path(local_info["path"]).read_bytes()
        asset_id = upload_image_to_sanity(img_bytes, local_info["filename"])
        if asset_id:
            inline_asset_map[orig_url] = asset_id

    # Resolve pending images in body
    body = resolve_inline_images(post.get("body_blocks", []), inline_asset_map)

    # Build post document
    doc = {
        "_id": f"post-{slug_from(post['slug'])}",
        "_type": "post",
        "title": post["title"],
        "slug": {"_type": "slug", "current": post["slug"]},
        "status": "published",
        "author": {"_type": "reference", "_ref": author_id},
        "body": body,
    }
    if post.get("excerpt"):
        doc["excerpt"] = post["excerpt"]
    if post.get("publishedAt"):
        doc["publishedAt"] = post["publishedAt"]
    if main_image_ref:
        doc["mainImage"] = main_image_ref
    if cat_id:
        doc["category"] = {"_type": "reference", "_ref": cat_id}

    sanity_mutate([{"createOrReplace": doc}])
    print(f"    Created post document: {doc['_id']}")
    return True


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main():
    tmp_dir = Path(tempfile.mkdtemp(prefix="runllm_blog_"))
    print(f"Temp directory: {tmp_dir}")

    # Step 1: Clear existing data
    delete_all_blog_content()

    # Step 2: Discover post URLs
    post_links = get_post_links()
    if not post_links:
        print("No post links found — double-check the scraper selectors for runllm.com/blog.")
        return

    # Step 3: Scrape each post
    print(f"\n--- Step 3: Scraping {len(post_links)} post(s) ---")
    posts = []
    for link in post_links:
        post = scrape_post(link["url"], tmp_dir)
        if post:
            posts.append(post)

    print(f"\n  Scraped {len(posts)} post(s) successfully.")

    # Save full manifest
    manifest_path = tmp_dir / "_manifest.json"
    manifest_path.write_text(json.dumps(posts, indent=2, default=str))
    print(f"  Manifest: {manifest_path}")

    # Step 4: Upload to Sanity
    print(f"\n--- Step 4: Uploading {len(posts)} post(s) to Sanity ---")
    author_cache: dict[str, str] = {}
    cat_cache: dict[str, str] = {}
    success = 0
    for post in posts:
        try:
            if upload_post(post, author_cache, cat_cache):
                success += 1
        except Exception as e:
            print(f"  ERROR uploading {post.get('slug')}: {e}")

    print(f"\n=== Done: {success}/{len(posts)} posts uploaded ===")
    print(f"Temp files at: {tmp_dir}")


if __name__ == "__main__":
    main()
