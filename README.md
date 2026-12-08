# KavachPrime — 2026 Insurance Advisory & Comparison

A responsive, bilingual (**English / हिन्दी**) insurance landing page built with React, TypeScript, Vite, and Tailwind CSS. Designed for both Android mobile and desktop viewports, it highlights 2026 trending Indian insurance categories, interactive premium estimation, verified Claim Settlement Ratios (CSR), ad-ready IAB placements, and Netlify Forms lead capture.

## Features

- **2026 Trending Insurance Verticals**:
  - **Health Insurance (Cashless Everywhere)**: Covers IRDAI 1-hour cashless pre-authorization, 3-hour discharge norms, 2x Day-One cover, and surgical consumables.
  - **Term Life Insurance (₹1 Cr+)**: Highlights high-settlement-ratio plans, Critical Illness riders, Whole-Life cover, and Special Exit Value options.
  - **EV & Smart Motor Insurance**: Covers Lithium-ion battery protection, home wallbox chargers, Return to Invoice (RTI), and Pay-How-You-Drive telematics.
  - **Personal Cyber & UPI Fraud Shield**: Protection against UPI phishing, SIM-swap attacks, unauthorized transfers, and digital identity theft.
- **Interactive 2026 Premium Calculator**: Real-time monthly and annual premium estimates by age, sum assured, city tier, and top-up riders, with one-click quote pre-fill.
- **Verified Claim Settlement Ratios (CSR)**: Filterable Life and General/Health insurer comparison table with official portal links and attributable claim settlement case stories.
- **Bilingual Support (English / हिन्दी)**: Instant language switch in the hero toolbar or via `?lang=hi`.
- **Ad-Ready & Campaign Attribution**:
  - Zero-CLS responsive IAB ad containers (`728×90` / mobile responsive leaderboard and `300×250` native unit).
  - Automatic `utm_source` and `utm_campaign` URL parameter capture attached to quote submissions, plus an interactive campaign simulator.
  - Standard `public/ads.txt` and `public/robots.txt` templates.

## Tech Stack

- React 19 + TypeScript
- Vite 8 + Tailwind CSS v4
- Lucide React icons

## Local Development

```bash
# Install dependencies
npm install

# Start development server on port 3000
npm run dev

# Type-check with TypeScript
npm run lint

# Build production bundle into dist/
npm run build
```

## Netlify Deployment

This repository is pre-configured for Netlify:

1. **Build Configuration (`netlify.toml`)**:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: `22`
   - Includes SPA fallback (`/* -> /index.html 200`), security headers, and immutable asset caching.
   - `public/_redirects` and `public/_headers` are also included for direct `dist/` drag-and-drop uploads.

2. **Netlify Forms (`insurance-quote`)**:
   - The quote request form submits via `POST /` (`application/x-www-form-urlencoded`) with honeypot spam protection (`bot-field`) and a static form declaration in `index.html`.
   - Submitted leads—including `fullName`, `phone`, `email`, `planType`, `city`, `estimatedMonthly`, `utmSource`, and `utmCampaign`—appear directly under **Forms** in your Netlify dashboard.

3. **AdSense / Ad Manager (`public/ads.txt`)**:
   - Before enabling programmatic display ads, update `public/ads.txt` with your verified publisher ID.

## GitHub Repository, CI & GitHub Pages

- **Deploy to GitHub Pages (`.github/workflows/deploy-pages.yml`)**:
  1. Push this repository to GitHub (`main` or `master` branch).
  2. Open **Repository Settings → Pages → Build and deployment → Source** and select **GitHub Actions** (do *not* select "Deploy from a branch `main` root", as GitHub Pages must serve the built `dist/` folder rather than raw `.tsx` files).
  3. Production builds use relative `./` asset paths and bundled images automatically, so both subpath URLs (`https://<user>.github.io/<repo>/`) and custom domains load without blank screens.
- **Automated CI (`.github/workflows/ci.yml`)**: Every push or pull request runs `npm run lint` (`tsc --noEmit`) and `npm run build`.
- **Community & Standards**: Includes `.editorconfig`, `LICENSE` (MIT), `.gitignore`, issue templates, and pull request checklist templates.

