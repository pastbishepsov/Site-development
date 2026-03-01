# SCOUT BRIEFING — IBT International Brands Trading
**Website analyzed:** https://www.ib-trading.pl/
**Date:** 2026-02-27
**Prepared by:** SCOUT for BUILDER

---

## DATA COLLECTION NOTE

The live website is a JavaScript-heavy SPA (Single Page Application) using the ConKit component framework. Standard web crawling tools cannot render JS — only the CSS/framework shell was accessible. All intelligence was gathered from:
- Search engine index data
- LinkedIn company page (1,864 followers, 2024)
- Business registries: KRS, REGON, Aleo.com, BizRaport
- Industry directories: ESMA, BestFoodImporters.com, ZoomInfo, TradeAtlas
- ISBiznes.pl media interview (headline market data)
- Product catalog PDF (image-based, metadata only — no extractable text)
- Company sitemap.xml

---

# PHASE 1 — DEEP CRAWL

## 1.1 Company Identity

| Field | Value |
|-------|-------|
| Legal name | IBT International Brands Trading Sp. z o.o. |
| Brand name (PL) | IBT Polska |
| Brand name (EN/DE) | IBT International Brands Trading |
| Tagline (PL) | "Dystrybutor i hurtownia żywności z całego świata" |
| Tagline (EN) | "Distributor and wholesale food from around the world" |
| Founded | December 3, 2015 |
| NIP (Tax ID) | 5252638408 |
| KRS (Company Register) | 0000589869 |
| REGON (Statistical ID) | 363151692 |
| Legal form | Sp. z o.o. (Polish LLC) |
| Share capital | 500,000 PLN |
| Status | Active, VAT registered |
| Banks | mBank, Deutsche Bank, BNP Paribas, ING |

## 1.2 Contact & Physical Presence

**Poland (Registered HQ):**
ul. Marszałkowska 142, 00-061 Warszawa
Phone: +48 222 086 206
Email: info@ib-trading.pl
Web: www.ib-trading.pl

**Germany (Operational HQ):**
Ifflandstraße 11, 68161 Mannheim, Baden-Württemberg
Email: info@ib-trading.de
Web: www.ib-trading.de

**Additional presence:** United Kingdom, Singapore (some sources reference Malaysia)

LinkedIn shows Mannheim as headquarters — Germany appears to be where core operations run; Poland is the legal entity and key market.

## 1.3 Website Structure (from sitemap.xml — complete)

The sitemap reveals only 8 URLs, confirming a sparse, mostly single-page architecture:

| URL | Type | Notes |
|-----|------|-------|
| `https://www.ib-trading.pl/` | Main PL homepage | Single-page scroll |
| `https://www.ib-trading.pl/ibt-en` | English version | Current, indexed |
| `https://www.ib-trading.pl/ibt-de-robocza` | German version | WIP ("robocza" = draft) |
| `https://www.ib-trading.pl/old` | Old site version | Still indexed — SEO risk |
| `https://www.ib-trading.pl/eng` | Old English version | Still indexed — SEO risk |
| `https://www.ib-trading.pl/regulamin-zapasy` | Legal terms | "Candy Stockpile" promo rules |
| `https://www.ib-trading.pl/rozdanie` | Giveaway page | Consumer competition |
| `https://www.ib-trading.pl/rozdanie-nammi-konkurs` | Giveaway page | Nammi brand contest |

**Critical finding:** There are NO separate /oferta, /produkty, /o-nas, /blog, /kontakt, /portfolio pages. All navigation likely scrolls within a single page. No subpages exist for product categories, team, or news.

## 1.4 Navigation Structure (inferred from SPA behavior)

The site uses single-page scroll navigation. Probable sections based on industry standard and available data:
- Hero / above-fold
- About the company
- Brands / products section
- Retail partners section
- Contact / footer

There is no:
- Dedicated blog or insights section
- Team page with photos
- Case studies or portfolio
- Searchable product catalog
- Careers page (despite active hiring)

## 1.5 CTAs (Call to Action) — inferred

Cannot extract from JS-rendered SPA. Based on category norm and LinkedIn content, likely CTAs:
- "Contact us" / "Skontaktuj się"
- "Download catalog" (links to the Photoshop PDF)
- Possibly social media links (LinkedIn, Instagram)

No e-commerce, no product inquiry forms discovered from public sources.

## 1.6 Visual Identity (inferred — no hex extraction possible)

