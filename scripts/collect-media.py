#!/usr/bin/env python3
"""
Collect, verify, and optimize all media assets for Dr. Motika Abhishek &
Abhishek Dental Care & Poly Clinic (Next.js 15 project).

Outputs:
  - public/images/brand/*
  - public/images/doctor/*
  - public/images/camps/*
  - public/images/clinic/* (if clean unwatermarked public photos are available)
  - public/images/stock/* (sunlit White & Royal-Blue architectural fallback photos)
  - public/videos/patient-thank-you.mp4 (only if publicly accessible <= 15 MB)
  - public/videos/patient-thank-you-poster.webp
  - src/app/icon.png (64x64)
  - public/favicon.ico (32x32 + 16x16)
  - prints a JSON summary to stdout for media-manifest.ts generation
"""

from __future__ import annotations

import hashlib
import io
import json
import os
import shutil
import sys
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

from PIL import Image, ImageOps

PROJECT_ROOT = Path("/home/antigravity/abhishek-dental-care-next")
PUBLIC_DIR = PROJECT_ROOT / "public"
IMAGES_DIR = PUBLIC_DIR / "images"
VIDEOS_DIR = PUBLIC_DIR / "videos"
SRC_APP_DIR = PROJECT_ROOT / "src" / "app"
SRC_DATA_DIR = PROJECT_ROOT / "src" / "data"

REF_BASE = "https://abhi-sir.annaldeshrohitkumar.workers.dev"

USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)

# (key, local_rel_path_under_public_images, remote_path, alt_text)
REFERENCE_ASSETS: list[tuple[str, str, str, str]] = [
    (
        "logo",
        "brand/logo.webp",
        "/images/brand/logo.webp",
        "Abhishek Dental Care and Health Foundation emblem logo",
    ),
    (
        "logoWhite",
        "brand/logo-white.png",
        "/images/brand/logo-white.png",
        "Abhishek Dental Care white monogram logo for dark surfaces",
    ),
    (
        "drPortrait",
        "doctor/dr-abhishek.webp",
        "/images/fast/dr-abhishek.webp",
        "Dr. Motika Abhishek (BDS, MPH), Dental Surgeon and Public Health Practitioner in Hyderabad",
    ),
    (
        "heroAward",
        "doctor/hero-award.webp",
        "/images/fast/hero-1-award.webp",
        "Dr. Motika Abhishek receiving public health recognition award on stage",
    ),
    (
        "guinnessCertificate",
        "doctor/guinness-certificate.webp",
        "/images/fast/guinness-certificate.webp",
        "Official Guinness World Records participation certificate awarded to Dr. Motika Abhishek on February 3, 2019",
    ),
    (
        "policeHonor",
        "doctor/police-honor.webp",
        "/images/fast/police-honor.webp",
        "Dr. Motika Abhishek honored by police leadership for community health and frontline service",
    ),
    (
        "graceCancer",
        "doctor/grace-cancer-foundation.webp",
        "/images/fast/grace-cancer-foundation.webp",
        "Dr. Motika Abhishek with Grace Cancer Foundation leadership collaborating on community cancer and dental screening",
    ),
    (
        "wcwoBanner",
        "camps/wcwo-banner.webp",
        "/images/fast/wcwo-banner.webp",
        "World Care Welfare Organisation (WCWO) free community medical camp banner and outreach team",
    ),
    (
        "adcSmilesGirl",
        "camps/adc-smiles-girl.webp",
        "/images/fast/adc-smiles-girl.webp",
        "Smiling schoolgirl participating in an ADC Smiles free oral hygiene and dental check-up camp",
    ),
    (
        "adcSmilesTeaching",
        "camps/adc-smiles-teaching.webp",
        "/images/fast/adc-smiles-teaching.webp",
        "Dr. Motika Abhishek teaching proper brushing technique to schoolchildren during an ADC Smiles camp",
    ),
    (
        "adcSmilesHappyGirl",
        "camps/adc-smiles-happy-girl.webp",
        "/images/fast/adc-smiles-happy-girl.webp",
        "Young student smiling after receiving a free dental screening and toothbrush kit at an ADC Smiles drive",
    ),
    (
        "schoolCampWide",
        "camps/school-camp-wide.webp",
        "/images/fast/school-camp-wide.webp",
        "Wide view of students lined up for a free school dental screening camp organized by Dr. Motika Abhishek",
    ),
    (
        "schoolGirlsClass",
        "camps/school-girls-class.webp",
        "/images/fast/school-girls-class.webp",
        "Classroom of schoolgirls learning preventive oral health habits during a free ADC Smiles awareness session",
    ),
    (
        "immUpTeam",
        "camps/imm-up-team.webp",
        "/images/fast/imm-up-team.webp",
        "Medical volunteers and Dr. Motika Abhishek during cross-state community health outreach in Uttar Pradesh",
    ),
    (
        "frontlinePpe",
        "camps/frontline-ppe.webp",
        "/images/fast/frontline-ppe.webp",
        "Dr. Motika Abhishek and frontline medical team in full PPE delivering community healthcare during emergency outreach",
    ),
    (
        "outreachElders",
        "camps/outreach-elders.webp",
        "/images/fast/outreach-elders.webp",
        "Dr. Motika Abhishek providing compassionate free dental and general health check-ups to elderly community members",
    ),
    (
        "campRelief",
        "camps/camp-relief.webp",
        "/images/fast/camp-relief.webp",
        "Community relief and free medical aid distribution camp led by Dr. Motika Abhishek and volunteers",
    ),
    (
        "spectsDistribution",
        "camps/spects-distribution.webp",
        "/images/fast/spects-distribution.webp",
        "Free reading spectacles distribution for senior citizens during a World Care Welfare Organisation health camp",
    ),
    (
        "heroBpCare",
        "camps/hero-bp-care.webp",
        "/images/fast/hero-2-bp-care.webp",
        "Blood pressure and vital signs screening provided free of cost at a community poly clinic health camp",
    ),
    (
        "heroChildCheckup",
        "camps/hero-child-checkup.webp",
        "/images/fast/hero-3-child-checkup.webp",
        "Gentle dental examination of a child during a free preventive oral health screening camp",
    ),
]

