# BUILDER NOTES — IBT International Brands Trading

---

## styles.css

**What I built:** Full design system in a single CSS file. CSS custom properties (3-color palette: navy #0F1B2D, cream #FAF7F2, amber #E8A020), typography scale using Sora + Inter, complete component library: nav, hero, ticker, retail grid, brand cards, split CTA, stats block, process timeline, filter bar, form stepper, team cards, office cards, timeline, footer. Mobile-first responsive with breakpoints at 1024px, 768px, 480px.

**SCOUT's influence:** Cream background for content sections directly from SCOUT's "food-friendly, approachable" recommendation. The amber accent from SCOUT's "electric amber/gold" suggestion — tested against navy and it works perfectly.

**One thing I'd improve with more time:** Extract the inline style overrides on navy-background retailer cards (they repeat the same pattern in 3 places) into a proper modifier class like `.retailer-card--dark`. Minor tech debt, zero visual impact.

---

## index.html

**What I built:** Full homepage with 9 sections: hero (typographic counter), retail ticker (scrolling marquee), retail chain grid with store counts, brand portfolio preview (6 cards), split-screen dual CTA (the pattern breaker), 4-stat trust block, market signal banner, 3-card recent launches, bottom CTA strip, footer.

**SCOUT's influence:** The hero `17,000+` counter directly addresses SCOUT's finding that "the retail partner network is genuinely impressive" and should be "the first thing visitors see." The market signal banner uses SCOUT's exact ISBiznes interview quote. The brand cards use SCOUT's actual retail placement data.

**One thing I'd improve with more time:** Add a brief animated world map graphic in the hero section showing PL/DE/UK/SG markers — reinforces "global" without a photo. Currently just the number which is strong, but that visual would add context for international brand owners landing on the page.

---

## brands.html

**What I built:** Interactive product catalog with 3-dimensional JS filter system (origin × category × retail chain), 11 brand cards with real data attributes for filtering, animated hide/show behavior, live brand count, empty-state handling, and a full inquiry CTA block at the bottom. Filter chips persist state, URL params can pre-set filters.

**SCOUT's influence:** SCOUT identified the missing catalog as "the single most damaging gap" — this page is built entirely around that. The filtering by retail chain (e.g., "show me brands already in Biedronka") is directly from SCOUT's recommendation to serve category managers evaluating IBT.

**One thing I'd improve with more time:** Add a product image area to each brand card. Currently no imagery (IBT's catalog is an image-only PDF with no extractable assets). With real product photography from IBT, these cards would be dramatically more impactful. The card structure already supports an image slot.

---

## for-brands.html

**What I built:** Dedicated brand owner landing page — hero with no nav bar clutter, credibility strip (4 trust signals), "Why Poland?" market data section with 4 animated stats, 4-step visual process timeline, full retail network grid with store counts, 6-brand "brands that trusted IBT" showcase grid, and a full inquiry form (brand name, category, origin, target markets, volume, contact).

**SCOUT's influence:** SCOUT's Top Pick #2 built essentially to spec. Used SCOUT's exact copy recommendation: "Your brand. Poland's shelves." as H1. The "Why Poland?" section uses SCOUT's Polish market growth data (+12%, 38M consumers). The form routes to info@ib-trading.de as SCOUT suggested (Jan Suess, Mannheim operations).

**One thing I'd improve with more time:** Add a case study block between the process timeline and the retail network grid. Even a single real case study — "We took Nocilla from signed contract to 3,200 Biedronka shelves in X months" — would convert brand owner visitors far more effectively than any design element.

---

## for-retailers.html

**What I built:** Retail buyer landing page — page hero with direct retailer copy, "Why work with IBT" 3-column section (authorized mandates / trend-first / supply stability), category coverage grid (5 category tiles with example brands), confirmed retail partner listing grid (6 chains with named products), retailer inquiry form with checkbox category selection.

**SCOUT's influence:** SCOUT's critique of "audience confusion" (everyone getting the same page) is directly addressed here — this page speaks entirely to retail category managers. The specific product/chain pairings in the partner grid (e.g., "Tokimeki at Rossmann 1,500 stores") come from SCOUT's validated data.

**One thing I'd improve with more time:** Add lead time / MOQ information if IBT is willing to share it. A retail buyer deciding whether to engage wants to know "what does a minimum trial order look like?" Answering that on the page removes a reason to delay contact.

