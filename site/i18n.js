/**
 * IBT International Brands Trading — i18n.js
 * Language support: EN · PL · DE
 * Usage: add data-i18n="key" to any element to make it translatable.
 *        add data-i18n-placeholder="key" to inputs for placeholder translation.
 *        add data-i18n-title="key" to set document.title per page.
 */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────
     TRANSLATION TABLE
  ───────────────────────────────────────────── */
  var T = {

    /* ══ COMMON — nav, footer, shared buttons ══ */
    'nav.brands':       { en: 'Brands',        pl: 'Marki',        de: 'Marken' },
    'nav.forRetailers': { en: 'For Retailers',  pl: 'Dla Sieci',    de: 'Für Händler' },
    'nav.forBrands':    { en: 'For Brands',     pl: 'Dla Marek',    de: 'Für Marken' },
    'nav.about':        { en: 'About',          pl: 'O nas',        de: 'Über uns' },
    'nav.news':         { en: 'News',           pl: 'Aktualności',  de: 'Neuigkeiten' },
    'nav.cta':          { en: 'Work with us',   pl: 'Współpracuj z nami', de: 'Zusammenarbeiten' },

    'footer.tagline':   {
      en: 'IBT International Brands Trading — authorized distributor of premium international confectionery, snacks, and beverages in Poland and across Central Europe since 2015.',
      pl: 'IBT International Brands Trading — autoryzowany dystrybutor premium międzynarodowych słodyczy, przekąsek i napojów w Polsce i całej Europie Środkowej od 2015 roku.',
      de: 'IBT International Brands Trading — autorisierter Distributor für internationale Süßwaren, Snacks und Getränke in Polen und Mitteleuropa seit 2015.'
    },
    'footer.navigate':   { en: 'Navigate',       pl: 'Nawigacja',    de: 'Navigation' },
    'footer.link.catalog':   { en: 'Brand Catalog',     pl: 'Katalog Marek',   de: 'Markenkatalog' },
    'footer.link.retailers': { en: 'For Retailers',     pl: 'Dla Sieci',       de: 'Für Händler' },
    'footer.link.brands':    { en: 'For Brand Owners',  pl: 'Dla Właścicieli Marek', de: 'Für Markeninhaber' },
    'footer.link.about':     { en: 'About IBT',         pl: 'O IBT',           de: 'Über IBT' },
    'footer.link.news':      { en: 'News & Launches',   pl: 'Aktualności',     de: 'Neuigkeiten' },
    'footer.link.contact':   { en: 'Contact',           pl: 'Kontakt',         de: 'Kontakt' },
    'footer.waw.title':  { en: 'Warsaw, PL',    pl: 'Warszawa, PL',  de: 'Warschau, PL' },
    'footer.waw.role':   { en: 'Registered HQ', pl: 'Siedziba rejestrowa', de: 'Eingetragener Sitz' },
    'footer.man.title':  { en: 'Mannheim, DE',  pl: 'Mannheim, DE',  de: 'Mannheim, DE' },
    'footer.man.role':   { en: 'Operations HQ', pl: 'Centrala operacyjna', de: 'Operativer Hauptsitz' },
    'footer.copyright': {
      en: '© 2026 IBT International Brands Trading Sp. z o.o. All rights reserved.',
      pl: '© 2026 IBT International Brands Trading Sp. z o.o. Wszelkie prawa zastrzeżone.',
      de: '© 2026 IBT International Brands Trading Sp. z o.o. Alle Rechte vorbehalten.'
    },

    'btn.workWithUs':    { en: 'Work with us',            pl: 'Współpracuj z nami',        de: 'Zusammenarbeiten' },
    'btn.viewCatalog':   { en: 'View full catalog — 11 brands', pl: 'Pełny katalog — 11 marek', de: 'Vollständiger Katalog — 11 Marken' },
    'btn.seeAllLaunches':{ en: 'See all launches',        pl: 'Wszystkie premiery',         de: 'Alle Launches' },
    'btn.startConversation': { en: 'Start a conversation', pl: 'Rozpocznij rozmowę',        de: 'Gespräch beginnen' },
    'btn.browseBrands':  { en: 'Browse our brands',       pl: 'Przeglądaj nasze marki',     de: 'Unsere Marken entdecken' },
    'btn.getInTouch':    { en: 'Get in touch',            pl: 'Skontaktuj się',              de: 'Kontakt aufnehmen' },
    'btn.send':          { en: 'Send inquiry →',          pl: 'Wyślij zapytanie →',          de: 'Anfrage senden →' },
    'btn.sendMessage':   { en: 'Send message →',          pl: 'Wyślij wiadomość →',          de: 'Nachricht senden →' },
    'btn.iAmRetailer':   { en: "I'm a retailer",          pl: 'Jestem siecią handlową',      de: 'Ich bin Händler' },
    'btn.iOwnBrand':     { en: 'I own a brand',           pl: 'Posiadam markę',              de: 'Ich besitze eine Marke' },
    'btn.discussListing':{ en: 'Discuss a listing',       pl: 'Omów listowanie',             de: 'Listung besprechen' },
    'btn.requestMarket': { en: 'Request market updates',  pl: 'Zamów aktualizacje rynkowe',  de: 'Marktberichte anfordern' },

    /* ══ INDEX — homepage ══ */
    'index.eyebrow':    {
      en: "Poland's international food distributor",
      pl: 'Polski dystrybutor żywności ze świata',
      de: 'Polens internationaler Lebensmitteldistributor'
    },
    'index.hero.unit':  {
      en: 'retail locations across Poland',
      pl: 'punktów sprzedaży w Polsce',
      de: 'Einzelhandelsstandorte in Polen'
    },
    'index.hero.sub':   {
      en: 'One partner. All major chains. Authorized distributor for Jelly Belly, Pladis, Nocilla, and 8 more global brands.',
      pl: 'Jeden partner. Wszystkie główne sieci. Autoryzowany dystrybutor Jelly Belly, Pladis, Nocilla i 8 innych marek.',
      de: 'Ein Partner. Alle großen Ketten. Autorisierter Distributor für Jelly Belly, Pladis, Nocilla und 8 weitere Marken.'
    },
    'index.hero.cta1':  { en: 'For Brand Owners',   pl: 'Dla Marek',        de: 'Für Markeninhaber' },
    'index.hero.cta2':  { en: 'For Retailers',       pl: 'Dla Sieci',        de: 'Für Händler' },
    'index.retail.eyebrow': { en: 'Distribution network', pl: 'Sieć dystrybucji', de: 'Distributionsnetzwerk' },
    'index.retail.h2':  {
      en: 'Active in every major Polish chain — simultaneously',
      pl: 'Aktywni we wszystkich głównych polskich sieciach — jednocześnie',
      de: 'Aktiv in allen großen polnischen Ketten — gleichzeitig'
    },
    'index.retail.p':   {
      en: "We hold active trading relationships with all eight of Poland's leading retail chains. For brand owners, this means your product can reach the entire Polish market through a single distribution partner.",
      pl: 'Utrzymujemy aktywne relacje handlowe ze wszystkimi ośmioma wiodącymi sieciami handlowymi w Polsce. Dla właścicieli marek oznacza to, że Twój produkt może dotrzeć do całego polskiego rynku przez jednego dystrybutora.',
      de: 'Wir unterhalten aktive Handelsbeziehungen mit allen acht führenden polnischen Einzelhandelsketten. Für Markeninhaber bedeutet dies, dass Ihr Produkt den gesamten polnischen Markt über einen einzigen Distributionspartner erreichen kann.'
    },
    'index.retail.total': {
      en: 'total retail locations in our active distribution network',
      pl: 'punktów sprzedaży w naszej aktywnej sieci dystrybucji',
      de: 'Einzelhandelsstandorte in unserem aktiven Distributionsnetzwerk'
    },
    'index.brands.eyebrow': { en: 'Brand portfolio', pl: 'Portfolio marek', de: 'Markenportfolio' },
    'index.brands.h2':  {
      en: 'What we bring to Polish shelves',
      pl: 'Co trafia na polskie półki',
      de: 'Was wir in polnische Regale bringen'
    },
    'index.brands.p':   {
      en: 'IBT holds authorized distribution mandates — not spot-buying relationships — for 11 international brands across confectionery, snacks, and beverages.',
      pl: 'IBT posiada autoryzowane mandaty dystrybucyjne — nie relacje spot-buying — dla 11 międzynarodowych marek z kategorii słodyczy, przekąsek i napojów.',
      de: 'IBT hält autorisierte Distributionsmandate — keine Spot-Buying-Beziehungen — für 11 internationale Marken in den Bereichen Süßwaren, Snacks und Getränke.'
    },
    'index.split.retailer.eyebrow': { en: 'For retail buyers',  pl: 'Dla kupców sieci',     de: 'Für Einkäufer' },
    'index.split.retailer.h2':      {
      en: 'Proven brands.<br>Reliable supply.<br>Fast launch.',
      pl: 'Sprawdzone marki.<br>Pewne dostawy.<br>Szybkie wdrożenie.',
      de: 'Bewährte Marken.<br>Zuverlässige Versorgung.<br>Schneller Start.'
    },
    'index.split.retailer.p':       {
      en: "You need brands your customers already know and want. We bring them, stock them, and support the listing — from day one. We work simultaneously with all major Polish chains.",
      pl: 'Potrzebujesz marek, które Twoi klienci już znają i chcą. Dostarczamy je, magazynujemy i wspieramy listowanie — od pierwszego dnia. Pracujemy jednocześnie ze wszystkimi głównymi sieciami.',
      de: 'Sie brauchen Marken, die Ihre Kunden bereits kennen und wollen. Wir liefern sie, bevorraten sie und unterstützen die Listung — vom ersten Tag an. Wir arbeiten gleichzeitig mit allen großen polnischen Ketten.'
    },
    'index.split.brand.eyebrow': { en: 'For brand owners',   pl: 'Dla właścicieli marek', de: 'Für Markeninhaber' },
    'index.split.brand.h2':      {
      en: 'Your brand.<br>Poland\'s shelves.<br>6 months.',
      pl: 'Twoja marka.<br>Polskie półki.<br>6 miesięcy.',
      de: 'Ihre Marke.<br>Polens Regale.<br>6 Monate.'
    },
    'index.split.brand.p':       {
      en: "We take your brand from signed mandate to retail shelf in as little as three to six months — with relationships across all 8 major Polish chains, already in place.",
      pl: 'Wprowadzamy Twoją markę od podpisania mandatu do półki sklepowej w ciągu zaledwie 3–6 miesięcy — z gotowymi relacjami we wszystkich 8 głównych sieciach.',
      de: 'Wir bringen Ihre Marke vom unterzeichneten Mandat bis ins Regal in nur drei bis sechs Monaten — mit bestehenden Beziehungen zu allen 8 großen polnischen Ketten.'
    },
    'index.stats.founded':  { en: 'Year founded',   pl: 'Rok założenia',    de: 'Gründungsjahr' },
    'index.stats.people':   { en: 'Team members',   pl: 'Członkowie zespołu', de: 'Teammitglieder' },
    'index.stats.revenue':  { en: 'Annual revenue', pl: 'Roczne przychody', de: 'Jahresumsatz' },
    'index.stats.markets':  { en: 'Countries active', pl: 'Aktywne kraje',  de: 'Aktive Länder' },
    'index.signal.quote':   {
      en: 'Polish confectionery &amp; snacks market grew <em>+12% by value</em> in 2022. We identified that trajectory in 2015.',
      pl: 'Polski rynek słodyczy i przekąsek urósł o <em>+12% wartościowo</em> w 2022 roku. My zidentyfikowaliśmy ten trend już w 2015.',
      de: 'Der polnische Süßwaren- und Snackmarkt wuchs <em>+12% wertmäßig</em> im Jahr 2022. Wir erkannten diese Entwicklung bereits 2015.'
    },
    'index.launches.eyebrow': { en: 'Latest arrivals',  pl: 'Najnowsze premiery', de: 'Neueste Produkte' },
    'index.launches.h2':    {
      en: 'From our shelves — recently launched',
      pl: 'Z naszych półek — ostatnio wprowadzone',
      de: 'Von unseren Regalen — kürzlich gestartet'
    },
    'index.launches.p':     {
      en: 'New brands and products reach Polish consumers every month. These are our most recent shelf launches.',
      pl: 'Nowe marki i produkty trafiają co miesiąc do polskich konsumentów. Oto nasze najnowsze debiuty.',
      de: 'Neue Marken und Produkte erreichen jeden Monat polnische Verbraucher. Dies sind unsere neuesten Regaleinführungen.'
    },
    'index.cta.h2':   {
      en: 'Ready to work together?',
      pl: 'Gotowi do współpracy?',
      de: 'Bereit zur Zusammenarbeit?'
    },
    'index.cta.p':    {
      en: "Whether you're a retail buyer sourcing new brands or a food company looking to enter Poland — let's start the conversation.",
      pl: 'Niezależnie czy jesteś kupcem szukającym nowych marek, czy firmą spożywczą planującą wejście na rynek polski — zacznijmy rozmowę.',
      de: 'Ob Sie ein Einkäufer sind, der neue Marken sucht, oder ein Lebensmittelunternehmen, das in Polen eintreten möchte — lassen Sie uns ein Gespräch beginnen.'
    },

    /* ══ BRANDS PAGE ══ */
    'brands.hero.eyebrow': { en: 'Our distribution portfolio', pl: 'Nasze portfolio dystrybucyjne', de: 'Unser Distributionsportfolio' },
    'brands.hero.h1':      {
      en: 'International brands.<br>Polish shelves.',
      pl: 'Międzynarodowe marki.<br>Polskie półki.',
      de: 'Internationale Marken.<br>Polnische Regale.'
    },
    'brands.hero.p':       {
      en: 'IBT holds authorized distribution mandates for 11 global brands across confectionery, snacks, and beverages. Browse the full portfolio and inquire about any brand.',
      pl: 'IBT posiada autoryzowane mandaty dystrybucyjne dla 11 globalnych marek z kategorii słodyczy, przekąsek i napojów. Przeglądaj pełne portfolio i pytaj o dowolną markę.',
      de: 'IBT hält autorisierte Distributionsmandate für 11 globale Marken aus Süßwaren, Snacks und Getränken. Durchsuchen Sie das vollständige Portfolio und fragen Sie nach jeder Marke.'
    },
    'brands.filter.origin':   { en: 'Origin',               pl: 'Pochodzenie',      de: 'Herkunft' },
    'brands.filter.category': { en: 'Category',             pl: 'Kategoria',        de: 'Kategorie' },
    'brands.filter.retail':   { en: 'Retail availability',  pl: 'Dostępność',       de: 'Verfügbarkeit' },
    'brands.filter.all':      { en: 'All origins',          pl: 'Wszystkie',        de: 'Alle' },
    'brands.filter.allCat':   { en: 'All categories',       pl: 'Wszystkie kat.',   de: 'Alle Kat.' },
    'brands.filter.allRetail':{ en: 'All',                  pl: 'Wszystkie',        de: 'Alle' },
    'brands.filter.usa':      { en: '🇺🇸 USA',               pl: '🇺🇸 USA',           de: '🇺🇸 USA' },
    'brands.filter.asia':     { en: '🌏 Asia',               pl: '🌏 Azja',           de: '🌏 Asien' },
    'brands.filter.europe':   { en: '🇪🇺 Europe',            pl: '🇪🇺 Europa',        de: '🇪🇺 Europa' },
    'brands.filter.gummies':  { en: 'Gummies &amp; Candy',  pl: 'Żelki i cukierki', de: 'Gummibärchen &amp; Süßigkeiten' },
    'brands.filter.biscuits': { en: 'Biscuits &amp; Snacks',pl: 'Ciastka i przekąski', de: 'Kekse &amp; Snacks' },
    'brands.filter.beverages':{ en: 'Beverages',            pl: 'Napoje',           de: 'Getränke' },
    'brands.filter.spreads':  { en: 'Spreads',              pl: 'Pasty i kremy',    de: 'Aufstriche' },
    'brands.filter.chips':    { en: 'Chips',                pl: 'Chipsy',           de: 'Chips' },
    'brands.filter.newListing':{ en: 'Available for new listings', pl: 'Dostępne dla nowych sieci', de: 'Für neue Listungen verfügbar' },
    'brands.filter.showing':  { en: 'Showing',              pl: 'Wyświetla',        de: 'Zeigt' },
    'brands.showing':         { en: 'brands',               pl: 'marek',            de: 'Marken' },
    'brands.cta.inquire':     { en: 'Inquire about this brand', pl: 'Zapytaj o tę markę', de: 'Über diese Marke anfragen' },
    'brands.cta.inquireRange':{ en: 'Inquire about this range', pl: 'Zapytaj o ten asortyment', de: 'Über diese Range anfragen' },
    'brands.noResults.h3':    {
      en: 'No brands match your filters.',
      pl: 'Brak marek spełniających filtry.',
      de: 'Keine Marken entsprechen Ihren Filtern.'
    },
    'brands.noResults.p':     {
      en: 'Try a different filter combination, or <a href="contact.html" style="color:var(--amber-dark);font-weight:600;">contact us</a> to ask about a specific brand or product category.',
      pl: 'Spróbuj innej kombinacji filtrów lub <a href="contact.html" style="color:var(--amber-dark);font-weight:600;">skontaktuj się z nami</a> w sprawie konkretnej marki.',
      de: 'Versuchen Sie eine andere Filterkombination oder <a href="contact.html" style="color:var(--amber-dark);font-weight:600;">kontaktieren Sie uns</a> für eine bestimmte Marke.'
    },
    'brands.cta.block.eyebrow':{ en: "Don't see what you need?", pl: 'Nie widzisz tego, czego szukasz?', de: 'Nicht gefunden, was Sie suchen?' },
    'brands.cta.block.h3':    {
      en: 'We source new brands every quarter.',
      pl: 'Pozyskujemy nowe marki co kwartał.',
      de: 'Wir beschaffen jeden Quartal neue Marken.'
    },
    'brands.cta.block.p':     {
      en: "If you're a retailer looking for a specific product category, or a brand owner wanting to discuss distribution — we want to hear from you.",
      pl: 'Jeśli jesteś siecią handlową szukającą konkretnej kategorii produktów lub właścicielem marki chcącym omówić dystrybucję — chcemy to usłyszeć.',
      de: 'Wenn Sie ein Händler auf der Suche nach einer bestimmten Produktkategorie sind oder ein Markeninhaber, der die Distribution besprechen möchte — wir freuen uns von Ihnen zu hören.'
    },
    'brands.availableAt':     { en: 'Available at:', pl: 'Dostępne w:', de: 'Erhältlich bei:' },
    'brands.status':          { en: 'Status:',       pl: 'Status:',    de: 'Status:' },
    'brands.newListing':      { en: '✦ New listing available', pl: '✦ Dostępne dla nowych sieci', de: '✦ Neue Listung verfügbar' },

    /* ══ FOR BRANDS PAGE ══ */
    'forBrands.hero.eyebrow': { en: 'For brand owners', pl: 'Dla właścicieli marek', de: 'Für Markeninhaber' },
    'forBrands.hero.h1':      {
      en: 'Your brand.<br>Poland\'s shelves.',
      pl: 'Twoja marka.<br>Polskie półki.',
      de: 'Ihre Marke.<br>Polens Regale.'
    },
    'forBrands.hero.p':       {
      en: 'Access 17,000+ retail locations across Poland through one trusted distribution partner. We hold active relationships with every major Polish chain — and we\'re ready to add your brand.',
      pl: 'Uzyskaj dostęp do ponad 17 000 punktów sprzedaży w Polsce dzięki jednemu zaufanemu partnerowi dystrybucyjnemu. Utrzymujemy aktywne relacje ze wszystkimi głównymi polskimi sieciami.',
      de: 'Greifen Sie über einen vertrauenswürdigen Distributionspartner auf 17.000+ Einzelhandelsstandorte in Polen zu. Wir halten aktive Beziehungen zu allen großen polnischen Ketten.'
    },
    'forBrands.why.eyebrow':  { en: 'Market opportunity', pl: 'Szansa rynkowa',  de: 'Marktchance' },
    'forBrands.why.h2':       {
      en: 'Why Poland? Why now?',
      pl: 'Dlaczego Polska? Dlaczego teraz?',
      de: 'Warum Polen? Warum jetzt?'
    },
    'forBrands.why.p1':       {
      en: "Poland is one of Central Europe's fastest-growing FMCG markets. With 38 million consumers, rising disposable income, and strong appetite for international and exotic food brands — the timing for market entry has never been better.",
      pl: 'Polska jest jednym z najszybciej rozwijających się rynków FMCG w Europie Środkowej. Przy 38 milionach konsumentów, rosnących dochodach i silnym apetycie na międzynarodowe marki — moment wejścia na rynek nie mógł być lepszy.',
      de: 'Polen ist einer der am schnellsten wachsenden FMCG-Märkte Mitteleuropas. Mit 38 Millionen Verbrauchern, steigendem verfügbarem Einkommen und starkem Appetit auf internationale Marken — der Zeitpunkt für den Markteintritt war noch nie besser.'
    },
    'forBrands.why.p2':       {
      en: "IBT has been operating in this market since 2015. We know which chains want which products, what pricing works, and which trends are building before they peak.",
      pl: 'IBT działa na tym rynku od 2015 roku. Wiemy, które sieci chcą jakich produktów, jakie ceny działają i które trendy nabierają siły, zanim osiągną szczyt.',
      de: 'IBT ist seit 2015 in diesem Markt tätig. Wir wissen, welche Ketten welche Produkte wollen, welche Preise funktionieren und welche Trends sich aufbauen, bevor sie ihren Höhepunkt erreichen.'
    },
    'forBrands.process.eyebrow': { en: 'How we work', pl: 'Jak działamy', de: 'Wie wir arbeiten' },
    'forBrands.process.h2':   {
      en: 'From first conversation to first shelf — in four steps',
      pl: 'Od pierwszej rozmowy do pierwszej półki — w czterech krokach',
      de: 'Vom ersten Gespräch bis zum ersten Regal — in vier Schritten'
    },
    'forBrands.process.p':    {
      en: "We've done this before. With Jelly Belly, Nocilla, Calypso, Pladis, and more. Each partnership follows the same proven path.",
      pl: 'Zrobiliśmy to już wcześniej. Z Jelly Belly, Nocilla, Calypso, Pladis i innymi. Każde partnerstwo podąża tą samą sprawdzoną ścieżką.',
      de: 'Das haben wir schon gemacht. Mit Jelly Belly, Nocilla, Calypso, Pladis und mehr. Jede Partnerschaft folgt demselben bewährten Weg.'
    },
    'forBrands.step1.title':  { en: 'Brand Discovery',     pl: 'Odkrycie marki',       de: 'Markenentdeckung' },
    'forBrands.step1.p':      {
      en: 'We evaluate your brand for Polish and EU market fit — category demand, consumer readiness, pricing, and competitive positioning.',
      pl: 'Oceniamy Twoją markę pod kątem dopasowania do polskiego i unijnego rynku — popyt kategorii, gotowość konsumentów, ceny i pozycjonowanie.',
      de: 'Wir bewerten Ihre Marke auf Eignung für den polnischen und EU-Markt — Kategorienachfrage, Verbraucherbereitschaft, Preise und Wettbewerbspositionierung.'
    },
    'forBrands.step2.title':  { en: 'Retail Negotiation',  pl: 'Negocjacje z sieciami', de: 'Handelsverhandlungen' },
    'forBrands.step2.p':      {
      en: 'We pitch your brand to the right chains — the ones with the right customer profile, margin structure, and category appetite for your product.',
      pl: 'Prezentujemy Twoją markę odpowiednim sieciom — tym z właściwym profilem klienta, strukturą marży i apetytem na Twój produkt.',
      de: 'Wir präsentieren Ihre Marke den richtigen Ketten — jenen mit dem richtigen Kundenprofil, Margenstruktur und Kategorieinteresse für Ihr Produkt.'
    },
    'forBrands.step3.title':  { en: 'Shelf Launch',        pl: 'Premiera na półce',    de: 'Regaleinführung' },
    'forBrands.step3.p':      {
      en: 'Your products arrive in Polish stores. Typically within 3–6 months of signing the distribution mandate — faster when the fit is clear.',
      pl: 'Twoje produkty trafiają do polskich sklepów. Zazwyczaj w ciągu 3–6 miesięcy od podpisania mandatu — szybciej, gdy dopasowanie jest wyraźne.',
      de: 'Ihre Produkte kommen in polnische Läden. In der Regel innerhalb von 3–6 Monaten nach Unterzeichnung des Distributionsmandats — schneller, wenn die Eignung klar ist.'
    },
    'forBrands.step4.title':  { en: 'Grow &amp; Scale',    pl: 'Wzrost i skalowanie',  de: 'Wachstum &amp; Skalierung' },
    'forBrands.step4.p':      {
      en: 'We expand distribution width — more chains, more SKUs — and support promotional campaigns to drive consumer velocity.',
      pl: 'Rozszerzamy dystrybucję — więcej sieci, więcej SKU — i wspieramy kampanie promocyjne dla wzrostu sprzedaży.',
      de: 'Wir erweitern die Distributionsbreite — mehr Ketten, mehr SKUs — und unterstützen Werbekampagnen zur Steigerung des Konsumentenumsatzes.'
    },
    'forBrands.network.eyebrow': { en: 'Our retail relationships', pl: 'Nasze relacje z sieciami', de: 'Unsere Handelsbeziehungen' },
    'forBrands.network.h2':   {
      en: 'Your brand, their shelves — simultaneously',
      pl: 'Twoja marka, ich półki — jednocześnie',
      de: 'Ihre Marke, deren Regale — gleichzeitig'
    },
    'forBrands.network.p':    {
      en: "We don't choose between chains. We work with all of them at once. Signing with IBT means your brand can be evaluated for any or all of the following retail networks.",
      pl: 'Nie wybieramy między sieciami. Pracujemy ze wszystkimi jednocześnie. Podpisanie z IBT oznacza, że Twoja marka może być oceniona przez wszystkie poniższe sieci.',
      de: 'Wir wählen nicht zwischen Ketten. Wir arbeiten mit allen gleichzeitig. Eine Unterzeichnung mit IBT bedeutet, dass Ihre Marke für alle folgenden Netzwerke bewertet werden kann.'
    },
    'forBrands.portfolio.eyebrow': { en: 'Current portfolio',       pl: 'Aktualne portfolio',     de: 'Aktuelles Portfolio' },
    'forBrands.portfolio.h2':      {
      en: 'Brands that have trusted IBT',
      pl: 'Marki, które zaufały IBT',
      de: 'Marken, die IBT vertraut haben'
    },
    'forBrands.portfolio.p':       {
      en: 'These are the brands we currently distribute in Poland. Each represents a signed mandate, a negotiated retail placement, and a product on shelf.',
      pl: 'To marki, które obecnie dystrybuujemy w Polsce. Każda reprezentuje podpisany mandat, wynegocjowane listowanie i produkt na półce.',
      de: 'Dies sind die Marken, die wir derzeit in Polen vertreiben. Jede steht für ein unterzeichnetes Mandat, eine ausgehandelte Regalplatzierung und ein Produkt im Regal.'
    },
    'forBrands.form.eyebrow':  { en: 'Start the conversation',  pl: 'Zacznij rozmowę',          de: 'Gespräch beginnen' },
    'forBrands.form.h2':       {
      en: 'Tell us about your brand',
      pl: 'Opowiedz nam o swojej marce',
      de: 'Erzählen Sie uns von Ihrer Marke'
    },
    'forBrands.form.p':        {
      en: 'Fill in the form and our commercial team will review your brand\'s fit for the Polish market. Expect a response within 3 business days.',
      pl: 'Wypełnij formularz, a nasz zespół handlowy oceni dopasowanie Twojej marki do polskiego rynku. Odpowiemy w ciągu 3 dni roboczych.',
      de: 'Füllen Sie das Formular aus und unser Handelsteam prüft die Eignung Ihrer Marke für den polnischen Markt. Erwarten Sie eine Antwort innerhalb von 3 Werktagen.'
    },
    'forBrands.form.privacy':  {
      en: 'We respond within 3 business days. Your information is never shared.',
      pl: 'Odpowiadamy w ciągu 3 dni roboczych. Twoje dane nie są udostępniane.',
      de: 'Wir antworten innerhalb von 3 Werktagen. Ihre Daten werden nie weitergegeben.'
    },

    /* ══ FOR RETAILERS PAGE ══ */
    'forRetailers.hero.eyebrow': { en: 'For retail category managers', pl: 'Dla kupców kategorii', de: 'Für Kategorieeinkäufer' },
    'forRetailers.hero.h1':      {
      en: 'Trusted supply.<br>Proven brands.<br>Fast launch.',
      pl: 'Pewne dostawy.<br>Sprawdzone marki.<br>Szybkie wdrożenie.',
      de: 'Zuverlässige Versorgung.<br>Bewährte Marken.<br>Schneller Start.'
    },
    'forRetailers.hero.p':       {
      en: "We work simultaneously with Poland's 8 largest retail chains. Your consumers are already asking for these products — let's put them on your shelves.",
      pl: 'Pracujemy jednocześnie z 8 największymi polskimi sieciami handlowymi. Twoi konsumenci już pytają o te produkty — umieśćmy je na Twoich półkach.',
      de: 'Wir arbeiten gleichzeitig mit Polens 8 größten Einzelhandelsketten. Ihre Kunden fragen bereits nach diesen Produkten — lassen Sie uns sie in Ihre Regale bringen.'
    },
    'forRetailers.why.eyebrow':  { en: 'Why work with IBT', pl: 'Dlaczego IBT', de: 'Warum IBT' },
    'forRetailers.why.h2':       {
      en: "We're not a spot buyer. We're your long-term supply partner.",
      pl: 'Nie jesteśmy spot-buyerem. Jesteśmy Twoim długoterminowym partnerem dostaw.',
      de: 'Wir sind kein Spot-Käufer. Wir sind Ihr langfristiger Versorgungspartner.'
    },
    'forRetailers.why.p':        {
      en: 'The difference between an authorized distributor and a spot buyer is significant. With IBT, you get contractual supply stability, a direct line to the brand, and a partner who\'s been in this market since 2015.',
      pl: 'Różnica między autoryzowanym dystrybutorem a spot-buyerem jest znacząca. Z IBT zyskujesz stabilność dostaw wynikającą z umowy, bezpośredni kontakt z marką i partnera obecnego na rynku od 2015 roku.',
      de: 'Der Unterschied zwischen einem autorisierten Distributor und einem Spot-Käufer ist erheblich. Mit IBT erhalten Sie vertragliche Versorgungsstabilität, eine direkte Verbindung zur Marke und einen Partner, der seit 2015 in diesem Markt tätig ist.'
    },
    'forRetailers.card1.title':  { en: 'Authorized mandates',    pl: 'Autoryzowane mandaty',     de: 'Autorisierte Mandate' },
    'forRetailers.card1.p':      {
      en: 'We hold official distribution mandates from Jelly Belly, Pladis, Nocilla, Calypso, and more. Not resellers. Not opportunistic importers. The brand has officially authorized IBT to distribute in Poland. That means better pricing, reliable stock, and brand marketing support.',
      pl: 'Posiadamy oficjalne mandaty dystrybucyjne od Jelly Belly, Pladis, Nocilla, Calypso i innych. Nie resellerzy. Nie oportunistyczni importerzy. Marka oficjalnie upoważniła IBT do dystrybucji w Polsce. To oznacza lepsze ceny, pewny stock i wsparcie marketingowe marki.',
      de: 'Wir halten offizielle Distributionsmandate von Jelly Belly, Pladis, Nocilla, Calypso und mehr. Keine Wiederverkäufer. Keine opportunistischen Importeure. Die Marke hat IBT offiziell zur Distribution in Polen autorisiert. Das bedeutet bessere Preise, zuverlässigen Lagerbestand und Markenmarketing-Unterstützung.'
    },
    'forRetailers.card2.title':  { en: 'Trend-first selection',  pl: 'Trend-first selekcja',     de: 'Trend-First-Auswahl' },
    'forRetailers.card2.p':      {
      en: "IBT brought Tokimeki Mini Mochi to Rossmann before the Polish TikTok food trend peaked. We brought US special Oreo flavors to Netto before they were widely available in Europe. We identify consumer demand ahead of the market — and our listings prove it.",
      pl: 'IBT wprowadził Tokimeki Mini Mochi do Rossmanna, zanim trend TikTok z japońskim jedzeniem osiągnął szczyt w Polsce. Wprowadziliśmy specjalne smaki Oreo z USA do Netto, zanim były powszechnie dostępne w Europie. Identyfikujemy popyt konsumencki przed rynkiem.',
      de: 'IBT brachte Tokimeki Mini Mochi zu Rossmann, bevor der polnische TikTok-Food-Trend seinen Höhepunkt erreichte. Wir brachten US-Sonderaromen von Oreo zu Netto, bevor sie in Europa weit verbreitet waren. Wir identifizieren die Verbrauchernachfrage vor dem Markt.'
    },
    'forRetailers.card3.title':  { en: 'Consistent supply chain', pl: 'Stabilny łańcuch dostaw',  de: 'Konstante Lieferkette' },
    'forRetailers.card3.p':      {
      en: 'Founded 2015. 37 people. Active banking relationships with mBank, Deutsche Bank, BNP Paribas, and ING. 0.08% insolvency risk. We are a financially disciplined operation that won\'t leave you with empty shelf space mid-promotion.',
      pl: 'Założona w 2015. 37 osób. Aktywne relacje bankowe z mBank, Deutsche Bank, BNP Paribas i ING. 0,08% ryzyko niewypłacalności. Jesteśmy finansowo zdyscyplinowaną firmą, która nie zostawi Cię z pustą półką w środku promocji.',
      de: 'Gegründet 2015. 37 Mitarbeiter. Aktive Bankbeziehungen mit mBank, Deutsche Bank, BNP Paribas und ING. 0,08% Insolvenzrisiko. Wir sind ein finanziell diszipliniertes Unternehmen, das Sie nicht mitten in einer Promotion mit leerem Regalplatz stehen lässt.'
    },
    'forRetailers.cat.eyebrow':  { en: 'What we supply',   pl: 'Co dostarczamy',    de: 'Was wir liefern' },
    'forRetailers.cat.h2':       {
      en: 'Five confectionery categories. Dozens of SKUs.',
      pl: 'Pięć kategorii słodyczy. Dziesiątki SKU.',
      de: 'Fünf Süßwarenkategorien. Dutzende von SKUs.'
    },
    'forRetailers.cat.p':        {
      en: 'IBT specializes in international and exotic confectionery — the categories your consumers are actively discovering through social media, travel, and food trends.',
      pl: 'IBT specjalizuje się w międzynarodowych i egzotycznych słodyczach — kategoriach, które Twoi konsumenci aktywnie odkrywają w mediach społecznościowych i trendach.',
      de: 'IBT ist auf internationale und exotische Süßwaren spezialisiert — die Kategorien, die Ihre Verbraucher aktiv über soziale Medien und Lebensmitteltrends entdecken.'
    },
    'forRetailers.partners.eyebrow': { en: 'Who already works with us', pl: 'Kto już z nami współpracuje', de: 'Wer bereits mit uns arbeitet' },
    'forRetailers.partners.h2':      {
      en: 'These chains trusted IBT first.',
      pl: 'Te sieci jako pierwsze zaufały IBT.',
      de: 'Diese Ketten vertrauten IBT als erste.'
    },
    'forRetailers.partners.p':       {
      en: 'Each partnership below represents an active trading relationship with real product on real shelves. Not pilots. Not trials. Confirmed listings.',
      pl: 'Każde partnerstwo poniżej reprezentuje aktywną relację handlową z prawdziwymi produktami na prawdziwych półkach. Nie piloty. Nie testy. Potwierdzone listowania.',
      de: 'Jede der folgenden Partnerschaften stellt eine aktive Handelsbeziehung mit echten Produkten in echten Regalen dar. Keine Piloten. Keine Tests. Bestätigte Listungen.'
    },
    'forRetailers.form.eyebrow': { en: 'New listing inquiry', pl: 'Zapytanie o listowanie', de: 'Listungsanfrage' },
    'forRetailers.form.h2':      {
      en: 'Looking for a specific brand or category?',
      pl: 'Szukasz konkretnej marki lub kategorii?',
      de: 'Suchen Sie eine bestimmte Marke oder Kategorie?'
    },
    'forRetailers.form.p':       {
      en: "Tell us which category you're sourcing for and what your current assortment looks like. Our purchasing team will respond within 2 business days with available options.",
      pl: 'Powiedz nam, dla jakiej kategorii robisz zakupy i jak wygląda Twój obecny asortyment. Nasz zespół odpowie w ciągu 2 dni roboczych.',
      de: 'Teilen Sie uns mit, für welche Kategorie Sie einkaufen und wie Ihr aktuelles Sortiment aussieht. Unser Einkaufsteam antwortet innerhalb von 2 Werktagen mit verfügbaren Optionen.'
    },

    /* ══ ABOUT PAGE ══ */
    'about.hero.eyebrow': { en: 'Who we are', pl: 'Kim jesteśmy', de: 'Wer wir sind' },
    'about.hero.h1':      {
      en: 'Built in Warsaw.<br>Operating globally.',
      pl: 'Zbudowani w Warszawie.<br>Działamy globalnie.',
      de: 'Gegründet in Warschau.<br>Global tätig.'
    },
    'about.hero.p':       {
      en: 'IBT International Brands Trading was founded in 2015 with a single ambition: to make the world\'s most exciting food brands accessible to Polish consumers through the right retail relationships.',
      pl: 'IBT International Brands Trading zostało założone w 2015 roku z jedną ambicją: uczynić najbardziej ekscytujące światowe marki żywności dostępnymi dla polskich konsumentów poprzez właściwe relacje z sieciami.',
      de: 'IBT International Brands Trading wurde 2015 mit einem einzigen Ziel gegründet: die aufregendsten Lebensmittelmarken der Welt durch die richtigen Einzelhandelsbeziehungen für polnische Verbraucher zugänglich zu machen.'
    },
    'about.stats.founded':  { en: 'Year founded',     pl: 'Rok założenia',       de: 'Gründungsjahr' },
    'about.stats.people':   { en: 'Team members',     pl: 'Członkowie zespołu',  de: 'Teammitglieder' },
    'about.stats.revenue':  { en: 'Annual revenue',   pl: 'Roczne przychody',    de: 'Jahresumsatz' },
    'about.stats.markets':  { en: 'Countries active', pl: 'Aktywne kraje',       de: 'Aktive Länder' },
    'about.story.eyebrow':  { en: 'Our story', pl: 'Nasza historia', de: 'Unsere Geschichte' },
    'about.story.h2':       {
      en: 'A decade of bringing global flavors to Polish shelves',
      pl: 'Dekada sprowadzania globalnych smaków na polskie półki',
      de: 'Ein Jahrzehnt, in dem wir globale Aromen in polnische Regale bringen'
    },
    'about.story.p1':       {
      en: 'IBT was founded in December 2015 by Dr. Markus Robert Knopf and Jan Suess — two entrepreneurs who recognized a clear gap in the Polish market: consumers wanted exotic international confectionery, but the supply chain to bring it reliably to major retail chains simply didn\'t exist at scale.',
      pl: 'IBT zostało założone w grudniu 2015 roku przez dr. Markusa Roberta Knopfa i Jana Suessa — dwóch przedsiębiorców, którzy dostrzegli wyraźną lukę na polskim rynku: konsumenci chcieli egzotycznych, zagranicznych słodyczy, ale łańcuch dostaw, który mógłby je niezawodnie dostarczać do głównych sieci, po prostu nie istniał na odpowiednią skalę.',
      de: 'IBT wurde im Dezember 2015 von Dr. Markus Robert Knopf und Jan Suess gegründet — zwei Unternehmern, die eine klare Lücke im polnischen Markt erkannten: Verbraucher wollten exotische internationale Süßwaren, aber die Lieferkette, um sie zuverlässig in die großen Einzelhandelsketten zu bringen, existierte einfach nicht in diesem Ausmaß.'
    },
    'about.story.p2':       {
      en: 'Starting with a registered entity in Warsaw and operations anchored in Mannheim, Germany, IBT built its model on one principle: authorized distribution mandates, not opportunistic spot-buying.',
      pl: 'Zaczynając od zarejestrowanej spółki w Warszawie i operacji zakotwiczonych w Mannheim w Niemczech, IBT zbudowało swój model na jednej zasadzie: autoryzowane mandaty dystrybucyjne, nie oportunistyczny spot-buying.',
      de: 'Beginnend mit einer eingetragenen Gesellschaft in Warschau und in Mannheim verankerten Operationen baute IBT sein Modell auf einem Prinzip auf: autorisierte Distributionsmandate, kein opportunistisches Spot-Buying.'
    },
    'about.story.p3':       {
      en: 'Today, IBT distributes 11 international brands to 17,000+ retail locations across Poland — and is expanding that footprint into Germany, the UK, and Singapore.',
      pl: 'Dziś IBT dystrybuuje 11 międzynarodowych marek do ponad 17 000 punktów sprzedaży w Polsce — i rozszerza swoją obecność na Niemcy, Wielką Brytanię i Singapur.',
      de: 'Heute vertreibt IBT 11 internationale Marken an 17.000+ Einzelhandelsstandorte in Polen — und erweitert diesen Fußabdruck auf Deutschland, Großbritannien und Singapur.'
    },
    'about.team.eyebrow': { en: 'The team',    pl: 'Zespół',         de: 'Das Team' },
    'about.team.h2':      { en: 'Leadership',  pl: 'Kierownictwo',   de: 'Führung' },
    'about.team.p':       {
      en: 'IBT is led by an international team with deep expertise in FMCG distribution, retail negotiation, and supply chain management across Central Europe.',
      pl: 'IBT jest kierowane przez międzynarodowy zespół z głęboką wiedzą w dystrybucji FMCG, negocjacjach z sieciami i zarządzaniu łańcuchem dostaw w Europie Środkowej.',
      de: 'IBT wird von einem internationalen Team geleitet, das über tiefgreifende Expertise in der FMCG-Distribution, Handelsverhandlungen und Supply-Chain-Management in Mitteleuropa verfügt.'
    },
    'about.hiring.title': {
      en: "We're growing — join the team",
      pl: 'Rozwijamy się — dołącz do zespołu',
      de: 'Wir wachsen — schließen Sie sich uns an'
    },
    'about.hiring.p':     {
      en: 'IBT is actively hiring a Head of Finance and Purchasing Manager. Interested?',
      pl: 'IBT aktywnie poszukuje Dyrektora Finansowego i Menedżera ds. Zakupów. Zainteresowany?',
      de: 'IBT sucht aktiv einen Finanzleiter und Einkaufsmanager. Interessiert?'
    },
    'about.hiring.link':  { en: 'Reach out directly.', pl: 'Skontaktuj się.', de: 'Sprechen Sie uns direkt an.' },
    'about.global.eyebrow': { en: 'Global footprint',     pl: 'Globalna obecność',   de: 'Globaler Fußabdruck' },
    'about.global.h2':      {
      en: 'One company. Four markets.',
      pl: 'Jedna firma. Cztery rynki.',
      de: 'Ein Unternehmen. Vier Märkte.'
    },
    'about.global.p':       {
      en: 'IBT operates through a network of offices and market presences across Europe and Asia-Pacific — providing brand owners with single-point access to multiple markets.',
      pl: 'IBT działa poprzez sieć biur i obecności rynkowych w Europie i Azji-Pacyfiku — zapewniając właścicielom marek dostęp do wielu rynków przez jednego partnera.',
      de: 'IBT operiert durch ein Netzwerk von Büros und Marktpräsenzen in Europa und im asiatisch-pazifischen Raum — und bietet Markeninhabern einzigen Zugangspunkt zu mehreren Märkten.'
    },
    'about.finance.eyebrow': { en: 'Financial health',    pl: 'Kondycja finansowa',   de: 'Finanzielle Gesundheit' },
    'about.finance.h2':      {
      en: 'A financially stable partner for long-term distribution',
      pl: 'Finansowo stabilny partner do długoterminowej dystrybucji',
      de: 'Ein finanziell stabiler Partner für die langfristige Distribution'
    },
    'about.finance.p1':      {
      en: "For brand owners evaluating distribution partners, financial stability matters. IBT's EBIT has grown steadily since 2021 — from 541,771 PLN to 1,417,299 PLN in 2023. Our insolvency risk is rated at 0.08% by BizRaport — effectively negligible.",
      pl: 'Dla właścicieli marek oceniających partnerów dystrybucyjnych stabilność finansowa ma znaczenie. EBIT IBT rósł nieprzerwanie od 2021 roku — od 541 771 PLN do 1 417 299 PLN w 2023. Nasze ryzyko niewypłacalności wynosi 0,08% według BizRaport — praktycznie zerowe.',
      de: 'Für Markeninhaber, die Distributionspartner bewerten, ist finanzielle Stabilität wichtig. Das EBIT von IBT ist seit 2021 stetig gewachsen — von 541.771 PLN auf 1.417.299 PLN im Jahr 2023. Unser Insolvenzrisiko ist mit 0,08% durch BizRaport bewertet — praktisch vernachlässigbar.'
    },
    'about.finance.p2':      {
      en: 'Banking relationships with mBank, Deutsche Bank, BNP Paribas, and ING provide the financial infrastructure for multi-million PLN annual import operations.',
      pl: 'Relacje bankowe z mBank, Deutsche Bank, BNP Paribas i ING zapewniają infrastrukturę finansową dla wielomilionowych rocznych operacji importowych.',
      de: 'Bankbeziehungen mit mBank, Deutsche Bank, BNP Paribas und ING bieten die finanzielle Infrastruktur für mehrere Millionen PLN jährliche Importoperationen.'
    },
    'about.cta.h3': {
      en: 'Ready to start a partnership?',
      pl: 'Gotowi do partnerstwa?',
      de: 'Bereit für eine Partnerschaft?'
    },
    'about.cta.p':  {
      en: 'Whether you represent a brand or a retail chain, we\'d like to hear from you.',
      pl: 'Niezależnie czy reprezentujesz markę czy sieć handlową — chętnie się z Tobą skontaktujemy.',
      de: 'Ob Sie eine Marke oder eine Einzelhandelskette vertreten — wir würden uns freuen, von Ihnen zu hören.'
    },

    /* ══ NEWS PAGE ══ */
    'news.hero.eyebrow': { en: 'Product launches &amp; market insights', pl: 'Premiery produktów i analizy rynku', de: 'Produkteinführungen &amp; Markteinblicke' },
    'news.hero.h1':      {
      en: 'From our shelves<br>to yours.',
      pl: 'Z naszych półek<br>na Twoje.',
      de: 'Von unseren Regalen<br>zu Ihren.'
    },
    'news.hero.p':       {
      en: "Every new product listing, every market development, every trend we spotted early — documented here so you don't have to follow us on LinkedIn to stay informed.",
      pl: 'Każde nowe listowanie, każdy rozwój rynku, każdy trend wykryty wcześnie — udokumentowany tutaj, żebyś nie musiał śledzić nas na LinkedIn.',
      de: 'Jede neue Produktlistung, jede Marktentwicklung, jeder frühzeitig erkannte Trend — hier dokumentiert, damit Sie uns nicht auf LinkedIn folgen müssen, um informiert zu bleiben.'
    },
    'news.featured': { en: 'Featured', pl: 'Wyróżnione', de: 'Hervorgehoben' },
    'news.ism.h2':   {
      en: 'IBT at ISM Cologne 2024',
      pl: 'IBT na ISM Kolonia 2024',
      de: 'IBT auf der ISM Köln 2024'
    },
    'news.ism.p1':   {
      en: 'The International Sweets &amp; Snacks Fair in Cologne is the global flagship event for the confectionery industry. IBT attended ISM 2024 — as a buyer, networker, and active participant in shaping what arrives on Polish shelves in 2025 and beyond.',
      pl: 'Międzynarodowe Targi Słodyczy i Przekąsek w Kolonii to flagowe globalne wydarzenie dla branży słodyczowej. IBT uczestniczyło w ISM 2024 — jako kupiec, networker i aktywny uczestnik kształtujący to, co trafi na polskie półki w 2025 roku.',
      de: 'Die Internationale Süßwaren- und Snackmesse in Köln ist das globale Leitveranstaltung für die Süßwarenbranche. IBT nahm an der ISM 2024 teil — als Käufer, Netzwerker und aktiver Teilnehmer bei der Gestaltung dessen, was 2025 in polnische Regale kommt.'
    },
    'news.ism.p2':   {
      en: "Key takeaways: Asian confectionery is accelerating faster than any other category in European markets. Better-for-you snack formats are gaining ground. The premium lemonade segment is still growing. IBT's sourcing pipeline for 2025 reflects all three.",
      pl: 'Najważniejsze wnioski: słodycze azjatyckie przyspieszają szybciej niż jakakolwiek inna kategoria na rynkach europejskich. Zdrowsze przekąski zyskują na znaczeniu. Segment premium lemonade wciąż rośnie. Pipeline zakupów IBT na 2025 odzwierciedla wszystkie trzy trendy.',
      de: 'Wichtigste Erkenntnisse: Asiatische Süßwaren beschleunigen schneller als jede andere Kategorie auf europäischen Märkten. Bessere Snack-Formate gewinnen an Boden. Das Premium-Limonaden-Segment wächst weiter. IBTs Beschaffungs-Pipeline für 2025 spiegelt alle drei wider.'
    },
    'news.launches.eyebrow': { en: 'Product launches',   pl: 'Premiery produktów',  de: 'Produkteinführungen' },
    'news.launches.h2':      {
      en: 'Recent shelf launches',
      pl: 'Ostatnie debiuty na półkach',
      de: 'Aktuelle Regaleinführungen'
    },
    'news.launches.p':       {
      en: 'Every listing below is a confirmed shelf placement at a named retail chain — not a pilot, not a test run.',
      pl: 'Każde listowanie poniżej to potwierdzone umieszczenie na półce w nazwanej sieci handlowej — nie pilot, nie test.',
      de: 'Jede Listung unten ist eine bestätigte Regalplatzierung bei einer benannten Einzelhandelskette — kein Pilot, keine Testphase.'
    },
    'news.market.eyebrow':   { en: 'Market intelligence', pl: 'Analiza rynku',        de: 'Marktintelligenz' },
    'news.market.h2':        {
      en: 'The numbers behind the trend',
      pl: 'Liczby za trendem',
      de: 'Die Zahlen hinter dem Trend'
    },
    'news.market.p':         {
      en: "IBT operates with real market data. Here's what the Polish confectionery landscape looks like — and why international brands should be paying attention.",
      pl: 'IBT działa na podstawie prawdziwych danych rynkowych. Oto jak wygląda polski rynek słodyczy — i dlaczego międzynarodowe marki powinny zwrócić uwagę.',
      de: 'IBT arbeitet mit echten Marktdaten. So sieht die polnische Süßwarenlandschaft aus — und warum internationale Marken aufmerksam sein sollten.'
    },
    'news.signup.title':     {
      en: 'Want our market intelligence delivered to your inbox?',
      pl: 'Chcesz otrzymywać analizy rynkowe na skrzynkę?',
      de: 'Möchten Sie unsere Marktinformationen in Ihren Posteingang?'
    },
    'news.signup.p':         {
      en: 'We publish occasional market updates for brand owners evaluating Poland and Central Europe. Reach out and we\'ll add you to our distribution list.',
      pl: 'Publikujemy okazjonalne aktualizacje rynkowe dla właścicieli marek oceniających Polskę i Europę Środkową. Skontaktuj się, a dodamy Cię do listy dystrybucyjnej.',
      de: 'Wir veröffentlichen gelegentliche Marktaktualisierungen für Markeninhaber, die Polen und Mitteleuropa evaluieren. Melden Sie sich, und wir fügen Sie zu unserer Verteilerliste hinzu.'
    },

    /* ══ CONTACT PAGE ══ */
    'contact.hero.eyebrow': { en: 'Get in touch',     pl: 'Skontaktuj się',   de: 'Kontakt aufnehmen' },
    'contact.hero.h1':      {
      en: "Let's talk business.",
      pl: 'Porozmawiajmy o biznesie.',
      de: 'Lassen Sie uns über Geschäfte sprechen.'
    },
    'contact.hero.p':       {
      en: "Tell us who you are and what you need. We'll route your message to the right person and respond within 2–3 business days.",
      pl: 'Powiedz nam, kim jesteś i czego potrzebujesz. Przekierujemy Twoją wiadomość do właściwej osoby i odpowiemy w ciągu 2–3 dni roboczych.',
      de: 'Teilen Sie uns mit, wer Sie sind und was Sie brauchen. Wir leiten Ihre Nachricht an die richtige Person weiter und antworten innerhalb von 2–3 Werktagen.'
    },
    'contact.step1.h3':     {
      en: 'Who are you?',
      pl: 'Kim jesteś?',
      de: 'Wer sind Sie?'
    },
    'contact.step1.p':      {
      en: 'Help us route your message to the right person at IBT.',
      pl: 'Pomóż nam skierować Twoją wiadomość do właściwej osoby w IBT.',
      de: 'Helfen Sie uns, Ihre Nachricht an die richtige Person bei IBT weiterzuleiten.'
    },
    'contact.type.retailer.title': { en: 'Retail Buyer',   pl: 'Sieć handlowa',       de: 'Einkäufer' },
    'contact.type.retailer.desc':  {
      en: "I'm a category manager or buyer at a retail chain looking to source international brands.",
      pl: 'Jestem kupcem kategorii lub menedżerem w sieci handlowej szukającym międzynarodowych marek.',
      de: 'Ich bin Kategorieeinkäufer bei einer Einzelhandelskette und suche internationale Marken.'
    },
    'contact.type.brand.title':    { en: 'Brand Owner',    pl: 'Właściciel marki',    de: 'Markeninhaber' },
    'contact.type.brand.desc':     {
      en: 'I represent an international food brand looking for distribution in Poland, Germany, or the EU.',
      pl: 'Reprezentuję międzynarodową markę żywności szukającą dystrybucji w Polsce, Niemczech lub UE.',
      de: 'Ich vertrete eine internationale Lebensmittelmarke, die Distribution in Polen, Deutschland oder der EU sucht.'
    },
    'contact.type.press.title':    { en: 'Press / Media',  pl: 'Prasa / Media',       de: 'Presse / Medien' },
    'contact.type.press.desc':     {
      en: "I'm a journalist or media professional with an editorial inquiry.",
      pl: 'Jestem dziennikarzem lub profesjonalistą medialnym z zapytaniem redakcyjnym.',
      de: 'Ich bin ein Journalist oder Medienprofi mit einer redaktionellen Anfrage.'
    },
    'contact.type.other.title':    { en: 'Other',          pl: 'Inne',                de: 'Sonstiges' },
    'contact.type.other.desc':     {
      en: 'Something else — partnerships, industry collaboration, general inquiry.',
      pl: 'Coś innego — partnerstwa, współpraca branżowa, zapytanie ogólne.',
      de: 'Etwas anderes — Partnerschaften, Branchenkooperation, allgemeine Anfrage.'
    },
    'contact.step1.err':    {
      en: 'Please select your inquiry type to continue.',
      pl: 'Wybierz typ zapytania, aby kontynuować.',
      de: 'Bitte wählen Sie Ihren Anfragetyp aus, um fortzufahren.'
    },
    'contact.step2r.h3':    {
      en: 'Tell us about your needs',
      pl: 'Opowiedz o swoich potrzebach',
      de: 'Erzählen Sie uns von Ihren Bedürfnissen'
    },
    'contact.step2r.p':     {
      en: 'Our purchasing team (Paolo Pozlutko) will review your inquiry.',
      pl: 'Nasz zespół zakupów (Paolo Pozlutko) zapozna się z Twoim zapytaniem.',
      de: 'Unser Einkaufsteam (Paolo Pozlutko) wird Ihre Anfrage prüfen.'
    },
    'contact.step2b.h3':    {
      en: 'Tell us about your brand',
      pl: 'Opowiedz nam o swojej marce',
      de: 'Erzählen Sie uns von Ihrer Marke'
    },
    'contact.step2b.p':     {
      en: 'Jan Suess (Managing Director) or the commercial team will review your inquiry.',
      pl: 'Jan Suess (Dyrektor Zarządzający) lub zespół handlowy zapozna się z Twoim zapytaniem.',
      de: 'Jan Suess (Geschäftsführer) oder das Handelsteam wird Ihre Anfrage prüfen.'
    },
    'contact.step2p.h3':    { en: 'Press &amp; Media',      pl: 'Prasa i Media',      de: 'Presse &amp; Medien' },
    'contact.step2p.p':     {
      en: "We're happy to speak with journalists covering food, retail, and international trade.",
      pl: 'Chętnie rozmawiamy z dziennikarzami zajmującymi się żywnością, handlem detalicznym i handlem międzynarodowym.',
      de: 'Wir sprechen gerne mit Journalisten, die über Lebensmittel, Einzelhandel und internationalen Handel berichten.'
    },
    'contact.step2o.h3':    { en: 'Tell us more',           pl: 'Powiedz nam więcej', de: 'Erzählen Sie uns mehr' },
    'contact.step2o.p':     {
      en: "We'll route your message to the right team member.",
      pl: 'Przekierujemy Twoją wiadomość do właściwego członka zespołu.',
      de: 'Wir leiten Ihre Nachricht an das richtige Teammitglied weiter.'
    },
    'contact.step3.h3':     {
      en: 'Your contact details',
      pl: 'Twoje dane kontaktowe',
      de: 'Ihre Kontaktdaten'
    },
    'contact.step3.p':      {
      en: 'Almost done. We\'ll get back to you within 2–3 business days.',
      pl: 'Prawie gotowe. Skontaktujemy się z Tobą w ciągu 2–3 dni roboczych.',
      de: 'Fast fertig. Wir melden uns innerhalb von 2–3 Werktagen.'
    },
    'contact.success.h3':   {
      en: 'Message sent!',
      pl: 'Wiadomość wysłana!',
      de: 'Nachricht gesendet!'
    },
    'contact.success.p':    {
      en: "We've received your inquiry and will respond within 2–3 business days. In the meantime, feel free to browse our brand catalog.",
      pl: 'Otrzymaliśmy Twoje zapytanie i odpowiemy w ciągu 2–3 dni roboczych. W międzyczasie przeglądaj nasz katalog marek.',
      de: 'Wir haben Ihre Anfrage erhalten und werden innerhalb von 2–3 Werktagen antworten. In der Zwischenzeit können Sie gerne unseren Markenkatalog durchsuchen.'
    },
    'contact.privacy':      {
      en: 'By submitting this form you agree to IBT contacting you about your inquiry. Your data is never sold or shared.',
      pl: 'Wysyłając formularz zgadzasz się, że IBT skontaktuje się z Tobą w sprawie Twojego zapytania. Twoje dane nie są sprzedawane ani udostępniane.',
      de: 'Mit der Absendung des Formulars stimmen Sie zu, dass IBT Sie bezüglich Ihrer Anfrage kontaktiert. Ihre Daten werden niemals verkauft oder weitergegeben.'
    },

    /* ══ FORM LABELS ══ */
    'form.label.brandName':      { en: 'Brand name',               pl: 'Nazwa marki',              de: 'Markenname' },
    'form.label.category':       { en: 'Product category',         pl: 'Kategoria produktu',       de: 'Produktkategorie' },
    'form.label.origin':         { en: 'Country of origin',        pl: 'Kraj pochodzenia',         de: 'Herkunftsland' },
    'form.label.markets':        { en: 'Target markets',           pl: 'Rynki docelowe',           de: 'Zielmärkte' },
    'form.label.volume':         { en: 'Estimated annual volume',  pl: 'Szacowany roczny wolumen', de: 'Geschätztes Jahresvolumen' },
    'form.label.name':           { en: 'Your name',                pl: 'Twoje imię i nazwisko',    de: 'Ihr Name' },
    'form.label.firstName':      { en: 'First name',               pl: 'Imię',                     de: 'Vorname' },
    'form.label.lastName':       { en: 'Last name',                pl: 'Nazwisko',                 de: 'Nachname' },
    'form.label.email':          { en: 'Email',                    pl: 'E-mail',                   de: 'E-Mail' },
    'form.label.phone':          { en: 'Phone',                    pl: 'Telefon',                  de: 'Telefon' },
    'form.label.company':        { en: 'Company',                  pl: 'Firma',                    de: 'Unternehmen' },
    'form.label.chain':          { en: 'Your chain or company',    pl: 'Twoja sieć lub firma',     de: 'Ihre Kette oder Firma' },
    'form.label.gap':            { en: 'Current assortment gap or what you\'re looking for', pl: 'Luka w asortymencie lub czego szukasz', de: 'Aktuelle Sortimentslücke oder was Sie suchen' },
    'form.label.message':        { en: 'Anything else to share?',  pl: 'Coś jeszcze do dodania?',  de: 'Noch etwas hinzuzufügen?' },
    'form.label.outlet':         { en: 'Publication or media outlet', pl: 'Publikacja lub medium', de: 'Publikation oder Medium' },
    'form.label.topic':          { en: 'Topic or angle',           pl: 'Temat lub kąt widzenia',   de: 'Thema oder Blickwinkel' },
    'form.label.otherMessage':   { en: 'Your message',             pl: 'Twoja wiadomość',          de: 'Ihre Nachricht' },
    'form.optional':             { en: '(optional)',               pl: '(opcjonalne)',              de: '(optional)' },
    'form.continue':             { en: 'Continue →',               pl: 'Kontynuuj →',              de: 'Weiter →' },
    'form.back':                 { en: '← Back',                   pl: '← Wstecz',                 de: '← Zurück' },
    'form.respond2':             { en: 'We respond within 2 business days.', pl: 'Odpowiadamy w ciągu 2 dni roboczych.', de: 'Wir antworten innerhalb von 2 Werktagen.' },
    'form.respond3':             { en: 'We respond within 3 business days. Your information is never shared.', pl: 'Odpowiadamy w ciągu 3 dni roboczych. Twoje dane nie są udostępniane.', de: 'Wir antworten innerhalb von 3 Werktagen. Ihre Daten werden nie geteilt.' },
    'form.ph.brandName':         { en: 'e.g. Jelly Belly, Pocky, etc.', pl: 'np. Jelly Belly, Pocky, itp.', de: 'z.B. Jelly Belly, Pocky, usw.' },
    'form.ph.origin':            { en: 'e.g. USA, Japan, Spain',        pl: 'np. USA, Japonia, Hiszpania',  de: 'z.B. USA, Japan, Spanien' },
    'form.ph.fullName':          { en: 'First and last name',           pl: 'Imię i nazwisko',              de: 'Vor- und Nachname' },
    'form.ph.email':             { en: 'your@company.com',              pl: 'twój@email.com',               de: 'ihre@firma.de' },
    'form.ph.chain':             { en: 'e.g. Żabka, Carrefour...',      pl: 'np. Żabka, Carrefour...',      de: 'z.B. Żabka, Carrefour...' },
    'form.ph.company':           { en: 'Your company name',             pl: 'Nazwa firmy',                  de: 'Unternehmensname' },
  };

  /* ─────────────────────────────────────────────
     ENGINE
  ───────────────────────────────────────────── */
  var SUPPORTED = ['en', 'pl', 'de'];
  var DEFAULT_LANG = 'en';
  var LS_KEY = 'ibt_lang';

  function getSaved() {
    try { return localStorage.getItem(LS_KEY); } catch(e) { return null; }
  }
  function save(lang) {
    try { localStorage.setItem(LS_KEY, lang); } catch(e) {}
  }

  function translate(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;

    // Translate all [data-i18n] elements
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (T[key] && T[key][lang] !== undefined) {
        el.innerHTML = T[key][lang];
      }
    });

    // Translate placeholder attributes
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (T[key] && T[key][lang] !== undefined) {
        el.placeholder = T[key][lang];
      }
    });

    // Update html lang attribute
    document.documentElement.lang = lang;

    // Update active state on all lang switcher buttons
    document.querySelectorAll('.lang-switcher button').forEach(function (btn) {
      btn.classList.toggle('active', btn.textContent.trim().toLowerCase() === lang);
    });

    save(lang);
    window._ibtCurrentLang = lang;
  }

  function initLangSwitcher() {
    document.querySelectorAll('.lang-switcher button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        translate(btn.textContent.trim().toLowerCase());
      });
    });
  }

  function init() {
    var lang = getSaved() || DEFAULT_LANG;
    initLangSwitcher();
    translate(lang);
  }

  // Run before DOMContentLoaded to avoid flash; fallback to DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose for external use
  window.IBTi18n = { translate: translate, T: T };

})();