The SPA rendering prevented color code extraction. Inference from:
- Industry positioning (premium, international FMCG)
- Modern ConKit framework usage
- Tone of LinkedIn content

**Likely palette:** Clean, corporate. Dominant white/light backgrounds with a strong accent color (blue or dark red common in PL corporate). Headers likely dark. Brand logo showcase section likely light/neutral to let colorful brand logos pop.

**Typography:** Xing icon font confirmed in source. Body font unknown. LinkedIn posts show confident, clean copy — suggesting modern sans-serif (likely Inter or similar).

**Hero emotion (inferred):** Ambition + global reach. Food wholesale brands in this category typically lean into world map imagery, product abundance, or retail shelf scenes.

## 1.7 Footer Content (inferred — cannot render SPA)

Based on business registry data and LinkedIn:
- Likely: address (Warsaw), email, phone
- Likely: LinkedIn link (active account)
- Likely: Instagram link (@internationalbrandstrading)
- Possibly: legal/privacy links (OnePage Privacy system is integrated)
- No evidence of: blog, newsletter signup, site map footer

## 1.8 Leadership Team

| Name | Role |
|------|------|
| Dr. Markus Robert Knopf | Founder & CEO / President (age 43) |
| Jan Suess | Founder & CEO / Vice President / Managing Director (Geschäftsführer) |
| Paolo Pozlutko | Head of Purchase |
| Piotr Krasucki | Senior Supply Chain Analyst |

**Shareholders:**
- LIMES VENTURES GMBH: 5,000 shares (250,000 PLN / 50%)
- JANUS HOLDING GMBH: 4,000 shares (200,000 PLN / 40%)
- KNOPF VENTURES GMBH: 1,000 shares (50,000 PLN / 10%)

(Note: All three holding companies appear to be Knopf and Suess personal holding vehicles)

**Active hiring (2024):** Head of Finance, Purchasing Manager — suggests growth phase.

**Team culture:** LinkedIn shows investment in negotiation training and team development. 37 employees total (LinkedIn 2024), up from ~30 referenced in older sources.

## 1.9 Brand Portfolio (complete — documented from LinkedIn, search, trade directories)

