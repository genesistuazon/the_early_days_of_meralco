/* =========================================================
   activity-2-content.js  -  ALL the words for the Station 2 activity.
   Edit text here. (The left-hand "Stage / prompt / clue" cards are in pages/activity-2.html.)
   ========================================================= */
window.EST_CONTENT = {

  shuffle: true,            // true = answer options / roles / checkboxes appear in a random order each visit
  launchSeconds: 30,        // how long the light animation builds before it peaks (stage 4)
  reducedMotionSeconds: 10, // same, for visitors who set "reduce motion" on their device

  /* ---------- STAGE 1: multiple choice ---------- */
  stage1: {
    options: [
      { correct: true,
        text: "Act No. 484 (October 20, 1902) authorized competitive 50-year franchises for electric transit and light/power, leading to Ordinance No. 44 (March 24, 1903) granting Charles M. Swift’s accepted bid.",
        feedback: "Correct! Act No. 484 established the legal rules for competitive franchises of up to 50 years covering both electric rail and electric heat, light, and power, while Ordinance No. 44 accepted Charles M. Swift’s proposal in March 1903." },
      { correct: false,
        text: "The Spanish Crown issued a royal decree in 1903 extending the original 1882 horse-tram monopoly for another century.",
        feedback: "Incorrect. Spanish colonial rule had already ended by 1902–1903, and horse-drawn trams alone couldn’t meet Manila’s growing transport and power needs. Look for the American-era Philippine Commission law from October 20, 1902 that opened electric transit and power franchises to competitive bidding." },
      { correct: false,
        text: "The Municipal Board banned private investors in 1902 and built the electric streetcars solely with municipal tax collections.",
        feedback: "Incorrect. Rather than relying solely on municipal tax funds, American colonial policy brought in private capital through a competitive franchise structure. Check which 1902 law authorized franchises of up to 50 years and which March 24, 1903 ordinance accepted Charles M. Swift’s bid." },
      { correct: false,
        text: "Act No. 484 limited franchises to five years and prohibited electric power sales outside Intramuros.",
        feedback: "Incorrect. A short franchise confined to Intramuros wouldn’t have attracted major private investment to modernize citywide transit and electric light, heat, and power. Look for the option that reflects a 50-year franchise framework." }
    ]
  },

  /* ---------- STAGE 2: drag and drop ---------- */
  stage2: {
    // img = file in assets/images/establishment/  (swap the placeholder .svg for the real logo, e.g. "logo-swift.png")
    logos: [
      { id: "swift",        name: "Charles M. Swift & Investors",      img: "logo-swift.png" },
      { id: "jgwhite",      name: "J.G. White & Company",              img: "logo-jgwhite.png" },
      { id: "electricista", name: "La Electricista & Tranvías Assets", img: "logo-electricista.png" }
    ],
    // answer = the id of the logo that belongs next to this text
    roles: [
      { answer: "swift",        text: "Secured the 1903 franchise and backed a dual-revenue utility combining electric streetcars with commercial/municipal electricity sales." },
      { answer: "jgwhite",      text: "Handled engineering and physical construction of tracks, overhead lines, powerhouse facilities, and carbarns." },
      { answer: "electricista", text: "Merged existing electric operations and legacy Spanish-era street railway franchises to reduce fragmentation." }
    ],
    correct: "Correct! By pairing private investment and engineering execution (J.G. White & Co.) with asset consolidation (La Electricista and legacy streetcar properties), Meralco positioned itself around both passenger transit and electric power distribution.",
    error:   "Error. Please double check the pairing to connect private capital and utility consolidation."
  },

  /* ---------- STAGE 3: corridors on the map ---------- */
  stage3: {
    corridors: {
      left:  { title: "Tondo / Santa Cruz / Sampaloc",
               text:  "This corridor cluster connects densely populated residential districts with central business zones, markets, and river/rail transfer corridors." },
      right: { title: "Binondo · Intramuros · Ermita / Malate",
               text:  "This corridor cluster links central commercial streets, shops, and civic offices across the river to southern residential and urban districts." },
      bay:   { title: "Markets, Warehouses, River/Wharf & Rail Links",
               text:  "This corridor connects urban consumers, markets, wharves, riverbanks, and rail links through which agricultural goods, like sugar, tobacco/cigars, rice, and regional products, and commercial trade moved." }
    },
    done: "Corridors mapped. The early electric network linked commercial hubs, river crossings, residential neighborhoods, and trade/transfer points rather than operating as isolated lines."
  },

  /* ---------- STAGE 4: check the right boxes ---------- */
  stage4: {
    items: [
      { correct: true,  title: "219,928 Manila residents vs. 10 daily trams baseline", text: "The 1903 Census recorded 219,928 people in Manila, while legacy operations averaged just 10 daily streetcars in 1902—highlighting the need for higher-capacity transit." },
      { correct: false, title: "Coal-fired steam locomotives on every downtown street", text: "The 1905 rollout introduced electric overhead streetcar traction rather than running full-sized steam locomotives along downtown streets." },
      { correct: true,  title: "~50-seat electric streetcars & tiered fares", text: "Cars carrying roughly 50 passengers operated with tiered fares (such as 10 centavos second-class and 12 centavos first-class)." },
      { correct: true,  title: "1,067 mm (3 ft 6 in) gauge & 500–550 V DC overhead power", text: "The electric street railway was built to narrow gauge and powered by direct-current overhead wires fed by a central powerhouse." },
      { correct: false, title: "Free unlimited rides across all districts with no fare structure", text: "Streetcars operated on a fare system (including tiered fares) to support commercial viability rather than free rides." },
      { correct: true,  title: "Dual electric utility (transit + light, heat, and power)", text: "Electric streetcar traction was paired with commercial and municipal electricity distribution under the franchise framework." }
    ],
    incorrect: "Select all four accurate 1905 launch and readiness items (and uncheck any inaccurate ones) to energize the Master Switch.",
    preparing: "Preparing to launch service. While waiting you may read the following."
  },

  /* ---------- pop-ups ---------- */
  caseFile1: {
    lead:  "Congratulations! You have unlocked ½ of the case file.",
    title: "From Colonial Law to Corporate Steel",
    paragraphs: [
      "The establishment of Meralco’s electric tranvía system began with American colonial policy creating a formal legal and financial pathway for private enterprise. On October 20, 1902, the Philippine Commission enacted Act No. 484, authorizing the Municipal Board of Manila to grant franchises of up to 50 years through competitive bidding for both an electric street railway and an electric light, heat, and power system. American businessman Charles M. Swift submitted the accepted bid, leading the Municipal Board to approve Ordinance No. 44 on March 24, 1903, which formally granted the franchise and laid the groundwork for the Manila Electric Railroad and Light Company (Meralco).",
      "Rather than relying on slow public administration alone, American colonial officials structured the franchise to attract private capital and technical expertise capable of overhauling Manila’s aging transit and power infrastructure. To execute the physical buildout, J.G. White & Company was engaged for engineering and construction, while Meralco moved to consolidate existing power and transit assets—acquiring or absorbing La Electricista for electric lighting and power and taking over the franchise and properties of the Spanish-era Compañía de los Tranvías de Filipinas around 1903–1904. Combining rail transit with commercial and municipal electricity distribution gave private investors a dual-revenue utility backed by long-term franchise rights."
    ]
  },
  caseFile2: {
    lead:  "Way to go!",
    title: "Laying the Tracks for Electric Manila",
    paragraphs: [
      "Between 1903 and the April 1905 inauguration of electric streetcar service, construction focused on laying tracks, stringing overhead wires, building a central powerhouse, and establishing carbarn and repair facilities. The electric street railway was built to a 1,067 mm (3 ft 6 in) gauge and powered by 500–550 V direct current (DC) through an overhead trolley system, with streetcars seating roughly 50 passengers and operating with tiered fares (such as 10 centavos second-class and 12 centavos first-class) alongside integrated electric light and power service.",
      "The initial electric network connected Manila’s busy commercial and administrative center with surrounding residential quarters and key transport nodes. It linked central business and civic areas—including Binondo, Escolta, Plaza Goiti, and Intramuros—across the Pasig River toward Ermita and Malate, while extending service northward through Tondo, Santa Cruz, and Sampaloc toward rail and river transfer points. By linking commercial streets, river crossings, and populated districts onto a unified electric grid, the system turned scattered local routes into a higher-capacity urban transit network."
    ]
  },
  reading: {            // shown while the light animation builds
    eyebrow: "Preparing to launch service. While waiting you may read the following.",
    title: "Goods, Crowds, and the Pulse of a Growing Capital",
    paragraphs: [
      "The push to establish electric streetcars in Manila was reinforced by both dense urban population and active commercial circulation. According to the 1903 Census of the Philippine Islands, the City of Manila recorded 219,928 residents, reflecting steady daily movement of workers, merchants, shoppers, and residents across the city. Meanwhile, legacy Spanish-era streetcar operations had deteriorated to an average of only 10 daily streetcars by 1902, leaving a wide gap between urban mobility needs and existing transit capacity.",
      "At the same time, Manila operated as a major commercial hub and distribution center where agricultural commodities—such as sugar, tobacco and cigars, rice, and regional produce—moved through markets, warehouses, wharves, riverbanks, and rail connections alongside everyday passenger traffic. For private investors and colonial policymakers alike, a modern electric tranvía paired with electric power promised faster, higher-capacity movement across a growing city while generating sustained commercial returns under American rule."
    ]
  },
  final: {              // shown when the light animation peaks
    title: "Service inaugurated!",
    text:  "By April 1905, colonial franchise policy, private capital and asset consolidation, commercial/agricultural circulation, and urban commuter demand came together in Manila’s electric streetcar system—setting the stage for outward expansion.",
    button: "Next station",
    nextPage: "transition-3.html"
  },

  sources: [
    { text: "Daguio, Jose Marie. “History of Rail versus Road in Metro Manila.” Paper presented at the International Conference on Philippine Studies (ICOPHIL), 2016. UP RILES (University of the Philippines Center for Integrative and Development Studies – Program on Railway and Transit Studies).",
      url: "https://riles.upd.edu.ph/wp-content/uploads/2018/02/004-ICOPHIL-2016-History-of-Rail-versus-Road-in-Metro-Manila_-Daguio.pdf" },
    { text: "Manila Electric Company (Meralco). “100 Years of Meralco: History.” Internet Archive Wayback Machine, September 18, 2009.",
      url: "https://web.archive.org/web/20090918153259/http://www.meralco.com.ph/Corporate/about/mh_100_years2.html" },
    { text: "Philippine Commission. Census of the Philippine Islands Taken Under the Direction of the Philippine Commission in the Year 1903. Washington, DC: Government Printing Office, 1905.",
      url: "https://www.census.gov/library/publications/1905/dec/1903-census-philippine-islands.html" },
    { text: "Philippines (Act No. 484). An Act Authorizing the Municipal Board of the City of Manila to Grant a Franchise to Construct, Maintain, and Operate an Electric Street Railway and an Electric Light, Heat, and Power System in and about the Said City. Enacted October 20, 1902. LawPhil Project.",
      url: "https://lawphil.net/statutes/acts/act1902/act_484_1902.html" },
    { text: "United States. Public Laws Enacted by the Philippine Commission (Vol. 1 / 1902–1903 compilation). Google Books.",
      url: "https://books.google.com.ph/books?hl=en&lr=&id=5g0vAAAAYAAJ&oi=fnd&pg=PA721&ots=FWGVziiF9a&sig=4mTMssNrPCVEqOUcFIPP--WSONc&redir_esc=y#v=onepage&q&f=false" },
    { text: "United States. Report of the Philippine Commission / Census of the Philippine Islands volume. Google Books.",
      url: "https://books.google.com.ph/books?hl=en&lr=&id=OSkQAAAAYAAJ&oi=fnd&pg=PA1&ots=Y3yqq7FQLH&sig=pYbEiLfpdnYs2IbQlTdpDARRthU&redir_esc=y#v=onepage&q&f=false" }
  ]
};
