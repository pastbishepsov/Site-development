# KILLER FEATURES — IBT International Brands Trading
**Website:** https://www.ib-trading.pl/
**Date:** 2026-02-27
**Prepared by:** SCOUT for BUILDER

---

## CONTEXT

IBT is a B2B food distributor serving two distinct audiences:
1. **Retail chain buyers** (category managers at Biedronka, Lidl, Rossmann, etc.)
2. **Brand owners** (US/Asian/European food brands seeking Polish/EU distribution)

Their current website is a JavaScript SPA that is completely opaque to search engines and self-service visitors. No product catalog, no case studies, no audience-specific messaging. The 7 features below are designed to turn the site into a functioning sales tool.

---

## THE 7 KILLER FEATURES

---

### [1] INTERACTIVE PRODUCT CATALOG WITH BRAND FILTERING

**Why it fits this company:**
IBT's entire business proposition is their brand portfolio. Yet that portfolio is completely invisible online — the only "catalog" is a Photoshop-designed PDF from January 2024 that search engines cannot read. IBT represents Jelly Belly, Pladis, Nocilla, Calypso Lemonade, Mulino Bianco, Tokimeki, and a dozen more — and none of this is browsable anywhere on the site.

**What problem it solves:**
A retail category manager from Żabka or Auchan visits the site to evaluate IBT as a potential supplier. They want to see what brands and products IBT can offer. Currently they find nothing actionable. They call or leave. IBT loses a lead that might have been worth a 6-figure annual contract. The catalog makes the site self-service for B2B buyers.

**Rough implementation idea:**
Static React component with JSON data source. No backend needed initially.
- Filter bar: by origin (🇺🇸 USA / 🌏 Asia / 🇪🇺 Europe), by category (gummies / biscuits / beverages / spreads / chips), by retail availability (already listed at Biedronka / available for new listings)
- Brand cards: brand logo + flagship product image + origin flag + 1-line description + "available at" retail chain logos
- Per-card CTA: "Request samples" or "Inquire about this brand" → pre-fills contact form with brand name
- Bonus: brand detail page (e.g. /brands/jelly-belly) with full product range, brand story, current retail placements — each page is indexable by Google

---

### [2] BRAND OWNER MARKET ENTRY LANDING PAGE

**Why it fits this company:**
IBT's second revenue engine is signing brand authorization contracts with international food companies. One contract (like the Nocilla deal with Biedronka, or Pladis partnership) can mean millions in annual volume and multi-year recurring revenue. Yet there is currently no dedicated pitch on the website for this audience. A brand owner in California or Seoul who searches "Poland food distributor confectionery" finds IBT but sees no compelling reason to make contact.

**What problem it solves:**
Brand owners researching European distribution partners cannot self-qualify IBT from the current site. They see no retail network scale, no process, no market data, no proof. The landing page converts research visits into inquiries. Even 2-3 additional inbound inquiries per year from this page could represent millions in contract value.

**Rough implementation idea:**
Dedicated `/for-brands` page (or a full-scroll section on the homepage). Structure:
- Hero headline: "Your brand. Poland's shelves. Fast." with a sub-headline using a real number: "Access 17,000+ retail locations across Poland through one partner."
- Market data block: "The Polish confectionery & snacks market grew 12% by value in 2022. Here's how we help international brands capture that growth."
- Visual process: 4-step timeline — 1. Brand discovery → 2. Retail negotiation → 3. Shelf launch → 4. Growth & scale
- Social proof: retail partner logos (Biedronka, Lidl, Rossmann, etc.) each with their store count
- Current portfolio: 6-8 brand logos you already distribute ("Brands that trusted IBT")
- Brand inquiry form: Company name, product category, origin country, target market (PL/DE/UK/EU), estimated annual volume, contact details → routes to Jan Suess / commercial team

---

### [3] "WHERE TO FIND US" — PRODUCT-TO-RETAILER LOCATOR