PUBLIC_LISTING_URLS = [
    (
        "justdial",
        "https://www.justdial.com/Hyderabad/Abhishek-Dental-Care-Opposite-Mnr-Restraunt-Musheerabad/040PXX40-XX40-170321191530-S5S9_BZDET/photos",
    ),
    ("kivihealth", "https://kivihealth.com/m-abhishek"),
    (
        "ekacare",
        "https://www.eka.care/doctor/dr-motika-abhishek-dentist-hyderabad",
    ),
]

BOT_CHECK_MARKERS = (
    "captcha",
    "verify you are human",
    "access denied",
    "cloudflare",
    "turnstile",
    "attention required",
    "are you a robot",
    "unusual traffic",
    "just a moment",
    "checking your browser",
    "akamai",
    "perimeterx",
)

PATIENT_VIDEO_SHORTLINK = "https://maps.app.goo.gl/C1UdzFgVA9pRJmeZ8"
MAX_VIDEO_BYTES = 15 * 1024 * 1024


def ensure_dirs() -> None:
    for sub in ("brand", "doctor", "camps", "clinic", "stock"):
        (IMAGES_DIR / sub).mkdir(parents=True, exist_ok=True)
    VIDEOS_DIR.mkdir(parents=True, exist_ok=True)
    SRC_APP_DIR.mkdir(parents=True, exist_ok=True)
    SRC_DATA_DIR.mkdir(parents=True, exist_ok=True)


