#!/usr/bin/env python3
"""Validate modular JSON content and build standalone SEO guide pages, open JSON API, sitemap.xml, and robots.txt.

Zero external dependencies (Python 3 stdlib only).
"""

from __future__ import annotations

import datetime as dt
import html
import json
import pathlib
import re
import sys
from typing import Any

ROOT = pathlib.Path(__file__).resolve().parents[1]
GUIDES_SRC = ROOT / "data" / "guides"
HELPLINES_SRC = ROOT / "data" / "helplines.json"
GUIDES_OUT = ROOT / "guides"
API_OUT = ROOT / "api"

BASE_URL = "https://codolix.github.io/unseen-stars"
FORBIDDEN_PHRASES = [
    "100% cure",
    "guarantees cure",
    "medically diagnoses",
    "replaces a doctor",
    "replaces therapy",
]
REQUIRED_GUIDE_KEYS = [
    "slug", "category", "title", "hi_title", "meta_description",
    "summary", "hi_summary", "myth", "reality", "steps", "hi_steps", "faqs", "related_tool",
]


def esc(value: Any) -> str:
    return html.escape(str(value), quote=True)


def validate_guide(data: dict[str, Any], path: pathlib.Path) -> list[str]:
    errors: list[str] = []
    for key in REQUIRED_GUIDE_KEYS:
        if key not in data or not data[key]:
            errors.append(f"{path.name}: missing or empty required field '{key}'")

    slug = str(data.get("slug", ""))
    if not re.fullmatch(r"[a-z0-9-]+", slug):
        errors.append(f"{path.name}: slug '{slug}' must use lowercase letters, numbers, and hyphens only")

    blob = json.dumps(data, ensure_ascii=False).lower()
    for phrase in FORBIDDEN_PHRASES:
        if phrase in blob:
            errors.append(f"{path.name}: forbidden non-ethical phrase found: '{phrase}'")

    if not isinstance(data.get("faqs"), list) or not all(
        isinstance(f, dict) and f.get("q") and f.get("a") for f in data["faqs"]
    ):
        errors.append(f"{path.name}: 'faqs' must be a list of {{q, a}} objects")

    rel = data.get("related_tool", {})
    if not isinstance(rel, dict) or not rel.get("label") or not rel.get("href"):
        errors.append(f"{path.name}: 'related_tool' must contain 'label' and 'href'")

    return errors


def validate_helplines(items: Any) -> list[str]:
    errors: list[str] = []
    if not isinstance(items, list) or not items:
        return ["data/helplines.json: must be a non-empty JSON array"]
    for idx, item in enumerate(items):
        url = str(item.get("official_url", ""))
        if not url.startswith("https://"):
            errors.append(f"helplines[{idx}]: official_url must start with https://")
        if not item.get("name") or not item.get("region"):
            errors.append(f"helplines[{idx}]: missing name or region")
    return errors


def render_guide_html(g: dict[str, Any], all_guides: list[dict[str, Any]]) -> str:
    canonical = f"{BASE_URL}/guides/{g['slug']}.html"
    faq_ld = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": faq["q"],
                "acceptedAnswer": {"@type": "Answer", "text": faq["a"]},
            }
            for faq in g["faqs"]
        ],
    }
    article_ld = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": g["title"],
        "description": g["meta_description"],
        "url": canonical,
        "inLanguage": ["en", "hi"],
        "publisher": {
            "@type": "Organization",
            "name": "Unseen Stars",
            "url": BASE_URL,
        },
    }

    en_steps = "\n".join(f"          <li>{esc(step)}</li>" for step in g["steps"])
    hi_steps = "\n".join(f"          <li>{esc(step)}</li>" for step in g["hi_steps"])
    faq_html = "\n".join(
        f"""        <details>
          <summary>{esc(faq['q'])}</summary>
          <div class="details-body"><p>{esc(faq['a'])}</p></div>
        </details>"""
        for faq in g["faqs"]
    )
    related_links = "\n".join(
        f'          <li><a href="./{esc(other["slug"])}.html">{esc(other["title"])}</a></li>'
        for other in all_guides
        if other["slug"] != g["slug"]
    )

    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{esc(g['title'])} | Unseen Stars</title>
  <meta name="description" content="{esc(g['meta_description'])}" />
  <link rel="canonical" href="{esc(canonical)}" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="{esc(g['title'])}" />
  <meta property="og:description" content="{esc(g['meta_description'])}" />
  <meta property="og:url" content="{esc(canonical)}" />
  <meta property="og:image" content="{BASE_URL}/assets/og-preview.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" type="image/svg+xml" href="../assets/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../styles.css" />
  <script type="application/ld+json">{json.dumps(article_ld, ensure_ascii=False)}</script>
  <script type="application/ld+json">{json.dumps(faq_ld, ensure_ascii=False)}</script>
