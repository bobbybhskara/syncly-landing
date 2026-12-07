# Syncly · Landing page

Live: https://syncly-landing.vercel.app · Waitlist sheet: "Syncly Waitlist" in Google Drive

Static landing page for **Syncly**: plain HTML + CSS + vanilla JS, no framework, no build step.
Design source: Figma file `sV2Jm2nDC1ioTaYGhYzHKh`, page "Landing Page" (desktop `147:3`, mobile `156:534`, Mist tokens).

```
index.html        markup (every piece of copy has a data-i18n key)
style.css         tokens (CSS custom properties) + layout + responsive rules
main.js           CONFIG, I18N copy (EN/ID), motion, FAQ, menu, waitlist form
assets/brand/     Syncly logos + favicon
assets/team/      team photos
assets/screens/   app screens exported from Figma (PNG 2x + WebP)
assets/og-image.png  1200×630 social card
apps-script/      Google Apps Script waitlist backend (clasp project)
vercel.json       clean URLs + long cache for /assets
```

Libraries come from CDN: [Lenis](https://github.com/darkroomengineering/lenis) (smooth scroll) and GSAP + ScrollTrigger.
If the CDN fails the page still works, just without the motion.

## Run locally

```bash
npx serve .
```

Then open http://localhost:3000.

## Edit copy

All text lives in `I18N = { en: {...}, id: {...} }` near the top of `main.js`.
Find the key (e.g. `"hero.sub"`) and change it in **both** `en` and `id`.
The English text inside `index.html` is only the no-JS fallback; keep it in sync if you change English copy.

To add a new piece of text: add `data-i18n="section.key"` to the element in `index.html` and add that key to both languages.

## Change CONFIG

At the top of `main.js`:

```js
const CONFIG = {
  PROTOTYPE_URL: "...",      // every "Try prototype" link (opens in a new tab)
  WAITLIST_ENDPOINT: "...",  // Google Apps Script web app URL (.../exec)
};
```

## Waitlist backend (Google Sheets + Apps Script)

- Sheet "Syncly Waitlist" receives one row per signup: `timestamp, name, email, lang`.
- Code is in `apps-script/Code.gs`; the web app runs as the deployer and accepts anonymous POSTs.
- After editing `Code.gs`, push and update the **same** deployment so the URL stays the same:

```bash
cd apps-script
clasp push --force
clasp deploy -i AKfycbxr6UUL_SUMJ-Q6FwXqYPS-DFtsRUio4zXxNqrr-dL7wQkvtWHo3ib55OGDLszQ62c --description "update"
```

## Redeploy

The Vercel project is linked to this GitHub repo, so every push to `main` deploys automatically:

```bash
git add -A && git commit -m "Update copy" && git push
```

Manual deploy from your machine: `vercel --prod`.

## Team

Izzati Maharani Y · Malik Alifan K · M Eshan Bobby B · Zhafira Cellonada D W
Pengelolaan Produk Digital, Fasilkom UI, 2026.