def http_get(url: str, timeout: int = 30, headers: dict[str, str] | None = None) -> bytes:
    req_headers = {"User-Agent": USER_AGENT, "Accept": "*/*"}
    if headers:
        req_headers.update(headers)
    req = urllib.request.Request(url, headers=req_headers)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def get_image_dimensions(path: Path) -> tuple[int, int]:
    with Image.open(path) as img:
        img = ImageOps.exif_transpose(img)
        return img.width, img.height


def generate_favicons(logo_path: Path) -> dict[str, Any]:
    with Image.open(logo_path) as img:
        img = ImageOps.exif_transpose(img).convert("RGBA")
        # Pad into a clean square preserving aspect ratio
        max_dim = max(img.width, img.height)
        square = Image.new("RGBA", (max_dim, max_dim), (255, 255, 255, 0))
        offset = ((max_dim - img.width) // 2, (max_dim - img.height) // 2)
        square.paste(img, offset, img)

        icon_64 = square.resize((64, 64), Image.Resampling.LANCZOS)
        icon_png_path = SRC_APP_DIR / "icon.png"
        icon_64.save(icon_png_path, format="PNG", optimize=True)

        favicon_ico_path = PUBLIC_DIR / "favicon.ico"
        square.save(
            favicon_ico_path,
            format="ICO",
            sizes=[(32, 32), (16, 16)],
        )

    return {
        "icon_png": str(icon_png_path),
        "icon_png_bytes": icon_png_path.stat().st_size,
        "favicon_ico": str(favicon_ico_path),
        "favicon_ico_bytes": favicon_ico_path.stat().st_size,
    }


def download_reference_assets() -> dict[str, dict[str, Any]]:
    results: dict[str, dict[str, Any]] = {}
    for key, rel_path, remote_path, alt in REFERENCE_ASSETS:
        url = f"{REF_BASE}{remote_path}"
        dest = IMAGES_DIR / rel_path
        raw = http_get(url)
        # Verify valid image
        with Image.open(io.BytesIO(raw)) as img:
            img.verify()
        dest.write_bytes(raw)
        w, h = get_image_dimensions(dest)
        results[key] = {
            "src": f"/images/{rel_path}",
            "width": w,
            "height": h,
            "alt": alt,
            "bytes": dest.stat().st_size,
            "source": url,
        }
    return results


def optimize_stock_images(stock_sources: list[tuple[str, Path, tuple[int, int] | None, str]]) -> dict[str, dict[str, Any]]:
    """
    Convert high-res architectural clinic fallback images into optimized WebP <= 90 KB.
    stock_sources: list of (dest_name, src_path, target_aspect_wh_or_None, alt)
    """
    out: dict[str, dict[str, Any]] = {}
    for dest_name, src_path, target_size, alt in stock_sources:
        if not src_path.exists():
            continue
        dest = IMAGES_DIR / "stock" / dest_name
        with Image.open(src_path) as img:
            img = ImageOps.exif_transpose(img).convert("RGB")
            if target_size:
                img = ImageOps.fit(img, target_size, method=Image.Resampling.LANCZOS)
            # Compress iteratively to stay <= 90 KB while maintaining sharp quality
            quality = 84
            best_bytes: bytes | None = None
            while quality >= 55:
                buf = io.BytesIO()
                img.save(buf, format="WEBP", quality=quality, method=6)
                data = buf.getvalue()
                best_bytes = data
                if len(data) <= 90 * 1024:
                    break
                quality -= 4
            assert best_bytes is not None
            dest.write_bytes(best_bytes)
            w, h = img.width, img.height
            out[dest_name] = {
                "src": f"/images/stock/{dest_name}",
                "width": w,
                "height": h,
                "alt": alt,
                "bytes": len(best_bytes),
                "quality": quality,
            }
    return out


def is_bot_blocked(title: str, body_text: str, status: int | None) -> str | None:
    if status in (403, 429, 503):
        return f"HTTP {status}"
    haystack = f"{title}\n{body_text[:2000]}".lower()
    for marker in BOT_CHECK_MARKERS:
        if marker in haystack:
            return f"marker:{marker}"
    return None


def scrape_public_clinic_photos() -> tuple[list[dict[str, Any]], dict[str, str]]:
    """
    Try fetching genuine, unwatermarked clinic photos (>= 300px wide) from public listings.
    Strictly respects bot checks / CAPTCHAs — stops immediately on any challenge.
    """
    from playwright.sync_api import sync_playwright

    saved: list[dict[str, Any]] = []
    notes: dict[str, str] = {}
    seen_hashes: set[str] = set()

    skip_url_substrings = (
        "logo",
        "icon",
        "favicon",
        "sprite",
        "avatar",
        "placeholder",
        "banner-ad",
        "googleplay",
        "appstore",
        "badge",
        "star",
        "svg",
        "watermark",
        "jd_logo",
        "justdial.com/images",
        "akam.cdn.jdmagicbox.com/images/icontent",
    )

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            user_agent=USER_AGENT,
            viewport={"width": 1280, "height": 900},
            locale="en-IN",
        )

        for site_name, url in PUBLIC_LISTING_URLS:
            page = context.new_page()
            try:
                resp = page.goto(url, wait_until="domcontentloaded", timeout=25000)
                status = resp.status if resp else None
                page.wait_for_timeout(2500)
                title = page.title() or ""
                try:
                    body_text = page.inner_text("body")[:2500]
                except Exception:
                    body_text = ""

                block_reason = is_bot_blocked(title, body_text, status)
                if block_reason:
                    notes[site_name] = f"Blocked/skipped cleanly ({block_reason})"
                    page.close()
                    continue

                # Gather candidate image URLs from DOM
                img_urls: list[str] = page.evaluate(
                    """() => {
                        const urls = new Set();
                        for (const img of document.querySelectorAll('img')) {
                            const candidates = [
                                img.currentSrc,
                                img.src,
                                img.getAttribute('data-src'),
                                img.getAttribute('data-original'),
                                img.getAttribute('data-lazy-src'),
                            ];
                            for (const c of candidates) {
                                if (c && /^https?:\\/\\//i.test(c)) {
                                    urls.add(c);
                                }
                            }
                        }
                        return Array.from(urls);
                    }"""
                )

                site_count = 0
                for img_url in img_urls:
                    low = img_url.lower()
                    if any(s in low for s in skip_url_substrings):
                        continue
                    try:
                        data = http_get(
                            img_url,
                            timeout=15,
                            headers={"Referer": url},
                        )
                        if len(data) < 12000:
                            continue
                        digest = hashlib.sha256(data).hexdigest()[:16]
                        if digest in seen_hashes:
                            continue
                        with Image.open(io.BytesIO(data)) as im:
                            im = ImageOps.exif_transpose(im)
                            w, h = im.size
                            if w < 350 or h < 220:
                                continue
                            # Skip extreme aspect ratios (banners/strips)
                            ratio = w / max(h, 1)
                            if ratio > 3.0 or ratio < 0.45:
                                continue
                            seen_hashes.add(digest)
                            site_count += 1
                            idx = len(saved) + 1
                            out_name = f"{site_name}-clinic-{idx}.webp"
                            out_path = IMAGES_DIR / "clinic" / out_name
                            rgb = im.convert("RGB")
                            if rgb.width > 1280:
                                new_h = int(rgb.height * (1280 / rgb.width))
                                rgb = rgb.resize((1280, new_h), Image.Resampling.LANCZOS)
                            rgb.save(out_path, format="WEBP", quality=82, method=6)
                            saved.append(
                                {
                                    "site": site_name,
                                    "src": f"/images/clinic/{out_name}",
                                    "width": rgb.width,
                                    "height": rgb.height,
                                    "bytes": out_path.stat().st_size,
                                    "origin_url": img_url,
                                }
                            )
                            if site_count >= 4:
                                break
                    except Exception:
                        continue

                notes[site_name] = (
                    f"Fetched {site_count} candidate image(s) (HTTP {status})"
                    if site_count > 0
                    else f"No clean >=350px clinic photos found (HTTP {status}, candidates checked: {len(img_urls)})"
                )
            except Exception as exc:
                notes[site_name] = f"Unavailable ({type(exc).__name__}: {str(exc)[:120]})"
            finally:
                try:
                    page.close()
                except Exception:
                    pass

        browser.close()

    return saved, notes


