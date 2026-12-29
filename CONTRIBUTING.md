# Contributing to Unseen Stars

Thank you for caring about students whose struggles often go unseen. You do **not** need to be a programmer to contribute — educators, psychologists, parents, designers, and translators are just as vital.

## Before You Contribute

Please read [SAFETY_AND_ETHICS.md](./SAFETY_AND_ETHICS.md) and [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).

## Ways to Help

### Adding a Language
All user-facing text lives in [`data.js`](./data.js) under `UI_TEXT`, `SIGNS_DATA`, `DOMAINS`, `REFRAME_DATA`, and `TOOLKIT_DATA`.

1. Fork this repository and create a branch like `feat/lang-marathi`.
2. Add your language key (using standard ISO 639-1 codes, e.g., `mr`, `bn`, `ta`, `te`, `gu`, `kn`, `ml`, `pa`, `es`).
3. Keep the tone gentle, respectful, and non-diagnostic — avoid translating medical terms into harsh or stigmatizing words.
4. Add a language button in `index.html` and register it in `app.js`.
5. Open a Pull Request describing any regional nuances or native review needed.

### Adding Verified Helplines or Legal Rights
Open an issue using the **Translation / Resource** template and include:
- Official source URL (government ministry, hospital, or registered NGO)
- Country/region and languages supported
- Hours and whether the service is free

### Improving Code & Accessibility
- Keep the app **zero-dependency** (plain HTML5, CSS, and Vanilla JS) so it loads fast on low-end phones and works offline.
- Do not introduce analytics, cookies, ads, or external trackers.
- Preserve keyboard navigation, screen-reader labels, color contrast, dark mode, print styles, and `prefers-reduced-motion` support.
- Avoid putting real personal stories or identifying child details in commits or PR descriptions.

## Local Testing

```bash
python3 -m http.server 8000
```

Verify your changes in both English and Hindi, light and dark themes, desktop and mobile widths, and Print preview (`Ctrl/Cmd + P`).