</head>
<body>
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <header class="site-header">
    <div class="container header-inner">
      <a href="../index.html" class="brand">
        <svg class="brand-mark" width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="var(--brand)"/>
          <path d="M32 11 L37.2 26.8 L53 32 L37.2 37.2 L32 53 L26.8 37.2 L11 32 L26.8 26.8 Z" fill="var(--star)"/>
        </svg>
        <span>Unseen Stars</span>
      </a>
      <nav class="primary-nav" aria-label="Primary">
        <ul>
          <li><a href="../index.html">Home</a></li>
          <li><a href="../reader.html">Reading Studio</a></li>
          <li><a href="../letter.html">Letter Builder</a></li>
          <li><a href="./index.html" aria-current="page">Guides</a></li>
          <li><a href="../index.html#helplines">Helplines</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="main-content" class="section">
    <div class="container narrow">
      <nav aria-label="Breadcrumb" class="breadcrumb">
        <a href="../index.html">Home</a> / <a href="./index.html">Guides</a> / <span>{esc(g['category'])}</span>
      </nav>

      <article class="guide-article">
        <span class="sign-category">{esc(g['category'])}</span>
        <h1>{esc(g['title'])}</h1>
        <p class="guide-hi-title" lang="hi">{esc(g['hi_title'])}</p>
        <p class="hero-lead">{esc(g['summary'])}</p>
        <p class="guide-hi-summary" lang="hi">{esc(g['hi_summary'])}</p>

        <div class="disclaimer-callout" role="note">
          <strong>Educational awareness only:</strong> This guide is not a medical diagnosis. Always consult a pediatrician, school counselor, or qualified clinical psychologist for formal evaluation.
        </div>

        <div class="reframe-row" style="margin-bottom: 1.75rem;">
          <div class="reframe-instead">
            <span class="reframe-kicker">Common misunderstanding</span>
            <p class="reframe-phrase">“{esc(g['myth'])}”</p>
          </div>
          <div class="reframe-try">
            <span class="reframe-kicker">What may actually be happening</span>
            <p class="reframe-phrase">{esc(g['reality'])}</p>
          </div>
        </div>

        <h2>Practical Steps (English)</h2>
        <ul class="clean-list">
{en_steps}
        </ul>

        <h2 lang="hi" style="margin-top: 1.75rem;">व्यावहारिक कदम (हिन्दी)</h2>
        <ul class="clean-list" lang="hi">
{hi_steps}
        </ul>

        <div class="guide-cta-box">
          <p><strong>Need a practical next step right now?</strong></p>
          <a class="btn btn-primary" href="{esc(g['related_tool']['href'])}">{esc(g['related_tool']['label'])}</a>
        </div>

        <section class="accordion-group" aria-labelledby="faq-heading" style="margin-top: 2rem;">
          <h2 id="faq-heading">Frequently Asked Questions</h2>
{faq_html}
        </section>

        <section style="margin-top: 2.25rem; padding-top: 1.25rem; border-top: 1px solid var(--border);">
          <h2>More Open Guides</h2>
          <ul class="clean-list">
{related_links}
          </ul>
          <p style="font-size:0.9rem;color:var(--ink-subtle);margin-top:1rem;">
            Notice a mistake or want to add a regional translation?
            <a href="https://github.com/codolix/unseen-stars/blob/main/data/guides/{esc(g['slug'])}.json" target="_blank" rel="noopener noreferrer">Edit this guide JSON on GitHub →</a>
          </p>
        </section>
      </article>
    </div>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <strong class="footer-brand">Unseen Stars</strong>
        <p class="footer-copy">Open-source awareness hub by codolix · India Helplines: Tele-MANAS 14416 · Child Helpline 1098</p>
      </div>
      <div class="footer-links">
        <a href="../index.html">Home</a>
        <a href="../api/guides.json">Open JSON API</a>
        <a href="https://github.com/codolix/unseen-stars" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </div>
  </footer>