def fetch_patient_video(fallback_poster_src: Path) -> dict[str, Any]:
    """
    Attempt to open the Google Maps shortlink with Playwright without bypassing
    any bot/login wall, capture any public .mp4 / videoplayback stream <= 15 MB,
    otherwise fall back cleanly to poster-only mode.
    """
    from playwright.sync_api import sync_playwright

    captured_video_urls: list[str] = []
    status_note = ""
    poster_path = VIDEOS_DIR / "patient-thank-you-poster.webp"
    mp4_path = VIDEOS_DIR / "patient-thank-you.mp4"

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            user_agent=USER_AGENT,
            viewport={"width": 1280, "height": 800},
            locale="en-IN",
        )
        page = context.new_page()

        def on_response(resp: Any) -> None:
            try:
                ct = (resp.headers.get("content-type") or "").lower()
                u = resp.url
                if (
                    "video/mp4" in ct
                    or ".mp4" in u.lower()
                    or "videoplayback" in u.lower()
                    or ("googleusercontent.com" in u.lower() and "=m18" in u.lower())
                    or ("googleusercontent.com" in u.lower() and "=m22" in u.lower())
                ):
                    if u not in captured_video_urls:
                        captured_video_urls.append(u)
            except Exception:
                pass

        page.on("response", on_response)

        try:
            resp = page.goto(PATIENT_VIDEO_SHORTLINK, wait_until="domcontentloaded", timeout=25000)
            status = resp.status if resp else None
            page.wait_for_timeout(4000)
            title = page.title() or ""
            final_url = page.url
            try:
                body_text = page.inner_text("body")[:2000]
            except Exception:
                body_text = ""

            block_reason = is_bot_blocked(title, body_text, status)
            if block_reason or "consent.google" in final_url or "accounts.google" in final_url:
                status_note = f"Maps gated/consent wall ({block_reason or final_url[:80]}) — clean poster fallback"
            else:
                # Inspect any <video> elements in DOM too
                dom_video_srcs: list[str] = page.evaluate(
                    """() => {
                        const out = [];
                        for (const v of document.querySelectorAll('video, video source')) {
                            if (v.src && /^https?:\\/\\//i.test(v.src)) out.push(v.src);
                            if (v.currentSrc && /^https?:\\/\\//i.test(v.currentSrc)) out.push(v.currentSrc);
                        }
                        return out;
                    }"""
                )
                for u in dom_video_srcs:
                    if u not in captured_video_urls:
                        captured_video_urls.append(u)

                if captured_video_urls:
                    status_note = f"Found {len(captured_video_urls)} candidate video URL(s)"
                else:
                    status_note = f"No direct MP4 exposed on {final_url[:90]} — clean poster fallback"
        except Exception as exc:
            status_note = f"Maps load unavailable ({type(exc).__name__}) — clean poster fallback"
        finally:
            try:
                page.close()
            except Exception:
                pass
            browser.close()

    has_local_mp4 = False
    mp4_bytes = 0
    for vurl in captured_video_urls:
        try:
            data = http_get(vurl, timeout=30)
            if 50_000 <= len(data) <= MAX_VIDEO_BYTES:
                # Basic MP4 ftyp header check
                if b"ftyp" in data[:64]:
                    mp4_path.write_bytes(data)
                    has_local_mp4 = True
                    mp4_bytes = len(data)
                    status_note = f"Downloaded valid MP4 ({mp4_bytes} bytes)"
                    break
        except Exception:
            continue

    captured_video_poster = False
    if has_local_mp4:
        import http.server
        import socketserver
        import threading

        class _VideoHandler(http.server.SimpleHTTPRequestHandler):
            def __init__(self, *a: Any, **kw: Any) -> None:
                super().__init__(*a, directory=str(VIDEOS_DIR), **kw)

            def log_message(self, *a: Any) -> None:
                pass

        httpd = socketserver.TCPServer(("127.0.0.1", 0), _VideoHandler)
        port = httpd.server_address[1]
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()
        try:
            with sync_playwright() as p2:
                b2 = p2.chromium.launch(headless=True)
                pg = b2.new_page(viewport={"width": 800, "height": 1200})
                pg.goto(f"http://127.0.0.1:{port}/")
                pg.set_content(
                    f'<html><body style="margin:0;background:#000">'
                    f'<video id="v" src="http://127.0.0.1:{port}/patient-thank-you.mp4" muted playsinline preload="auto"></video>'
                    f"</body></html>"
                )
                seek_ok = pg.evaluate(
                    """() => new Promise((resolve) => {
                        const v = document.getElementById('v');
                        const doSeek = () => {
                            v.addEventListener('seeked', () => resolve(v.videoWidth > 0), { once: true });
                            v.currentTime = 1.5;
                        };
                        if (v.readyState >= 2) doSeek();
                        else v.addEventListener('loadeddata', doSeek, { once: true });
                        setTimeout(() => resolve(false), 5000);
                    })"""
                )
                if seek_ok:
                    png_bytes = pg.locator("#v").screenshot(type="png")
                    with Image.open(io.BytesIO(png_bytes)) as pim:
                        pim.convert("RGB").save(poster_path, format="WEBP", quality=86, method=6)
                    captured_video_poster = True
                b2.close()
        except Exception:
            captured_video_poster = False
        finally:
            httpd.shutdown()

    if not captured_video_poster:
        shutil.copy2(fallback_poster_src, poster_path)
    pw, ph = get_image_dimensions(poster_path)

    return {
        "hasLocalMp4": has_local_mp4,
        "mp4Src": "/videos/patient-thank-you.mp4" if has_local_mp4 else None,
        "mp4Bytes": mp4_bytes,
        "posterSrc": "/videos/patient-thank-you-poster.webp",
        "posterWidth": pw,
        "posterHeight": ph,
        "note": status_note,
    }


