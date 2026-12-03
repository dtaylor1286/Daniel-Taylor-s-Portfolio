# Daniel Taylor — Portfolio Website (2026)

A static, zero-build portfolio website inspired by a dark cinematic 4-panel presentation layout (deep obsidian & ocean-teal atmospheric lighting, crimson hero framing, glowing software skill tiles, bento project showcase, and pill navigation) populated with Daniel Taylor's resume information.

## Files

- `index.html` — 4-section portfolio layout (`Cover`, `Profile & Skills`, `Recap Work & Reels`, `Contact & Thank You`) plus interactive Project/Reel and Printable Resume modals.
- `styles.css` — Dual-tone teal & crimson cinematic styling, condensed display typography, responsive grid, and print stylesheet.
- `script.js` — Scroll-spy pill navigation, Adobe tool detail switcher, career history tabs, category filters, clipboard copy, ambient ember particles, and video reel modal logic.

## Quick Customization

1. **Attach Demo Reel 1 & Demo Reel 2 URLs**
   Open `script.js` and paste your YouTube, Vimeo, or direct `.mp4` links into `REEL_URLS`:
   ```js
   const REEL_URLS = {
     'reel-1': 'https://vimeo.com/YOUR_REEL_1_ID',
     'reel-2': 'https://vimeo.com/YOUR_REEL_2_ID',
   };
   ```
   YouTube and Vimeo links automatically embed inside the modal player.

2. **Replace Your Portrait Photo (Optional)**
   Your headshot is stored at `assets/portrait.jpg` and linked in the Cover, Profile, and Contact sections of `index.html`. Replace `assets/portrait.jpg` anytime to update all three placements automatically.

## Viewing Locally

Open `index.html` directly in any modern browser, or host the folder as a static site (GitHub Pages, Netlify, Cloudflare Pages, or Vercel).