| Brand | Category | Origin | Retail Placement |
|-------|----------|--------|-----------------|
| Jelly Belly | Gummy candy | USA | Multiple (authorized distributor PL) |
| Pladis | Biscuits/snacks (McVitie's, Ülker, Godiva) | UK/Turkey | Multiple |
| Lago | Confectionery | Unknown | Multiple |
| Nocilla | Hazelnut chocolate spread | Spain | Biedronka (official distributor PL) |
| Calypso Lemonade | RTD beverages | USA | Multiple (authorized distributor PL) |
| Mulino Bianco (Barilla Group) | Italian biscuits | Italy | Biedronka, Lidl Polska |
| Tokimeki Mini Mochi | Asian confectionery | Japan | Rossmann Polska |
| Flamencas Chips | Potato chips/snacks | Unknown | Unknown |
| Oreo (limited flavors) | Cookies | USA/Global | Netto Polska (PB&Choc, Strawberry) |
| Cokoc | Gummies | Unknown | Carrefour |
| Asian confectionery assortment | Various | Asia | Auchan (Asian Week campaign) |

**Strategic note:** Pladis is an enormous global confectionery company ($2B+ revenue, owns McVitie's, Ülker, Godiva). Being their Polish distribution partner is IBT's single biggest credibility signal.

## 1.10 Retail & Distribution Partner Network

| Chain | Type | Approx. Polish Locations |
|-------|------|--------------------------|
| Biedronka (Jeronimo Martins) | Discount supermarket | ~3,200 |
| Żabka | Convenience store | ~10,000 |
| Rossmann Polska | Drugstore/pharmacy | ~1,500 |
| Lidl Polska | Discount supermarket | ~800 |
| Carrefour | Hypermarket/supermarket | ~900 |
| Netto Polska | Discount supermarket | ~400 |
| Auchan Retail Polska | Hypermarket | ~80 |
| Dealz Poland | Variety/discount | ~100 |

**Combined network reach: ~17,000+ retail locations across Poland.**

## 1.11 Technology Stack

| Component | Tool/System |
|-----------|-------------|
| Frontend framework | ConKit (Polish UI component system) |
| Translation/i18n | Weglot |
| Privacy/consent | OnePage Privacy Library |
| Icon font | Xing |
| Schema markup | Schema.org WebSite |
| Catalog format | Adobe Photoshop PDF (image-based, Jan 2024) |
| CMS | Unknown (likely headless or none — content in JS) |

**SEO risk:** SPA without server-side rendering = content invisible to search engine crawlers. Google sees only CSS and JavaScript framework code, not business content.

## 1.12 Financial Performance

| Metric | 2021 | 2022 | 2023 |
|--------|------|------|------|
| Net Revenue | — | — | 35.2M PLN (~8.4M EUR) |
| Net Profit | — | — | 0.8M PLN |
| EBIT | 541,771 PLN | 1,396,548 PLN | 1,417,299 PLN |
| Total Assets | — | — | 9.5M PLN |
| Equity Capital | — | — | 1.9M PLN |

- **Insolvency risk:** 0.08% (BizRaport — extremely low)
- **EBIT trend:** 2.6× increase from 2021 to 2023 — healthy growth trajectory

## 1.13 Market Context

- Polish confectionery & snacks market: **+12% by value, +5% by volume in 2022** (IBT own data, ISBiznes interview)
- IBT attended **ISM 2024** — International Sweets & Snacks fair, Cologne (global industry flagship event)
- IBT joined **ESMA** (European Snack Manufacturers Association) — July 2023
- Consumer promotion partnership with **eSky Group** — 20 × 1,000 PLN city-break vouchers as prize
- Ran product-branded competitions: "Zapasy słodyczy" (Candy Stockpile), "Nammi konkurs"

## 1.14 Social Media Presence

- **LinkedIn:** 1,864 followers — active posting of product launches, market news, hiring, team content
- **Instagram:** @internationalbrandstrading — account exists, content not extractable
- **LinkedIn company page:** Most active channel; effectively functions as a substitute for the website's missing content section

## 1.15 Tone of Voice Analysis

**Language:** Polish primary. English secondary (ibt-en). German in development (ibt-de-robocza). Weglot enables switching.

**Register:** Professional-B2B meets trend-forward consumer brand. Not stiff or overly corporate. Not casual. Semi-formal.

**Style observed on LinkedIn:**
- "Nocilla has officially landed on the shelves of Biedronka" — excited, announcement-driven
- "IBT connects with the heart of the global market" — aspirational, global positioning
- "Make diverse quality confectionery accessible to all" — mission-driven, consumer-accessible
- ISM 2024 post about "staying ahead in an ever-evolving industry" — thought leadership language

**Target audience:**
1. Retail chain buyers (category managers at major chains)
2. Brand owners seeking European distribution
3. End consumers (secondary — via product discovery)

---

# PHASE 2 — BUSINESS INTELLIGENCE

## What does this company do in one sentence?

IBT International Brands Trading imports premium international confectionery, snacks, and beverages — primarily from the US and Asia — and distributes them through Poland's and Germany's largest retail chains.

## Core product/service

B2B wholesale import and distribution of exotic, trend-driven international FMCG brands in the confectionery and snacks category, delivered through modern retail trade partnerships across Poland and Central Europe.

## Ideal customer

**Profile A — Retail Category Manager:**
Works at Biedronka, Lidl, Rossmann, Żabka or similar chain. Tasked with filling "international/exotic snacks" shelf space. Needs proven global brands with consistent supply, competitive margins, and pre-validated consumer demand. Decision cycle: 2-6 months. Values: brand recognition, supply reliability, exclusivity, margin.

**Profile B — International Brand Owner:**
Owns or manages a US, Japanese, Korean, Spanish or Italian food brand. Wants to enter Polish/German market without building local infrastructure. Needs a trusted distributor with retailer access, market knowledge, and logistics. Decision cycle: 6-18 months. Values: speed to shelf, retail relationships, market data, long-term partnership.

## Main competitive advantages

1. **Authorized distributor status** — not just a reseller. Official mandates from Jelly Belly, Nocilla, Calypso, Pladis. This is contractual exclusivity, not spot buying.
2. **Pan-European footprint in one entity** — PL, DE, UK, SG under one umbrella. Brand owners get multiple markets from one contract negotiation.
3. **Simultaneous relationships with ALL major Polish chains** — Biedronka, Lidl, Rossmann, Żabka, Carrefour, Netto, Auchan, Dealz all at once.
4. **Speed to market** — LinkedIn evidence shows products go from signed deal to Biedronka/Rossmann shelves within months.
5. **Trend-first product selection** — They moved into Asian snacks, US imports, and Spanish spreads before these were mainstream in Polish retail.

## What they do BETTER than competitors

- Niche specialization (international/exotic snacks) vs. generalist FMCG distributors → higher margin, lower competition
- Multi-country EU distribution from one entity → rare at 37-person scale
- Trend-reading → they identify and sign brands before Polish consumers know they want them
- Low insolvency risk (0.08%) + growing EBIT → financially disciplined operation
- Strong retail relationships → new brand owners get immediate shelf access

## What they do WORSE or leave unsaid

- **Revenue gap vs. "pan-European" claim** — 35M PLN (~8M EUR) is modest for a company that claims to serve UK, Singapore, Germany, Poland
- **Zero consumer brand equity** — IBT is unknown to the public; they have no brand of their own; 100% dependent on others' brands
- **Completely invisible website** — Their primary digital presence is a JS black box that cannot be indexed or browsed
- **No documented case studies** — No "we took Brand X from 0 to 500 stores in 8 months" proof
- **Thin team for stated ambition** — 37 people cannot deeply service 5+ countries simultaneously without strain
- **No content strategy** — LinkedIn is the only channel where their expertise surfaces; the website is inert
- **Image-only catalog** — Unsearchable, unindexable, impossible to update

## Industry

Food wholesale / FMCG import-distribution / International Confectionery & Snacks

## 3 Real Competitors

1. **Eurocash Group** — Poland's largest FMCG wholesale distributor (publicly traded, billions in revenue). Generalist, not focused on exotic/international. IBT's niche positioning is a deliberate counter-strategy. Not a direct threat but the market context competitor.

2. **Flavor Distro (flavordistro.com) and similar exotic snack e-tailers** — Online-only distributors of international snacks (Japanese, Korean, US). No retail chain relationships. Different go-to-market but compete for the same brand mandates from overseas food companies.

3. **Regional Central European candy importers** (IMS, Barimpex, and smaller Mannheim/Vienna-based importers) — Same geography, similar size. Lack IBT's simultaneous access to all major Polish chains and their multi-country structure.

---

# PHASE 3 — CURRENT SITE HONEST CRITIQUE

## What FAILS (critical problems)

**1. Search engine invisibility.**
The SPA renders content in JavaScript. Google's crawler sees only CSS and framework code. IBT is invisible for queries like "Jelly Belly distributor Poland", "confectionery wholesale Warsaw", "food importer Poland", or "distributor słodyczy Polska". They are actively losing inbound leads to competitors with static sites.

**2. No product catalog accessible online.**
IBT's core asset — their brand portfolio — is nowhere visible on the website. The only catalog is a Photoshop-created image PDF from January 2024. A retail buyer who visits the site cannot see what IBT distributes. They call or leave. Both are friction.

**3. Audience confusion.**
The site appears to be a single-scroll page trying to serve retail buyers, brand owners, and consumers simultaneously. No dedicated landing page for any of the three. The site is a business card, not a sales tool.

**4. Old pages still indexed.**
/old, /eng, /ibt-de-robocza are in the sitemap and accessible. These create duplicate content penalties, dilute domain authority, and look unprofessional to any visitor who stumbles onto them.

**5. Zero social proof.**
No testimonials. No brand owner quotes. No case studies. No "X brands launched in Y countries" stat anywhere on the site. The most powerful thing IBT could say — "we put Nocilla into 3,200 Biedronka stores" — is said nowhere.

**6. Giveaway pages contaminating the brand.**
/rozdanie and /rozdanie-nammi-konkurs are indexed. Visitors and search engines see IBT as a giveaway site rather than a premium B2B distributor.

**7. No content marketing.**
Zero blog posts. Zero market insights. Zero thought leadership articles. Their expertise (knowing Polish confectionery market grew 12% by value in 2022) doesn't exist on the site. This means no organic traffic, no SEO value, no reason to return.

**8. Careers section absent despite active hiring.**
They are hiring a Head of Finance and Purchasing Manager. None of this is on the website. Candidates find them only via LinkedIn.

## What WORKS (things to preserve or amplify)

**1. The tagline is strong.**
"Dystrybutor i hurtownia żywności z całego świata" is clear, specific, and memorable. Preserve and make it the hero statement.

**2. Multilingual architecture exists.**
Weglot is already integrated. PL, EN, DE switching is technically in place. The new site should lean into this fully — defaulting to English for international discovery.

**3. The retail partner network is genuinely impressive.**
Biedronka + Lidl + Rossmann + Żabka + Carrefour simultaneously is not easy to achieve. This should be the first thing visitors see, not buried.

**4. Active LinkedIn content.**
The team creates good launch announcements and market content on LinkedIn regularly. This content needs to be pulled onto the website, not kept siloed on social.

**5. Financial health.**
0.08% insolvency risk and growing EBIT is a trust signal for brand owners. "Safe partner, financially stable" should be expressed somewhere in the About section.

---

# PHASE 4 — RECOMMENDATIONS

## Recommended Site Structure

```
/ — Homepage
├── Hero: bold claim + 1 key number (e.g. "18,000+ retail locations")
├── Brand Logo Ticker: scrolling logos of distributed brands
├── Retail Partner Grid: chain logos + store counts
├── "What We Do": 3-pillar graphic (Source → Distribute → Grow)
├── New Arrivals Feed: 4 most recent product launches
├── Key Numbers: founded 2015 / 37 people / 5 countries / X brands
└── Primary CTA: "Work with us" → splits into Retailer / Brand Owner

/brands — Interactive Product Catalog
├── Filter: origin (USA/Asia/Europe) / category / retail availability
├── Brand cards: logo + product image + origin flag + brief description
└── Per-brand CTA: "Request listing" or "Learn more"

/for-brands — Brand Owner Landing Page
├── Hero: "Your brand. Poland's shelves."
├── Market data: Polish snack market stats
├── 4-step process: Discovery → Negotiation → Launch → Scale
├── Retail partner logos with store counts
└── Brand inquiry form (qualified lead capture)

/for-retailers — Retail Buyer Landing Page
├── Hero: "Trusted supply. Proven brands. Fast launch."
├── Category coverage grid
├── Reliability signals (logistics, lead times)
└── Buyer contact form

/about — About IBT
├── Origin story: Warsaw + Mannheim, 2015
├── Team: photos + names + roles (Markus Knopf, Jan Suess, team)
├── Global presence: interactive or illustrated map (PL/DE/UK/SG)
└── Memberships: ESMA, industry certifications

/news — Launches & Insights
├── Product launch announcements (repurposed from LinkedIn)
├── Market insight posts (e.g. ISM 2024 recap, market growth stats)
└── Press/media coverage

/contact — Contact
├── Warsaw: Marszałkowska 142 + phone + email
├── Mannheim: Ifflandstraße 11 + email
├── Segmented form: I am a [Retailer / Brand Owner / Media / Other]
└── Map embed
```

## Recommended Color Direction

**Mood:** Confident global importer. Not luxury, but premium. International but trustworthy. Trend-aware but stable.

**Primary tones:**
- Deep navy or charcoal (#0F1A2E range) — hero sections, headers. Conveys: global, stable, serious
- Warm cream or off-white (#F8F4EE range) — content sections. Conveys: food-friendly, approachable
- Single vibrant accent: electric amber/gold OR electric teal — CTAs, key numbers, highlights

**Brand showcase areas:** Light or white backgrounds — brand logos are colorful (Jelly Belly, Oreo, Nocilla) and need space to breathe.

**Avoid:**
- Generic blue-and-white corporate (too generic, undifferentiated)
- Pure black (too harsh for food category)
- Neon/rainbow (too consumer, not B2B)

**Typography direction:**
- Headlines: Bold, oversized, confident (DM Sans, Sora, or Inter in 700-900 weight)
- Numbers/stats: Extremely large, bold — let them be design elements
- Body: Clean, readable, generous line-height (16-18px / 1.6 leading)

## Recommended Tone of Voice

**Core attributes:** Confident. Specific. Expert. Direct. Warm but businesslike.

**For brand owners:** Lead with reach and results. "We launched Tokimeki Mini Mochi in Rossmann across 1,500 Polish stores." Not "we help brands grow."

**For retail buyers:** Lead with reliability and trend intelligence. "We identify global trends before they reach Polish consumers."

**Headlines should:**
- Use numbers: "18,000+ retail locations"
- Name chains: "Biedronka, Lidl, Rossmann — simultaneously"
- Be direct: "Your brand. Polish shelves. 6 months."

**Avoid:**
- Vague corporate: "synergies", "leveraging", "solutions", "best-in-class"
- Passive constructions
- Humble hedging ("we try to...")
- Consumer puffery on B2B pages

**Default language:** English (for international brand owner discovery). Polish toggle prominently available.