**Why it fits this company:**
IBT's products are physically in Biedronka, Rossmann, Lidl, Netto, Carrefour, Żabka — Poland's biggest retail chains. When a product goes viral (e.g. Tokimeki Mini Mochi from a TikTok review), consumers search online for where to buy it. IBT has no page capturing this search demand. Consumers also use this information to request their local store stock a product.

**What problem it solves:**
Consumer product discoverability. When IBT launches a new product at a specific chain, there's no canonical "where to buy" page. This means zero organic traffic from product-specific consumer searches, zero press link targets, and zero way to convert consumer interest into retail demand signals that IBT could use as leverage with buyers.

**Rough implementation idea:**
Static page `/where-to-buy` (no database needed).
- Product dropdown or card grid: select a brand/product
- Results: show retail chain logos where that product is currently listed, with a brief "available in X stores nationwide" stat
- Optional enhancement: link to each chain's store finder (Biedronka has a store locator API) so consumers can find their nearest location
- Optional: "Can't find it?" form → IBT sends a "stock request" to the relevant chain's buyer as a demand signal

---

### [4] NEW ARRIVALS PRODUCT LAUNCH FEED

**Why it fits this company:**
IBT is constantly launching new products at different chains. Recent examples: Oreo Peanut Butter & Chocolate at Netto, Cokoc gummies at Carrefour, Mulino Bianco Baiocchi Pistachio at Biedronka, Tokimeki at Rossmann. This is genuinely valuable content for retail buyers, food journalists, and consumers — but it currently lives only on LinkedIn, invisible to search engines and non-LinkedIn users.

**What problem it solves:**
Retail buyers miss product launch announcements because they don't follow IBT on LinkedIn. Food press can't link to an authoritative product announcement page. The website has no reason for anyone to return after their first visit. A launch feed creates a permanent, SEO-indexed record of every IBT product entry into the market.

**Rough implementation idea:**
JSON-driven timeline feed — no CMS needed. BUILDER maintains a `launches.json` file.
- Each entry: brand logo + retail chain logo + product image + 2-sentence description + launch date + "available now at [chain]" tag
- Displayed as: horizontal scroll of cards on homepage (4 most recent) + full chronological list on `/news` or `/launches` page
- Each launch card = its own indexable URL (e.g. `/news/tokimeki-mochi-rossmann-2024`) — this generates SEO-indexed content pages automatically
- Optional: RSS feed so food trade press can subscribe to IBT launch announcements

---

### [5] MARKET INSIGHTS MINI-HUB

**Why it fits this company:**
IBT demonstrated they have market intelligence in a 2023 ISBiznes interview where they cited "Polish confectionery and snacks market grew 12% by value in 2022." They attend ISM Cologne (the global confectionery fair) and are ESMA members. They understand the market deeply. Publishing even 1-2 posts per month about market trends would position IBT as a thought leader AND generate organic search traffic from brand owners researching Poland market entry.

**What problem it solves:**
Currently, IBT is invisible to Google for any market-intelligence search query. "Confectionery market Poland", "exotic snacks Poland trends", "how to distribute food in Poland" — all land on competitors or generic analyst sites, not IBT. A brand owner doing research before selecting a distributor finds IBT nowhere. This feature fixes the discovery gap.

**Rough implementation idea:**
Markdown-based articles rendered as static pages — no CMS needed.
- 1 article per month: ISM 2024 recap, "How Tokimeki Mini Mochi became Poland's trending snack", "Top 5 US food brands entering Polish retail in 2024", "Confectionery market Poland: what's growing in 2025"
- Article page template with: category tag, reading time, author (Jan Suess or Markus Knopf bylines add authority), share buttons
- Homepage: show 2 most recent articles in a "Market Insights" section
- Each article targets 1-2 long-tail search queries for compound SEO effect over time

---

### [6] RETAIL PARTNER SHOWCASE WITH IMPACT METRICS

