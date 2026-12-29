<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./assets/banner-light.svg" />
  <img alt="Unseen Stars — See the struggle before the scolding" src="./assets/banner-dark.svg" width="100%" />
</picture>

<br />

[![License: MIT](https://img.shields.io/badge/License-MIT-2E6F52?style=for-the-badge&labelColor=132530)](./LICENSE)
[![Languages: EN / HI](https://img.shields.io/badge/Languages-English%20%7C%20%E0%A4%B9%E0%A4%BF%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A5%80-C87D1A?style=for-the-badge&labelColor=132530)](./CONTRIBUTING.md#adding-a-language)
[![Privacy: 100% Local](https://img.shields.io/badge/Privacy-Zero%20Tracking-1F5E6B?style=for-the-badge&labelColor=132530)](./SAFETY_AND_ETHICS.md)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-1F5E6B?style=for-the-badge&labelColor=132530)](./CONTRIBUTING.md)

<p>
  <a href="#why-this-exists">Why This Exists</a> ·
  <a href="#what-it-includes">Features</a> ·
  <a href="#safety--privacy">Safety &amp; Privacy</a> ·
  <a href="#verified-support-lines">Helplines</a> ·
  <a href="#run-locally">Run Locally</a> ·
  <a href="#call-for-contributors">Contribute</a>
</p>

</div>

---

## Why This Exists

Every year, millions of bright, sensitive, and creative students are scolded, compared, or punished for struggling with reading, writing, numbers, sitting still, or staying quiet — simply because the adults around them **do not know what to look for**.

Inspired by the empathy championed in stories like *Taare Zameen Par*, **Unseen Stars** exists to pause that cycle early:

> **Before a child is called "lazy", "stubborn", or "careless" — let's understand what their mind might be carrying.**

In India alone, Specific Learning Disabilities (SLDs) such as **Dyslexia**, **Dysgraphia**, and **Dyscalculia** affect an estimated **3%–10% of children** (Indian Psychiatric Society clinical guidelines) and are legally recognized under the **Rights of Persons with Disabilities (RPwD) Act, 2016** — yet awareness in homes and everyday classrooms still lags far behind.

---

## What It Includes

Unseen Stars ships as a fast, zero-dependency, offline-friendly **bilingual web app (`English` & `हिन्दी`)** designed to run even on low-end phones or school computers:

1. **What Adults See vs. What a Child May Experience** — Filterable cards translating harsh labels (*"messy handwriting = careless"*, *"daydreaming = undisciplined"*, *"forgets tables = stubborn"*) into compassionate explanations and gentle adjustments across literacy, numbers, focus/sensory, and emotional safety.
2. **3-Minute Gentle Observation Check-in** — A calm, role-aware (Parent / Teacher) reflection across 12 everyday observations that produces a **non-clinical** pattern summary, week-one action ideas, questions to bring to a pediatrician/counselor, a strength reminder, and **one-click Print / Save PDF**.
3. **Before You Scold: Pause & Reframe** — Side-by-side phrase reframes turning shaming sentences into supportive ones, paired with a **30-second breathing pause** for overwhelmed adults.
4. **Home & Classroom Support Toolkit** — Practical zero-cost tips for parents, teachers, families navigating India's **RPwD Act, 2016** accommodations, and scripts for speaking calmly with relatives or schools.
5. **Verified Support Directory** — Direct access to free, official Indian and global support helplines.
6. **Accessible & Dark-Mode Ready** — Semantic HTML5, native `<dialog>` and `<details>`, keyboard navigation, high-contrast focus states, reduced-motion support, and warm light/dark themes.

---

## Safety & Privacy

Please read [SAFETY_AND_ETHICS.md](./SAFETY_AND_ETHICS.md) before using or contributing.

- **Not a medical diagnosis:** Unseen Stars is strictly an educational awareness and reflection toolkit. It **cannot** diagnose Dyslexia, Dysgraphia, Dyscalculia, ADHD, autism, anxiety, depression, or any medical condition.
- **Zero data leaves your device:** No backend, no accounts, no cookies, no analytics, and no database. Clearing answers or closing the tab deletes everything immediately.
- **No blame toward adults:** Parents and teachers are often overwhelmed and under-resourced too. This project supports adults with clarity rather than guilt.

---

## Verified Support Lines

If a child is experiencing severe emotional distress, fear of going home, abuse, or safety risk, reach out to trained professionals immediately:

| Region | Resource | Contact | Availability |
| :--- | :--- | :--- | :--- |
| **India** | **Tele-MANAS** (Ministry of Health & Family Welfare) | **`14416`** or **`1-800-891-4416`** | 24×7 · Free · Toll-free · English & regional languages ([telemanas.mohfw.gov.in](https://telemanas.mohfw.gov.in/)) |
| **India** | **Child Helpline 1098** (Ministry of Women & Child Development) | **`1098`** | 24×7 · Free national emergency child helpline ([wcd.gov.in](https://wcd.gov.in/child/child-helpline)) |
| **Global** | **Find A Helpline** | [findahelpline.com](https://findahelpline.com/) | Free, confidential directory by country & language |

---

## Run Locally

No Node.js build step, bundler, or API key is required!

```bash
git clone https://github.com/codolix/unseen-stars.git
cd unseen-stars
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser (or simply double-click `index.html`).

### Deploying to GitHub Pages

A ready-to-use workflow is included at [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml). To enable the live site:

1. Go to **Settings → Pages** in this repository.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or trigger **Deploy to GitHub Pages** manually) to publish live at `https://codolix.github.io/unseen-stars/`.

---

## Project Structure

```text
unseen-stars/
├── index.html                    # Semantic, accessible single-page app
├── styles.css                    # Warm paper light/dark design system + print CSS
├── data.js                       # Bilingual EN/HI awareness content (easy to translate!)
├── app.js                        # 100% client-side, zero-tracking interaction logic
├── assets/
│   ├── banner-dark.svg           # Dark README banner
│   ├── banner-light.svg          # Light README banner
│   ├── favicon.svg               # App icon
│   └── hero-illustration.svg     # Editorial star & notebook hero artwork
├── .github/
│   ├── ISSUE_TEMPLATE/           # Structured templates for bugs & translations
│   └── workflows/deploy-pages.yml
├── SAFETY_AND_ETHICS.md          # Non-clinical boundaries & child privacy pledge
├── CONTRIBUTING.md               # Guide for educators, doctors, translators & devs
├── CODE_OF_CONDUCT.md            # Empathy & child-safety community standards
├── SECURITY.md                   # Privacy & vulnerability reporting
└── LICENSE                       # MIT License
```

---

## Call for Contributors

This mission is bigger than code. We warmly welcome:

- **Special educators, school counselors, pediatricians & psychologists** — review wording so every reflection stays accurate, empathetic, and safe.
- **Translators** — help bring Unseen Stars into **Bengali, Marathi, Tamil, Telugu, Gujarati, Kannada, Malayalam, Punjabi, Odia, Urdu, Spanish, French**, and more! All user-facing strings live cleanly in [`data.js`](./data.js).
- **Parents & former students** — share anonymized patterns or myths you wish adults had understood earlier.
- **Developers & designers** — improve accessibility, offline PWA support, printable classroom posters, and screen-reader polish.

See [CONTRIBUTING.md](./CONTRIBUTING.md) to get started.

---

## License

Released under the [MIT License](./LICENSE). Share freely with schools, parents, NGOs, and community educators.

<p align="center">
  <em>“Every child is a star waiting for someone to look up.”</em>
</p>
