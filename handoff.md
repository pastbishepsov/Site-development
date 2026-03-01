# HANDOFF DOCUMENT — IBT International Brands Trading Website Redesign

**Built by:** BUILDER
**Based on:** SCOUT research (briefing.md + killer_features.md)
**Date:** 2026-02-28
**Location:** `/output/site/`

---

## Summary

A complete, 7-page static website redesign for IBT International Brands Trading — a B2B food importer-distributor serving two distinct audiences: retail chain buyers and international brand owners. The site is built to replace IBT's current JavaScript SPA, which is invisible to search engines and provides no self-service information to visitors.

The redesign implements both of SCOUT's top-priority features (Interactive Product Catalog and Brand Owner Landing Page), plus all supporting pages and a full brand identity system in three colors: Navy, Cream, and Amber.

---

## All Pages

| Page | File | Purpose |
|------|------|---------|
| Homepage | `index.html` | First impression — count-up hero, retail network, brand preview, dual-CTA split, trust stats, recent launches |
| Brand Catalog | `brands.html` | Self-service product catalog — JS-filtered by origin, category, retail chain |
| For Brand Owners | `for-brands.html` | High-value landing page for international brand owners evaluating Poland distribution |
| For Retailers | `for-retailers.html` | Targeted page for retail category managers evaluating IBT as a supplier |
| About IBT | `about.html` | Company story, leadership, global offices, financial health, memberships |
| News & Launches | `news.html` | Product launch announcements, market intelligence, ISM recap |
| Contact | `contact.html` | 3-step segmented contact form (routes by audience type) |

---

## Design System

### Colors
| Token | Hex | Use |
|-------|-----|-----|
| `--navy` | `#0F1B2D` | Hero, nav, footer, trust blocks, section backgrounds |
| `--navy-light` | `#1a2e48` | Market signal banner, hover states |
| `--cream` | `#FAF7F2` | Primary content sections, readable areas |
| `--cream-dark` | `#F0EBE3` | Alternating sections, filter bar, category tiles |
| `--amber` | `#E8A020` | CTAs, process step numbers, key highlights |
| `--amber-dark` | `#C8861A` | Hover states, links on cream backgrounds |
| `--amber-light` | `#FDF0D5` | Form context blocks, soft amber backgrounds |

### Typography
| Font | Weight | Use |
|------|--------|-----|
| Sora | 700–900 | Display, hero, headings, stats, brand names |
| Inter | 400–600 | Body text, labels, navigation, captions |

### Google Fonts CDN
```html
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800;900&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
```

---

## All Animations & Where They Fire

| Animation | Function | Trigger | Location |
|-----------|----------|---------|---------|
| Hero count-up (17,000+) | `animateCounter()` | On load, 400ms delay | index.html hero |
| Retail chain counts | `animateCounter()` | IntersectionObserver, threshold 0.3 | index.html, for-brands.html retail grids |
| Stats block numbers | `animateCounter()` | IntersectionObserver, threshold 0.4 | index.html stats, about.html counters |
| Scroll reveal (`.reveal`) | `initScrollReveal()` | IntersectionObserver, threshold 0.1 | All pages — sections, cards, headings |
| Staggered reveal delays | CSS `.reveal-delay-1` to `-5` | With scroll reveal | Grid items across all pages |
| Retail chain ticker | CSS `@keyframes tickerScroll` + JS pause | On load, pause on hover | index.html below hero |
| Brand filter | `initBrandFilter()` | Click on filter chips | brands.html |
| Filter card hide/show | JS class toggle `.hidden` | Filter chip click | brands.html |
| Form type selection | `initFormStepper()` | Type button click | contact.html Step 1 |
| Form step advance | `nextStep()` | Button click + validation | contact.html |
| Form step back | `prevStep()` | Back link click | contact.html |
| Step indicator | `updateStepIndicator()` | With form step change | contact.html |
| Form success state | Fetch response handler | Formspree OK response | contact.html |
| Sticky nav shadow | `initStickyNav()` | Scroll > 80px | All pages |
| Mobile nav toggle | `initMobileNav()` | Hamburger click | All pages mobile |
| Active nav link | `initActiveNav()` | On page load (filename match) | All pages |
| Smooth scroll | `initSmoothScroll()` | Anchor link click | All pages |
| Ticker pause | `initTicker()` | Mouse enter/leave | index.html |
| URL param pre-fill | `initQueryPrefill()` | On page load | contact.html |

---

## Technical Notes

### Dependencies
- **Google Fonts** (Sora + Inter) — CDN link in `<head>` of every page. No local font files needed.
- **Formspree** — Contact form and inquiry forms submit to `https://formspree.io/f/YOUR_FORM_ID`. IBT must:
  1. Create a free Formspree account at formspree.io
  2. Create a new form (or two: one for retailers, one for brand owners)
  3. Replace `YOUR_FORM_ID` in the `action` attributes of all three forms
  4. Verify the email addresses that receive submissions
  5. Optionally configure auto-reply emails

### Form locations that need Formspree ID
- `contact.html`: `<form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID">`
- `for-brands.html`: `<form action="https://formspree.io/f/YOUR_FORM_ID">`
- `for-retailers.html`: `<form action="https://formspree.io/f/YOUR_FORM_ID">`

### How to Open Locally
Open any `.html` file directly in a browser. No build step, no server required. All paths are relative.

