# Introduction to AAIF: talk slides

An 8-slide React deck for the "Introduction to Agentic AI Foundation (AAIF)" talk at
AAIF Hyderabad #2 (AAIF × CNCF), 19 Dec 2026. The theme follows aaif.io.

## Run

```bash
npm install
npm run dev
```

## Present

- Next: → ↓ Space Enter PageDown (works with clickers)
- Back: ← ↑ PageUp
- `F` toggles fullscreen, `Home` / `End` jump to first / last slide
- The URL hash is the slide number, e.g. `#4`

Everything (fonts, logos, images) is bundled locally, so it works without venue Wi-Fi.

## Edit

- `src/speaker.js`: your bio, photo, links and website QR, plus the co-organizers slide
- `src/slides.jsx`: all slide content
- `src/index.css`: theme

## PDF backup

Open the deck in Chrome, File > Print, Save as PDF (one slide per page).

## Deploy

Every push to `main` builds the deck and deploys it to GitHub Pages
(`.github/workflows/deploy.yml`), at https://jaiakash.github.io/aaif-intro-talk/.

One-time setup: in the repo, go to Settings > Pages and set **Source** to **GitHub Actions**.