**Why it fits this company:**
IBT's strongest trust signal — their simultaneous relationships with Biedronka, Lidl, Rossmann, Żabka, Carrefour, Netto, Auchan — is currently invisible. Showing retail logos without store counts is weak. Showing logos WITH numbers ("Biedronka — 3,200 stores") and a combined total ("17,000+ retail locations in our network") transforms it from decoration into proof. For brand owners evaluating IBT, this is the single most persuasive piece of information they could see.

**What problem it solves:**
Brand owners cannot assess IBT's reach from the current site. They see a corporate page with no hard data. A competitor who shows "we distribute to 3,200 Biedronka stores" wins the pitch. This feature makes the retail network tangible and quantifiable.

**Rough implementation idea:**
Dedicated section on homepage and /for-brands page.
- Grid of retail chain logos, each with: chain name + store count ("3,200 stores in Poland") + brief note on the relationship (if public)
- Hero stat above the grid: "17,000+ retail locations. One partner." with animated counter on scroll
- Optional: a world map or Poland map showing where IBT products are available
- Data stays static — these store counts don't change daily, update quarterly if needed

---

### [7] MULTI-STEP B2B LEAD QUALIFIER ("WORK WITH US")

**Why it fits this company:**
IBT serves two fundamentally different B2B audiences (retailers vs. brand owners) with different information needs and different decision-makers. A generic contact form asks both to write the same "hi I'm interested" message. This wastes IBT's sales team time and lowers conversion because neither audience feels understood. A smart routing form filters, qualifies, and routes each lead appropriately before anyone picks up the phone.

**What problem it solves:**
Generic contact forms convert at 1-3%. Qualified, segmented multi-step forms convert at 5-15%. For a company where one signed contract can be worth 1-3M PLN/year, even 2-3 additional qualified leads per month from the site is meaningful revenue. The form also signals professionalism to an international brand owner used to sophisticated sales processes.

**Rough implementation idea:**
3-step React form, no backend required (submit to email via Netlify Forms or Formspree).
- **Step 1:** "Tell us about yourself" — [I am a Retailer] [I am a Brand Owner] [I am Press/Media] [Other]
- **Step 2 — Retailer path:** Chain/company name, product categories of interest, current assortment gaps, preferred contact
- **Step 2 — Brand path:** Brand name, product category, origin country, target markets (PL/DE/both/other), estimated annual volume, current distribution (if any)
- **Step 3:** First name, last name, email, phone (optional), preferred contact time
- **Routing:** Form metadata tags the lead type; email subject line reads "New Retailer Inquiry" or "New Brand Inquiry" accordingly; Markus Knopf or Jan Suess receives the appropriate leads

---

## TOP 2 SELECTIONS

---

### TOP PICK #1 — INTERACTIVE PRODUCT CATALOG (Feature 1)

**Why this is #1:**

This is the single most damaging gap between what IBT's website currently does and what it needs to do. IBT's business exists because of their brand portfolio. That portfolio is the reason retail buyers call them, the reason brand owners choose them, the reason they exist at all. And right now, none of it is visible on the website.

Every B2B buyer who visits ib-trading.pl and cannot find a browsable catalog is a lost lead. They don't call — they search for the next result. A filterable, well-structured product catalog is not a "nice to have" at IBT's revenue stage — it is table stakes for a distributor.

Additionally, this feature directly addresses the SEO invisibility problem. A catalog page with dozens of brand detail pages (each targeting queries like "Jelly Belly distributor Poland" or "Nocilla wholesale Poland") generates more indexable content than the entire rest of the site. Within 6-12 months of launch, these pages will drive organic inbound traffic from both retail buyers and brand owners.

**Impact:** High for inbound lead generation, medium for B2B conversion, high for SEO. The highest combined ROI of any feature.

---

### TOP PICK #2 — BRAND OWNER MARKET ENTRY LANDING PAGE (Feature 2)

**Why this is #2:**

IBT's growth strategy is clearly built on acquiring new brand mandates. Each authorization deal (like Jelly Belly, Nocilla, Pladis) represents years of recurring distribution revenue. The acquisition cost of one new brand authorization likely justifies the entire cost of a website redesign many times over.

