<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/banner-light.svg" />
  <img alt="Unseen Stars — See the struggle before the scolding" src="./assets/banner-dark.svg" width="100%" />
</picture>

<br />

[![Live Site](https://img.shields.io/badge/Live%20Tools-unseen--stars-1F5E6B?style=for-the-badge&labelColor=132530)](https://codolix.github.io/unseen-stars/)
[![Open JSON API](https://img.shields.io/badge/Open%20Data-JSON%20API-C87D1A?style=for-the-badge&labelColor=132530)](https://codolix.github.io/unseen-stars/api/guides.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-2E6F52?style=for-the-badge&labelColor=132530)](./LICENSE)
[![Zero-Code Tips](https://img.shields.io/badge/Contribute-No%20Code%20Needed-1F5E6B?style=for-the-badge&labelColor=132530)](https://github.com/codolix/unseen-stars/issues/new?template=submit-tip.yml)

<p>
  <a href="#tools">Free Tools</a> ·
  <a href="#open-guides">Open Guides</a> ·
  <a href="#open-data-api">Open Data API</a> ·
  <a href="#contribute-without-coding">Contribute</a> ·
  <a href="#verified-support-lines">Helplines</a> ·
  <a href="#seo--build">Build</a>
</p>

</div>

---

## Why This Exists

Every year, bright and sensitive students are scolded, compared, or punished for struggling with reading, writing, numbers, sitting still, or staying quiet — simply because the adults around them do not have clear tools or awareness.

Inspired by the empathy championed in *Taare Zameen Par*, **Unseen Stars** replaces generic "awareness text" with **practical, offline-capable, zero-tracking utilities** that families and schools can use immediately.

> **Strictly non-clinical:** Unseen Stars is an educational awareness and utility toolkit — never a medical diagnosis.

---

## Tools

| Tool | What It Solves | Live Link |
| :--- | :--- | :--- |
| **Reading Ease Studio** | Paste any English or Hindi textbook paragraph → adjust font/letter/word/line spacing, soft glare-reducing paper tints, interactive **line-focus reading ruler**, anchor word bolding, and built-in **Read Aloud speech** (0.55×–1.25×). | [Open Reader](https://codolix.github.io/unseen-stars/reader.html) |
| **Parent-to-Teacher Letter Builder** | Helps worried parents turn fear or hesitation into a calm, respectful **English or Hindi note** for teachers, counselors, or relatives — ready for WhatsApp, email, or printing. | [Open Letter Builder](https://codolix.github.io/unseen-stars/letter.html) |
| **3-Minute Observation Check-in** | Role-aware (Parent/Teacher), 12-question reflection with non-clinical domain notes, first-week actions, doctor questions, and Print / Save PDF. | [Open Check-in](https://codolix.github.io/unseen-stars/#check-in) |
| **Pause & Reframe + 30s Reset** | Side-by-side phrase reframes replacing shaming words with calm guidance, plus a 30-second breathing reset for frustrated adults. | [Open Reframe](https://codolix.github.io/unseen-stars/#reframe) |

---

## Open Guides

Standalone, search-indexed bilingual guides compiled directly from clean JSON files in [`data/guides/`](./data/guides/) with `Article` + `FAQPage` structured data:

- [Why Children Reverse b/d or Read Slowly](https://codolix.github.io/unseen-stars/guides/letter-reversal-b-d.html)
- [Messy Handwriting, Hand Pain & Slow Copying](https://codolix.github.io/unseen-stars/guides/messy-handwriting-dysgraphia.html)
- [Forgets Multiplication Tables After Hours of Tuition](https://codolix.github.io/unseen-stars/guides/forgetting-tables-dyscalculia.html)
- [Stomachaches, Tears & Sudden Silence Before Exams](https://codolix.github.io/unseen-stars/guides/exam-fear-and-stomachaches.html)
- [RPwD Act 2016 & Specific Learning Disabilities (India)](https://codolix.github.io/unseen-stars/guides/rpwd-act-school-accommodations-india.html)

---

## Open Data API

Other education apps, NGO portals, school websites, and chat bots can freely consume these MIT-licensed, CI-validated JSON datasets (with attribution appreciated):

- **Guides dataset:** `https://codolix.github.io/unseen-stars/api/guides.json`
- **Verified helplines:** `https://codolix.github.io/unseen-stars/api/helplines.json`
- **Sitemap (for search crawlers):** `https://codolix.github.io/unseen-stars/sitemap.xml`

---

## Contribute Without Coding

You do not need Git or programming experience to help a student:

1. **Non-coders (Parents, Teachers, Counselors, Translators):** Use the structured [**Submit a Classroom Tip / Translation** Issue Form](https://github.com/codolix/unseen-stars/issues/new?template=submit-tip.yml) — fill 4 simple fields.
2. **Modular JSON contributors:** Add or edit a single tiny file inside [`data/guides/`](./data/guides/) or [`data/helplines.json`](./data/helplines.json). Automated CI ([`validate-data.yml`](./.github/workflows/validate-data.yml)) checks JSON validity, HTTPS source links, and ethical non-diagnostic guardrails on every PR.
3. **Developers & Designers:** Keep the core 100% zero-dependency, offline-friendly, accessible, and free of tracking.

Read [CONTRIBUTING.md](./CONTRIBUTING.md) and [SAFETY_AND_ETHICS.md](./SAFETY_AND_ETHICS.md) for guidelines.

---

## Verified Support Lines

| Region | Resource | Contact | Availability |
| :--- | :--- | :--- | :--- |
| **India** | **Tele-MANAS** (MoHFW) | **`14416`** / **`1-800-891-4416`** | 24×7 · Free · Toll-free ([telemanas.mohfw.gov.in](https://telemanas.mohfw.gov.in/)) |
| **India** | **Child Helpline 1098** (MWCD) | **`1098`** | 24×7 · Free emergency child helpline ([wcd.gov.in](https://wcd.gov.in/child/child-helpline)) |
| **Global** | **Find A Helpline** | [findahelpline.com](https://findahelpline.com/) | Free directory worldwide |

---

## SEO & Build

Pure HTML5, CSS, Vanilla JS, and a zero-dependency Python 3 builder (`scripts/build.py`):

```bash
# Validate JSON guides, helplines, and non-clinical ethics guardrails
python3 scripts/build.py --check

# Rebuild guides/*.html, api/*.json, sitemap.xml, and robots.txt
python3 scripts/build.py

# Serve locally
python3 -m http.server 8000
```

## License

MIT License — see [LICENSE](./LICENSE). Share freely with schools, parents, NGOs, and community educators.