</body>
</html>
"""


def render_guides_index(all_guides: list[dict[str, Any]]) -> str:
    canonical = f"{BASE_URL}/guides/index.html"
    cards = "\n".join(
        f"""        <article class="sign-card">
          <span class="sign-category">{esc(g['category'])}</span>
          <h3><a href="./{esc(g['slug'])}.html" style="text-decoration:none;color:inherit;">{esc(g['title'])}</a></h3>
          <p class="sign-body" lang="hi" style="margin-bottom:0.25rem;">{esc(g['hi_title'])}</p>
          <p class="sign-body">{esc(g['summary'])}</p>
          <p class="sign-tip"><a class="text-link" href="./{esc(g['slug'])}.html">Read full bilingual guide →</a></p>
        </article>"""
        for g in all_guides
    )
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Open Learning &amp; Empathy Guides (EN/HI) | Unseen Stars</title>
  <meta name="description" content="Free, open-source English and Hindi guides for parents and teachers on letter reversals, handwriting pain, math struggles, exam anxiety, and India's RPwD Act 2016." />
  <link rel="canonical" href="{canonical}" />
  <meta property="og:title" content="Open Guides — Unseen Stars" />
  <meta property="og:image" content="{BASE_URL}/assets/og-preview.png" />
  <link rel="icon" type="image/svg+xml" href="../assets/favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../styles.css" />
</head>
<body>
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <header class="site-header">
    <div class="container header-inner">
      <a href="../index.html" class="brand">
        <svg class="brand-mark" width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
          <rect width="64" height="64" rx="16" fill="var(--brand)"/>
          <path d="M32 11 L37.2 26.8 L53 32 L37.2 37.2 L32 53 L26.8 37.2 L11 32 L26.8 26.8 Z" fill="var(--star)"/>
        </svg>
        <span>Unseen Stars</span>
      </a>
      <nav class="primary-nav" aria-label="Primary">
        <ul>
          <li><a href="../index.html">Home</a></li>
          <li><a href="../reader.html">Reading Studio</a></li>
          <li><a href="../letter.html">Letter Builder</a></li>
          <li><a href="./index.html" aria-current="page">Guides</a></li>
          <li><a href="../index.html#helplines">Helplines</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="main-content" class="section">
    <div class="container">
      <div class="section-head">
        <h1>Open Guides for Parents &amp; Teachers</h1>
        <p class="section-sub">Community-editable, bilingual (English &amp; हिन्दी) answers to everyday questions families search before they ever hear terms like dyslexia, dysgraphia, or dyscalculia.</p>
      </div>
      <div class="card-grid">
{cards}
      </div>
      <div class="guide-cta-box" style="margin-top:2rem;">
        <p><strong>Want to contribute a new guide or translate into your regional language?</strong> Each guide is a single clean JSON file — no framework required.</p>
        <a class="btn btn-secondary" href="https://github.com/codolix/unseen-stars/issues/new?template=submit-tip.yml" target="_blank" rel="noopener noreferrer">Submit a tip via Issue Form</a>
      </div>
    </div>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <strong class="footer-brand">Unseen Stars</strong>
        <p class="footer-copy">MIT-licensed open knowledge hub by codolix · Non-clinical educational awareness</p>
      </div>
      <div class="footer-links">
        <a href="../api/guides.json">guides.json</a>
        <a href="../api/helplines.json">helplines.json</a>
        <a href="https://github.com/codolix/unseen-stars" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </div>
  </footer>
</body>
</html>
"""


def build_sitemap(guide_slugs: list[str]) -> str:
    today = dt.date.today().isoformat()
    urls = [
        (f"{BASE_URL}/", "1.0"),
        (f"{BASE_URL}/reader.html", "0.9"),
        (f"{BASE_URL}/letter.html", "0.9"),
        (f"{BASE_URL}/guides/index.html", "0.85"),
    ]
    for slug in guide_slugs:
        urls.append((f"{BASE_URL}/guides/{slug}.html", "0.8"))

    entries = "\n".join(
        f"""  <url>
    <loc>{esc(url)}</loc>
    <lastmod>{today}</lastmod>
    <priority>{prio}</priority>
  </url>"""
        for url, prio in urls
    )
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
{entries}
</urlset>
"""


def main() -> int:
    check_only = "--check" in sys.argv
    guide_paths = sorted(GUIDES_SRC.glob("*.json"))
    if not guide_paths:
        print("No guide JSON files found under data/guides/", file=sys.stderr)
        return 1

    guides: list[dict[str, Any]] = []
    errors: list[str] = []
    for path in guide_paths:
        try:
            item = json.loads(path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            errors.append(f"{path.name}: invalid JSON — {exc}")
            continue
        errors.extend(validate_guide(item, path))
        guides.append(item)

    try:
        helplines = json.loads(HELPLINES_SRC.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        errors.append(f"data/helplines.json: failed to read — {exc}")
        helplines = []
    else:
        errors.extend(validate_helplines(helplines))

    if errors:
        for err in errors:
            print(f"VALIDATION ERROR: {err}", file=sys.stderr)
        return 1

    if check_only:
        print(f"Validation passed: {len(guides)} guides, {len(helplines)} helplines.")
        return 0

    GUIDES_OUT.mkdir(parents=True, exist_ok=True)
    API_OUT.mkdir(parents=True, exist_ok=True)

    for g in guides:
        (GUIDES_OUT / f"{g['slug']}.html").write_text(
            render_guide_html(g, guides), encoding="utf-8"
        )
    (GUIDES_OUT / "index.html").write_text(
        render_guides_index(guides), encoding="utf-8"
    )

    # Open JSON API artifacts for external apps, NGOs, and bots
    (API_OUT / "guides.json").write_text(
        json.dumps({"project": "Unseen Stars", "license": "MIT", "non_clinical": True, "guides": guides}, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    (API_OUT / "helplines.json").write_text(
        json.dumps({"project": "Unseen Stars", "license": "MIT", "verified_sources_required": True, "helplines": helplines}, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    # Search Engine Discovery files (ready for Google Search Console)
    (ROOT / "sitemap.xml").write_text(
        build_sitemap([g["slug"] for g in guides]), encoding="utf-8"
    )
    (ROOT / "robots.txt").write_text(
        f"User-agent: *\nAllow: /\n\nSitemap: {BASE_URL}/sitemap.xml\n",
        encoding="utf-8",
    )
    print(f"Built {len(guides)} SEO guides, open JSON API (api/), sitemap.xml, and robots.txt.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