---

## about.html

**What I built:** About page with stats strip (4 counters), full company story text, visual timeline (6 milestones: founding → first mandates → EBIT doubling → ESMA → ISM 2024 → today), 3-person leadership team section with initials-avatar placeholders, 4-city global presence grid (Warsaw/Mannheim/London/Singapore), financial health section with 4 navy stat cards, industry memberships, amber CTA strip.

**SCOUT's influence:** SCOUT noted "Financial health — 0.08% insolvency risk and growing EBIT is a trust signal for brand owners." The entire financials section exists because of this insight. The team initials approach (MK, JS, PP) was a direct response to SCOUT's note that "high-res team headshots" need to be requested from IBT — placeholders that look designed, not like a placeholder.

**One thing I'd improve with more time:** Replace the "hiring" note card with a full mini-careers section once IBT provides JD content. The current implementation is a tasteful callout, but an actual careers page would signal growth and attract talent directly from the website.

---

## news.html

**What I built:** News and launches page with a featured ISM Cologne 2024 story block (navy card with key category takeaways), 6 chronological launch cards in a full-width timeline layout (each: product icon, tag, headline, detail text, chain badge with store count), market intelligence section (3 stat cards + signup CTA).

**SCOUT's influence:** SCOUT's Feature #4 (New Arrivals Feed) and Feature #5 (Market Insights Hub) are both implemented here. SCOUT noted that "LinkedIn is the only channel where their expertise surfaces" — this page is the answer to that. Every launch card is based on real events SCOUT documented from LinkedIn posts and trade data.

**One thing I'd improve with more time:** Make each launch card its own indexable URL (e.g., `/news/tokimeki-mochi-rossmann-2024`). Currently they're all on one page which is great for user experience but leaves long-tail SEO value on the table. This requires a CMS or static site generator to implement properly.

---

## contact.html

**What I built:** 3-step segmented contact form (type selection → type-specific questions → contact details), 4 audience types (Retailer / Brand Owner / Press / Other), step indicator with visual progress dots, separate Step 2 branches for each audience type, form submission via Formspree with routing metadata, success state animation, sidebar with Warsaw + Mannheim office cards and social links.

**SCOUT's influence:** SCOUT's Feature #7 (Multi-Step B2B Lead Qualifier) implemented to spec. The routing logic (retailer inquiry → Paolo Pozlutko, brand inquiry → Jan Suess/Mannheim) is based on SCOUT's team data. SCOUT's copy: "Generic contact forms convert at 1-3%. Qualified forms convert at 5-15%" — this is the justification for the complexity of this form.

**One thing I'd improve with more time:** Add per-step validation (check that required fields are filled before advancing). Currently the JS calls nextStep() on click without requiring specific fields — functional but could let empty retailer forms through. The final submit is validated by the browser via `required` attributes, but mid-form validation would improve UX.

---

## animations.js

**What I built:** 10 modular functions: StickyNav (class toggle at 80px), MobileNav (toggle open class), CountUp (easeOutQuart, IntersectionObserver, supports hero + chain counts + stats), ScrollReveal (IntersectionObserver, staggered delays), BrandFilter (multi-dimensional: origin × category × retail, live count, URL param pre-seeding), FormStepper (branch logic by type, step indicator updates, fetch-based Formspree submission, success state), SmoothScroll, ActiveNav (filename-based page detection), Ticker (pause on hover), QueryPrefill (brand name from URL).

**SCOUT's influence:** SCOUT's tech note — "Do NOT rebuild as a SPA" — influenced the JS architecture. Everything in animations.js is progressive enhancement: all pages load with content immediately visible. JS adds behavior on top, but removes nothing if it fails.

**One thing I'd improve with more time:** Add page transition animations between pages. Currently a clean hard cut. A 200ms fade-in on page load would add polish without adding complexity. Easy to add to CSS with `@keyframes fadeIn` on `body`.

---

## [SCOUT, I need input]: Design question

**Should the brand catalog (/brands.html) show product-level imagery (individual product shots) or brand-level imagery (brand logos)?** Currently the cards are text-only with origin flag emojis. IBT's catalog PDF is image-only and can't be extracted. If IBT provides brand logos (SVG or PNG), the cards become dramatically more visually distinctive. If they provide product shots (actual packaging), it becomes a true self-serve catalog. Which would you prioritize requesting from the client?