def main() -> None:
    ensure_dirs()
    ref_assets = download_reference_assets()
    favicons = generate_favicons(IMAGES_DIR / "brand" / "logo.webp")

    # Optional CLI args for generated stock images: --operatory <path> --reception <path>
    stock_inputs: list[tuple[str, Path, tuple[int, int] | None, str]] = []
    args = sys.argv[1:]
    i = 0
    while i < len(args):
        if args[i] == "--operatory" and i + 1 < len(args):
            stock_inputs.append(
                (
                    "clinic-operatory.webp",
                    Path(args[i + 1]),
                    (1200, 900),  # 4:3
                    "Sunlit minimalist modern dental operatory suite with crisp white surfaces and royal navy accents",
                )
            )
            i += 2
        elif args[i] == "--reception" and i + 1 < len(args):
            stock_inputs.append(
                (
                    "clinic-reception.webp",
                    Path(args[i + 1]),
                    (1280, 800),  # 16:10
                    "Bright sunlit dental clinic reception lounge in pure white and royal blue architectural styling",
                )
            )
            i += 2
        else:
            i += 1

    stock_assets = optimize_stock_images(stock_inputs)
    clinic_photos, listing_notes = scrape_public_clinic_photos()
    video_info = fetch_patient_video(IMAGES_DIR / "camps" / "outreach-elders.webp")

    summary = {
        "reference_count": len(ref_assets),
        "reference_assets": ref_assets,
        "favicons": favicons,
        "stock_assets": stock_assets,
        "clinic_photos": clinic_photos,
        "listing_notes": listing_notes,
        "video": video_info,
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