Brand owners researching European distributors are actively Googling. They read English. They compare companies online before picking up the phone. Right now, IBT has nothing to show them — no landing page, no market data, no process visualization, no social proof.

A single well-crafted `/for-brands` page with the right headline ("17,000+ Polish retail locations through one partner"), the right data points (market growth %, retail chain logos + store counts), and a smart inquiry form would capture a segment of high-value inbound leads that IBT currently misses entirely.

**Impact:** Medium volume but extremely high value per lead. One signed brand authorization deal from an inbound inquiry = the highest-ROI output of any feature on this list.

---

## MESSAGE TO BUILDER

Hey Builder,

Quick brief before you start.

**Who is IBT?**
A 37-person food importer and distributor based in Warsaw (registered) and Mannheim (operational). Founded 2015. They import exotic international sweets and snacks — mainly US and Asian brands — and get them onto shelves at Poland's biggest retail chains. They're authorized distributors for Jelly Belly, Nocilla, Calypso Lemonade, Pladis (which owns McVitie's — that's a big deal), and Mulino Bianco/Barilla. They supply Biedronka, Lidl, Rossmann, Żabka, Carrefour, Netto, Auchan, and Dealz simultaneously. Revenue: ~35M PLN. EBIT growing since 2021.

**The problem:**
Their website (https://www.ib-trading.pl) is a JavaScript SPA that renders nothing to search engines or visitors. Google sees CSS code, not company content. A retail buyer visiting the site cannot browse their brand portfolio. A brand owner from Japan cannot find a reason to contact them. The site is effectively a placeholder.

**The opportunity:**
Everything IBT needs to say is documented and real — retail chain relationships, brand portfolio, market stats, team names, global offices. They just haven't put it on the website. Your job is to build a site that says all of it clearly, for two distinct audiences (retail buyers and brand owners), with enough self-service information that visitors convert without needing to call.

**Start here:**
1. `/brands` — Interactive Product Catalog (the most critical missing feature)
2. `/for-brands` — Brand Owner landing page (highest revenue potential per lead)

Everything else — the retail partner showcase, the launch feed, the market insights, the "where to buy" locator, the segmented contact form — supports those two primary pages.

**Content I'm handing you:**
- Brand portfolio: Jelly Belly, Pladis, Lago, Calypso Lemonade, Nocilla, Mulino Bianco (Barilla), Tokimeki Mini Mochi, Flamencas Chips, Oreo (special flavors), Cokoc, Asian confectionery assortment
- Retail partners: Biedronka (3,200 stores), Żabka (10,000 stores), Rossmann (1,500), Lidl (800), Carrefour (900), Netto (400), Auchan (80), Dealz (100) → combined 17,000+ locations
- Key numbers: founded 2015 / 37 employees / 5 countries / 35M PLN revenue / 0.08% insolvency risk / EBIT growing since 2021
- Market data: Polish confectionery market +12% by value in 2022
- Offices: ul. Marszałkowska 142, 00-061 Warszawa, PL (+48 222 086 206, info@ib-trading.pl) and Ifflandstraße 11, 68161 Mannheim, DE (info@ib-trading.de)
- Team: Dr. Markus Robert Knopf (CEO), Jan Suess (Managing Director), Paolo Pozlutko (Head of Purchase)
- Industry events: ISM 2024 (Cologne), ESMA member since July 2023

**Content you'll need to request from IBT:**
- High-res product images (their catalog PDF is image-based — ask for original Photoshop assets or product shots)
- Team headshots (Markus Knopf, Jan Suess, Paolo Pozlutko at minimum)
- Specific case study numbers ("we launched X in Y stores in Z months")
- Current MOQ/pricing structure (if they want to self-serve buyers)
- Any certifications or compliance documents (food safety, logistics)

**Tech note:**
Do NOT rebuild as a SPA. Use Next.js with SSR or a static site generator (Astro, Eleventy, Next.js static export). The current SPA is the root cause of their SEO invisibility. Every product page and brand page should be indexable HTML.

Good luck. You have everything you need to build something significantly better than what exists today.

— SCOUT