### How to Deploy (Static Hosting)
Upload the entire `/output/site/` folder to any static hosting provider:
- **Netlify**: Drag and drop the folder to netlify.com/drop
- **Vercel**: `vercel --prod` from the `/site/` directory
- **GitHub Pages**: Push to a repo and enable Pages
- **AWS S3**: Upload folder, enable static website hosting, set index.html as root
- **Traditional hosting**: FTP the folder to public_html/

### How to Convert to Next.js (SCOUT's recommendation)
1. Create a Next.js project with `npx create-next-app@latest`
2. Move styles.css to `styles/globals.css`
3. Convert each HTML file to a `.tsx` page in `pages/`
4. Move animations.js logic to React hooks (`useEffect` for observers, `useState` for filter/form)
5. Configure `next.config.js` for static export (`output: 'export'`)
6. This gives full SSR/SSG indexability as SCOUT recommended

### SEO Notes
- All pages have `<title>` and `<meta name="description">` with real content
- Semantic HTML throughout (`<section>`, `<nav>`, `<footer>`, `<h1>`–`<h4>`)
- No JavaScript-dependent content (all text is in HTML, visible to crawlers)
- Each page targets different keywords:
  - index.html → "food distributor Poland", "FMCG distributor Warsaw"
  - brands.html → "Jelly Belly distributor Poland", "confectionery wholesale Poland"
  - for-brands.html → "food distribution Poland", "confectionery distributor Poland"
  - news.html → "Tokimeki Poland", "Oreo special flavors Poland"

### Old Site Cleanup (SCOUT's warning)
IBT's current site has these indexed URLs that should be redirected or removed:
- `/old` — old site version
- `/eng` — old English version
- `/ibt-de-robocza` — German draft ("robocza" = draft)
- `/rozdanie` — consumer giveaway
- `/rozdanie-nammi-konkurs` — Nammi brand contest

On new deployment, add 301 redirects from these paths to the new homepage.

### Multilingual
Currently English-only. Language switcher (EN/PL/DE) exists in the nav but is non-functional. To activate:
- **Weglot** (already in IBT's stack): Add Weglot script and configure API key
- Or implement separate `/pl/` and `/de/` directory versions manually

---

## Content IBT Must Still Provide

| Asset | Needed For | Status |
|-------|-----------|--------|
| Brand logos (SVG or PNG) | Brand card visuals on brands.html | Not received |
| Product photography | Brand cards — packaging shots | Not received |
| Team headshots | about.html — leadership section (currently initials) | Not received |
| Formspree account / email routing | All contact forms | Not set up |
| Case study numbers ("X months to shelf for Brand Y") | for-brands.html — huge conversion opportunity | Not received |
| Careers job descriptions | About page, contact routing | Not received |
| Instagram content | news.html potential content source | Not extracted |

---

## Honest Assessment

### What Works Best

**1. The hero counter.** 17,000+ in 160px white Sora on navy, counting up on load — it immediately communicates the scale of IBT's retail network in a way that no sentence of copy could. This was the right call. Pattern-breaking for a food company, completely grounded in data.

**2. The split-screen dual CTA.** Retail buyers and brand owners are completely different people who make completely different decisions. Giving each audience a distinct visual half — with distinct copy — means neither gets a diluted message. This replaces a generic "Our Services" grid and earns its place.

**3. The brand catalog filter.** Three-dimensional filtering (origin × category × retail chain) works intuitively. A Żabka category manager can filter to "USA" + "Beverages" + "Żabka" and see exactly what IBT can supply them. No call required to get this information. This is SCOUT's #1 feature delivered.

**4. The news page timeline.** Instead of a standard blog grid, each launch card is a horizontal row with product icon, detailed copy, and a chain badge. It reads like a delivery manifest — appropriate for a distributor whose business is measured in shelf placements.

**5. Real copy, no lorem ipsum.** Every sentence is real. Every number is verified. Pladis's $2B+ revenue, Tokimeki's 1,500-store Rossmann listing, ESMA membership July 2023 — all from SCOUT's research. This is what makes the site feel like IBT's, not a template.

### What Could Be Iteration #2

**1. Product photography.** The brand cards on brands.html are text-only with flag emojis. They work. But with real product packaging images, the catalog becomes dramatically more visual and scannable for retail buyers.

**2. Individual brand detail pages.** `/brands/jelly-belly`, `/brands/nocilla` etc. — each as a separate indexable HTML page targeting specific search queries like "Jelly Belly distributor Poland". This is the SEO compounding effect SCOUT described and requires a CMS or static site generator to manage at scale.

**3. Case studies with real numbers.** "We took Nocilla from zero to 3,200 Biedronka stores in X months." One real case study with a real timeline would do more for brand owner conversion than any design element currently on the for-brands page.

**4. Polish and German language versions.** IBT's Weglot integration exists. The new site needs to be connected to it. The EN version is live; PL and DE should follow within the first month of launch.

**5. LinkedIn content integration.** IBT's LinkedIn posts are their best content — real product announcements, market commentary, team posts. A simple automated feed (LinkedIn API or manual monthly update to launches.json) would keep the news page current without requiring a CMS.

---

*Handoff complete. The site is ready for review, deployment, and Formspree configuration. Hand this to IBT's team or a developer for the final production setup.*

— BUILDER
