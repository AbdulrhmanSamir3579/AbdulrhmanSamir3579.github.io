/** Hide the Next.js dev-tools badge when capturing a dev server. */
const LEEN_CSS = "nextjs-portal{display:none!important}";
const LEEN = "http://localhost:3000";
const RED_SEA = "http://127.0.0.1:4201";
const FILM_ADMIN = "http://127.0.0.1:4204";
const MOMAH = "http://127.0.0.1:4203";
/** Momah's Google map runs without an API key locally: close the "can't load Google Maps" notice. */
const MOMAH_MAP_NOTICE = [{ click: "button.dismissButton" }, { wait: 800 }];
const HWADI = "http://127.0.0.1:4202/dashboard/xp";
const EPATH = "https://demo.skyapps.me";
const ETOLV = "https://portal.etolv.net/newportal";
/** The weak-password notice on ETOLV's home page: close it, never click "Change password". */
const ETOLV_DISMISS = [".home-alert__close"];
/** "Top officers" chart draws staff names on its canvas — blur the label column. */
const ETOLV_CHART_LABELS = [{ selector: "canvas", x: 0, y: 0, w: 0.17, h: 1 }];
/**
 * Live portal screens with people in them (reservations, pilgrims in rooms, employees): blur every table cell
 * and the name fields of the Umrah housing tab (class names from travel_portal_v4's housing-tab template).
 */
const ETOLV_PII_CSS =
  "td, .tc-name, .sup-row-name, .pilgrim, .pk-name, .pk-customer, .occupant, .oc-name, .p-avatar, [class*='avatar'], input { filter: blur(6px) !important; }";
/** Umrah trips list → first trip → its first housing tab (Makkah rooms). */
const ETOLV_OPEN_HOUSING = [
  { click: "app-trip-card >> nth=0" }, { wait: 2500 },
  { click: ".td-tabs__nav .fa-bed >> nth=0" }, { wait: 2500 },
];
/** ePath list pages open on the form tab; this switches to the list ("القائمة"). */
const EPATH_LIST_AR = [{ click: 'text="القائمة"' }, { wait: 1500 }];

/**
 * Full-page captures of a public site: one target per page, desktop + mobile.
 * `pages` is [page, path] or [page, path, extra]; ids become `<prefix>-<page>` (`-ar` for Arabic).
 */
function site({ prefix, slug, part, base, pages, ...rest }) {
  return pages.map(([page, path, extra = {}]) => ({
    id: `${prefix}-${page}${extra.lang === "ar" ? "-ar" : ""}`,
    slug,
    ...(part ? { part } : {}),
    page,
    url: `${base}${path}`,
    fullPage: true,
    devices: ["desktop", "mobile"],
    ...rest,
    ...extra,
  }));
}

const AR = { lang: "ar" };

/**
 * What to capture. URLs and steps only — never credentials, and never a page behind a login.
 *
 * - `id`        stable id; the file becomes `<id>-<device>-<scheme>.webp`
 * - `slug`      project slug in web/src/content/projects.ts
 * - `part`      Comply360 suite part id (optional)
 * - `page`      page key, shared by every variant of one page (labels live in en.ts / ar.ts `ui.gallery.pages`)
 * - `lang`      "en" | "ar" — the gallery offers a language switch when a page has both
 * - `fullPage`  capture the whole scrollable page (stitched from chunks), plus a preview and a top-crop thumb
 * - `scrollTo`  viewport shots: scroll this many viewport heights before the shot (0 = top)
 * - `devices`   default ["desktop"]
 * - `schemes`   default ["light"]; add "dark" only where the site has a theme switch
 * - `themeKey`  localStorage key the site reads its theme from (set before load)
 * - `storage`   localStorage set before load (e.g. ePath `{ lang: "en" }`)
 * - `auth`      "epath" | "etolv" | "leen" — log in once per browser context first (see capture.mjs)
 * - `local`     a local dev build (skips the generic cookie-banner clicker)
 * - `steps`     [{ wait } | { hover } | { move } | { click } | { dispatch } | { scroll } | { goto }]
 * - `dismiss`   selectors of notices to close if visible
 * - `blur`      regions to blur: { selector, x, y, w, h } as fractions of the element box
 * - `hideCss`   CSS injected before the shot
 */
export const targets = [
  // ── Comply360 & the 360 suite (public pages only) ─────────────────────────
  ...site({
    prefix: "comply",
    slug: "comply360",
    part: "comply360",
    base: "https://comply360.io",
    pages: [
      ["home", "/en/"],
      ["home", "/ar/", AR],
      // The Product and Solutions mega-menus, open on the home page.
      ["product-menu", "/en/", { fullPage: false, devices: ["desktop"], steps: [{ click: "header >> text=Product" }, { wait: 1200 }] }],
      ["solutions-menu", "/en/", { fullPage: false, devices: ["desktop"], steps: [{ click: "header >> text=Solutions" }, { wait: 1200 }] }],
      ["product", "/en/product"],
      ["how-it-works", "/en/product/how-it-works"],
      ["incorporation", "/en/product/incorporation"],
      ["compliance-navigator", "/en/product/compliance-navigator"],
      ["governance", "/en/product/governance"],
      ["agreements", "/en/product/agreements"],
      ["locations-assets", "/en/product/locations-and-assets"],
      ["licenses-permits", "/en/product/licenses-and-permits"],
      ["obligations-deadlines", "/en/product/obligations-and-deadlines"],
      ["case-management", "/en/product/case-management"],
      ["tax-compliance", "/en/product/tax-compliance"],
      ["documents-evidence", "/en/product/documents-and-evidence"],
      ["workforce-compliance", "/en/product/workforce-compliance"],
      ["law-firm", "/en/solutions/law-firm"],
      ["retail", "/en/solutions/retail"],
      ["business", "/en/solutions/business"],
      ["venture-capital", "/en/solutions/venture-capital"],
      ["service-providers", "/en/solutions/service-providers"],
      ["pricing", "/en/pricing"],
      ["about", "/en/about-us"],
      ["contact", "/en/contact-us"],
    ],
  }),
  // client.comply360.io no longer resolves: its sign-in target is gone, the published shot (comply-signin) stays.

  ...site({
    prefix: "expand",
    slug: "comply360",
    part: "expand360",
    base: "https://www.expand360.io",
    storage: { expanders360_language: "en" },
    // services, company-setup and packages fill from api.expand360.tech, which timed out in Dec 2026: their
    // captures only showed spinners and weren't published. Recapture them with --only once the API answers.
    pages: [
      ["home", "/en"],
      ["services", "/all-services"],
      ["company-setup", "/company-setup"],
      ["packages", "/package-stepper"],
      ["process", "/process"],
      ["visa", "/visa"],
      ["contact", "/contact-us"],
    ],
  }),

  // One-page site: the nav links are anchors on the home page.
  ...site({
    prefix: "eco",
    slug: "comply360",
    part: "360-technologies",
    base: "https://360-technologies.com",
    pages: [
      ["home", "/en/"],
      ["home", "/ar/", { ...AR, id: "eco-ar" }],
      // One screen per section, reached through the header's anchor links.
      ...["products", "why", "ecosystem"].map((sec) => [
        sec === "why" ? "why-360" : sec,
        "/en/",
        { fullPage: false, devices: ["desktop"], steps: [{ click: `header a[href="#${sec}"]` }, { wait: 1800 }] },
      ]),
    ],
  }),

  // dev.signals360.tech fails its TLS handshake (Dec 2026): these are kept for the order of the published shots.
  { id: "signals-home", slug: "comply360", part: "signals360", page: "home", url: "https://dev.signals360.tech/", devices: ["desktop", "mobile"] },
  { id: "signals-sectors", slug: "comply360", part: "signals360", page: "sectors", url: "https://dev.signals360.tech/sectors" },
  { id: "signals-why-egypt", slug: "comply360", part: "signals360", page: "why-egypt", url: "https://dev.signals360.tech/why-egypt" },

  // One-page site plus its service pages.
  ...site({
    prefix: "belvro",
    slug: "comply360",
    part: "belvro-wealth",
    base: "https://belvrowealth.com",
    // Its scroll reveals hide again off-screen, which blanks the clipped chunks.
    forceReveal: true,
    pages: [
      ["home", "/"],
      ["home", "/ar", AR],
      ["investment-advisory", "/services/investment-advisory"],
      ["market-research", "/services/market-research"],
      ["financial-education", "/services/financial-education"],
    ],
  }),

  // ── SkyApps website (Arabic at the root, English under /en; website.skyapps.me redirects here) ──
  ...site({
    prefix: "sky",
    slug: "skyapps-website",
    base: "https://skyapps.app",
    pages: ["home", "about", "solutions", "sectors", "partners", "pricing", "contact"].flatMap((p) => {
      const path = p === "home" ? "" : `/${p}`;
      return [
        [p, `/en${path}`, { lang: "en" }],
        [p, path || "/", AR],
      ];
    }),
  }),

  // In-app shots (demo login from env: EPATH_DEMO_USER / EPATH_DEMO_PASS) — already published, not recaptured here.
  { id: "epath-home", slug: "epath-erp", auth: "epath", page: "dashboard", lang: "ar", url: `${EPATH}/`, devices: ["desktop", "mobile"] },
  { id: "epath-journals", slug: "epath-erp", auth: "epath", page: "journals", lang: "ar", url: `${EPATH}/finance/journals`, steps: EPATH_LIST_AR },
  { id: "epath-approval", slug: "epath-erp", auth: "epath", page: "approvals", lang: "en", url: `${EPATH}/finance/entries-approval`, storage: { lang: "en" } },
  { id: "epath-trial-balance", slug: "epath-erp", auth: "epath", page: "trial-balance", lang: "ar", url: `${EPATH}/finance/total-report`, schemes: ["dark"] },
  { id: "epath-chart-of-accounts", slug: "epath-erp", auth: "epath", page: "chart-of-accounts", lang: "en", url: `${EPATH}/finance/chart-of-accounts`, storage: { lang: "en" } },
  { id: "epath-purchase-orders", slug: "epath-erp", auth: "epath", page: "purchase-orders", lang: "ar", url: `${EPATH}/purchases/orders`, steps: EPATH_LIST_AR },
  { id: "epath-stock-movements", slug: "epath-erp", auth: "epath", page: "stock-movements", lang: "en", url: `${EPATH}/inventory/stock-movements`, schemes: ["dark"], storage: { lang: "en" } },
  { id: "epath-dashboard-en", slug: "epath-erp", auth: "epath", page: "dashboard", lang: "en", url: `${EPATH}/`, schemes: ["dark"], storage: { lang: "en" } },

  // ── ePath / SkyApps ERP: public sign-in page, after the in-app shots (it has a theme switch) ─────
  ...site({
    prefix: "epath",
    slug: "epath-erp",
    base: EPATH,
    themeKey: "theme",
    schemes: ["light", "dark"],
    pages: [
      ["sign-in", "/auth/login", { ...AR, id: "epath-sign-in" }],
      ["sign-in", "/auth/login", { lang: "en", id: "epath-sign-in-en", storage: { lang: "en" }, devices: ["desktop"] }],
    ],
  }),

  // ── Leen (local seeded build: start ~/Personal/markaz with `pnpm db:up && pnpm dev`) ──
  // The seed's payments and attendance are older than "this month", so the dashboard is mostly zeros: lead with
  // the screens the seed fills (schedule, exams, my day, messages, store) and keep the dashboard further down.
  { id: "leen-schedule", slug: "leen", auth: "leen", page: "schedule", url: `${LEEN}/ar/schedule`, schemes: ["light", "dark"], hideCss: LEEN_CSS },
  { id: "leen-exams", slug: "leen", auth: "leen", page: "exams", url: `${LEEN}/ar/exams`, hideCss: LEEN_CSS },
  { id: "leen-my-day", slug: "leen", auth: "leen", page: "my-day", url: `${LEEN}/ar/my-day`, devices: ["desktop", "mobile"], hideCss: LEEN_CSS },
  { id: "leen-messages", slug: "leen", auth: "leen", page: "messages", url: `${LEEN}/ar/messages`, hideCss: LEEN_CSS },
  { id: "leen-store", slug: "leen", auth: "leen", page: "store", url: `${LEEN}/ar/store`, schemes: ["dark"], hideCss: LEEN_CSS },
  { id: "leen-reports-en", slug: "leen", auth: "leen", page: "reports", url: `${LEEN}/en/reports`, hideCss: LEEN_CSS },
  { id: "leen-dashboard", slug: "leen", auth: "leen", page: "dashboard", url: `${LEEN}/ar/dashboard`, devices: ["desktop", "mobile"], hideCss: LEEN_CSS },
  { id: "leen-students", slug: "leen", auth: "leen", page: "students", url: `${LEEN}/ar/students`, hideCss: LEEN_CSS },
  { id: "leen-question-bank", slug: "leen", auth: "leen", page: "question-bank", url: `${LEEN}/ar/exams/bank`, hideCss: LEEN_CSS },
  { id: "leen-honor-board", slug: "leen", auth: "leen", page: "honor-board", url: `${LEEN}/ar/honor-board`, hideCss: LEEN_CSS },
  { id: "leen-groups-en", slug: "leen", auth: "leen", page: "groups", url: `${LEEN}/en/groups`, hideCss: LEEN_CSS },
  { id: "leen-public-page", slug: "leen", local: true, page: "public-page", url: `${LEEN}/ar/c/al-nour-demo`, devices: ["desktop", "mobile"], hideCss: LEEN_CSS },

  // ── Film SA admin (local: Next-devteam/filmsa_admin_dashboard at 99873942, the last commit before the API
  // services; add an empty src/environments/environment.ts, then `npx ng serve --port 4204`). Static sample data. ──
  ...[
    ["fa-home", "admin-home", "/requests/home"],
    ["fa-in-progress", "requests-in-progress", "/requests/in-progress-requests"],
    ["fa-film-summary", "film-summary", "/view-request/application-arrival/1"],
    ["fa-application-review", "application-review", "/view-request/application-review/1", [{ click: "text=Company information" }, { wait: 1200 }]],
    ["fa-evaluation", "application-evaluation", "/view-request/application-evaluation/1"],
    ["fa-incentive-awarding", "incentive-awarding", "/view-request/incentive-awarding/1"],
    ["fa-progress-reports", "progress-reports", "/view-request/progress-report-tracker/1"],
    ["fa-progress-report", "progress-report", "/view-request/view-report/1"],
    ["fa-disbursement-documents", "disbursement-documents", "/view-request/disbursement-documents"],
    ["fa-rebate-expenses", "rebate-evaluation", "/view-request/rebate-evaluation", [{ click: "text=Expenses" }, { wait: 1200 }]],
    ["fa-rebate-payroll", "rebate-payroll", "/view-request/rebate-evaluation", [{ click: "text=Payroll" }, { wait: 1200 }]],
    ["fa-sign-in", "sign-in", "/auth/login"],
  ].map(([id, page, path, steps]) => ({ id, slug: "film-sa-red-sea", site: "Film SA admin", local: true, page, url: `${FILM_ADMIN}${path}`, ...(steps ? { steps } : {}) })),

  // ── Red Sea (local: clone AbdulrhmanSamir3579/red-sea-frontend, `npx ng serve --port 4201`) ──
  // Only the Partnerships page is built in that repo; the video shows its interactions.
  { id: "rs-partnerships", slug: "film-sa-red-sea", site: "Red Sea Global", local: true, page: "partnerships", url: `${RED_SEA}/main/rsg-analysis/partnerships` },
  { id: "rs-partner-details", slug: "film-sa-red-sea", site: "Red Sea Global", local: true, page: "partner-details", url: `${RED_SEA}/main/rsg-analysis/partnerships`, steps: [{ click: ".card >> nth=1" }, { wait: 1600 }] },

  // ── Momah (local: clone AbdulrhmanSamir3579/momah, `npx ng serve --port 4203`). Built-in sample data. ──
  // Abdulrahman's pages first (land prioritization, financial overview, benchmark, map), then the rest of the product.
  // Assets Status opens on an empty 100vh spacer, so its shots scroll past it.
  ...[
    ["mo-land-prioritization", "land-prioritization", "/main/assets-status", { scrollTo: 1 }],
    ["mo-land-table", "land-table", "/main/assets-status", { scrollTo: 1.9 }],
    ["mo-financial-overview", "financial-overview", "/main/analysis-config/financial-overview"],
    ["mo-benchmark", "benchmark-gap-analysis", "/main/analysis-config/benchmark-gap-analysis"],
    ["mo-geospatial", "geospatial", "/main/analysis-config/geospatial-regulations", { steps: MOMAH_MAP_NOTICE }],
    ["mo-home", "home", "/home"],
    ["mo-analysis-base", "analysis-start", "/main/analysis-base"],
    ["mo-business-model", "business-model", "/main/analysis-config/business-model"],
    ["mo-statutory-matrix", "statutory-matrix", "/main/analysis-config/matrix"],
    ["mo-extractor", "extractor", "/main/extractor"],
    ["mo-sign-in", "sign-in", "/auth/login"],
  ].map(([id, page, path, extra = {}]) => ({ id, slug: "momah-real-estate", local: true, page, url: `${MOMAH}${path}`, ...extra })),

  // ── Hwadi (local: clone Next-devteam/hwadi_dashboard_front, `npx ng serve --port 4202`) ──
  { id: "hw-group-ceo", slug: "daem-spi-hwadi", local: true, page: "group-ceo", url: `${HWADI}/internal-environment/group-ceo` },
  { id: "hw-cfo", slug: "daem-spi-hwadi", local: true, page: "cfo", url: `${HWADI}/internal-environment/cfo-dashboard` },
  { id: "hw-cfo-balances", slug: "daem-spi-hwadi", local: true, page: "cfo-balances", url: `${HWADI}/internal-environment/cfo-dashboard`, scrollTo: 1 },
  { id: "hw-pmo", slug: "daem-spi-hwadi", local: true, page: "pmo", url: `${HWADI}/internal-environment/pmo-dashboard` },
  { id: "hw-executive", slug: "daem-spi-hwadi", local: true, page: "executive", url: `${HWADI}/internal-environment/executive-director` },
  { id: "hw-demographics", slug: "daem-spi-hwadi", local: true, page: "demographics", url: `${HWADI}/external-environment/demographic-analysis` },

  // ── ETOLV new portal ──────────────────────────────────────────────────────
  // In-app shots (live, demo account from env: ETOLV_DEMO_USER / ETOLV_DEMO_PASS) — already published, not recaptured here.
  // Users, customers, suppliers, Masar Hajj, disbursement forms and messages show personal data — never capture them.
  { id: "et-home", slug: "etolv-tourism-erp", auth: "etolv", page: "home", url: `${ETOLV}/home`, dismiss: ETOLV_DISMISS, blur: ETOLV_CHART_LABELS },
  { id: "et-quick-access", slug: "etolv-tourism-erp", auth: "etolv", page: "quick-access", url: `${ETOLV}/home`, scrollTo: 0.85, dismiss: ETOLV_DISMISS, blur: ETOLV_CHART_LABELS },
  { id: "et-statistics", slug: "etolv-tourism-erp", auth: "etolv", page: "statistics", url: `${ETOLV}/statistics/home`, schemes: ["dark"], dismiss: ETOLV_DISMISS },
  { id: "et-hrm", slug: "etolv-tourism-erp", auth: "etolv", page: "hrm", url: `${ETOLV}/hrm`, dismiss: ETOLV_DISMISS },

  // New in-app screens, not captured yet: Abdulrahman runs them (they need the demo login), then the sheet is
  // reviewed before --publish. Table cells and every name field are blurred by CSS; check the sheet for any
  // name or phone that slips through (cards, dropdowns) and add its selector to ETOLV_PII_CSS.
  { id: "et-accounting", slug: "etolv-tourism-erp", auth: "etolv", page: "accounting", url: `${ETOLV}/accounting`, dismiss: ETOLV_DISMISS, hideCss: ETOLV_PII_CSS },
  { id: "et-reservations", slug: "etolv-tourism-erp", auth: "etolv", page: "reservations", url: `${ETOLV}/reservation/default`, dismiss: ETOLV_DISMISS, hideCss: ETOLV_PII_CSS },
  { id: "et-reservation-reports", slug: "etolv-tourism-erp", auth: "etolv", page: "reservation-reports", url: `${ETOLV}/reservation/reports`, dismiss: ETOLV_DISMISS, hideCss: ETOLV_PII_CSS },
  { id: "et-umrah-trips", slug: "etolv-tourism-erp", auth: "etolv", page: "umrah-trips", url: `${ETOLV}/umrah/v2`, dismiss: ETOLV_DISMISS, hideCss: ETOLV_PII_CSS },
  // Room assignment: open the first trip, then its Makkah housing tab (the first bed icon in the tab bar).
  { id: "et-umrah-housing", slug: "etolv-tourism-erp", auth: "etolv", page: "umrah-housing", url: `${ETOLV}/umrah/v2`, dismiss: ETOLV_DISMISS, hideCss: ETOLV_PII_CSS, steps: ETOLV_OPEN_HOUSING },

  // Its public sign-in page, after the in-app shots.
  ...site({ prefix: "et", slug: "etolv-tourism-erp", base: ETOLV, pages: [["sign-in", "/login"]] }),

  // ── Trio Travel HR module (same portal and login; employee data blurred). Salaries are left out on purpose. ──
  // hr-home starts as a copy of the published et-hrm shot until this is run.
  ...[
    ["hr-home", "hrm", "/hrm"],
    ["hr-attendance-details", "attendance-details", "/hrm/employee/detailed-attendance"],
    ["hr-attendance", "attendance", "/hrm/employee/attendance"],
    ["hr-vacations-report", "vacations-report", "/hrm/employee/attendance/vacations-report"],
    ["hr-excuse-hours", "excuse-hours", "/hrm/employee/attendance/excuse-hours"],
  ].map(([id, page, path]) => ({ id, slug: "trio-hr-module", auth: "etolv", page, url: `${ETOLV}${path}`, dismiss: ETOLV_DISMISS, hideCss: ETOLV_PII_CSS })),

  // ── etolv.com (company website; English pages) ────────────────────────────
  ...site({
    prefix: "etolv",
    slug: "etolv-tourism-erp",
    base: "https://etolv.com",
    pages: [
      ["home", "/index.php?lang=en"],
      ["trio-travel", "/trio-travel.php?lang=en"],
      ["hospitality", "/etolv-hospitality.php?lang=en"],
      ["excursiondesk", "/excursiondesk.php?lang=en"],
      ["dispatch", "/etolv-dispatch.php?lang=en"],
      ["gfactory", "/gfactory.php?lang=en"],
      ["retail", "/etolv-retail.php?lang=en"],
      ["chatbot", "/etolv-chatbot.php?lang=en"],
      ["crm", "/etolv-crm.php?lang=en"],
      ["jirans", "/jirans.php?lang=en"],
      ["services", "/services.php?lang=en"],
      ["clients", "/clients.php?lang=en"],
      ["contact", "/contact.php?lang=en"],
    ],
  }),
];

/** Published ids replaced by full-page captures: `--publish` drops them from the manifest and deletes their files. */
export const retired = ["comply-capabilities", "eco-journey", "sky-home-en"];

/**
 * Short screen recordings (MP4). Same fields as targets, plus `steps` that play while recording.
 * Logins (auth) happen in a separate unrecorded browser context first.
 */
export const videos = [
  {
    id: "epath-tour",
    slug: "epath-erp",
    auth: "epath",
    url: `${EPATH}/`,
    steps: [
      { wait: 2000 },
      { goto: `${EPATH}/finance/journals` }, ...EPATH_LIST_AR, { wait: 1200 },
      { goto: `${EPATH}/finance/entries-approval` }, { wait: 1800 },
      { goto: `${EPATH}/finance/total-report` }, { wait: 2000 },
      { goto: `${EPATH}/purchases/orders` }, ...EPATH_LIST_AR, { wait: 1500 },
    ],
  },
  {
    id: "fa-admin-tour",
    slug: "film-sa-red-sea",
    site: "Film SA admin",
    url: `${FILM_ADMIN}/requests/home`,
    steps: [
      { wait: 1500 },
      { goto: `${FILM_ADMIN}/requests/in-progress-requests` }, { wait: 1200 },
      { goto: `${FILM_ADMIN}/view-request/application-arrival/1` }, { wait: 1200 }, { scroll: 0.6 }, { wait: 800 },
      { goto: `${FILM_ADMIN}/view-request/application-review/1` }, { wait: 800 },
      { click: "text=Company information" }, { wait: 1600 },
      { goto: `${FILM_ADMIN}/view-request/disbursement-documents` }, { wait: 1500 },
      { goto: `${FILM_ADMIN}/view-request/rebate-evaluation` }, { wait: 600 },
      { click: "text=Expenses" }, { wait: 1500 },
      { click: "text=Payroll" }, { wait: 1800 },
    ],
  },
  {
    id: "mo-tour",
    slug: "momah-real-estate",
    url: `${MOMAH}/home`,
    steps: [
      { wait: 1800 },
      { goto: `${MOMAH}/main/assets-status` }, { scroll: 1 }, { wait: 1800 }, { scroll: 1.9 }, { wait: 1200 },
      { goto: `${MOMAH}/main/analysis-config/financial-overview` }, { wait: 1500 }, { scroll: 1.6 }, { wait: 1200 },
      { goto: `${MOMAH}/main/analysis-config/benchmark-gap-analysis` }, { wait: 1500 },
      { goto: `${MOMAH}/main/analysis-config/geospatial-regulations` }, ...MOMAH_MAP_NOTICE, { wait: 1800 },
    ],
  },
  {
    id: "rs-partnerships-tour",
    slug: "film-sa-red-sea",
    site: "Red Sea Global",
    url: `${RED_SEA}/main/rsg-analysis/partnerships`,
    steps: [
      // Hovering a card expands it over the others, so park the mouse between hovers.
      { wait: 900 },
      { hover: ".card >> nth=0" }, { wait: 1100 }, { move: [700, 300] }, { wait: 500 },
      { hover: ".card >> nth=1" }, { wait: 1100 }, { move: [700, 300] }, { wait: 500 },
      { hover: ".card >> nth=2" }, { wait: 1100 }, { move: [700, 300] }, { wait: 500 },
      { click: ".card >> nth=1" }, { wait: 2400 },
      { click: ".back-button" }, { wait: 1500 },
      { click: ".card >> nth=3" }, { wait: 2400 },
    ],
  },
  {
    id: "hw-dashboards-tour",
    slug: "daem-spi-hwadi",
    url: `${HWADI}/internal-environment/group-ceo`,
    steps: [
      { wait: 1800 },
      { click: "button:has-text('Financial Accounting')" }, { wait: 2200 },
      { dispatch: 'a[href$="cfo-dashboard"]' }, { wait: 2200 },
      { scroll: 1 }, { wait: 1200 },
      { dispatch: 'a[href$="pmo-dashboard"]' }, { wait: 2200 },
      { dispatch: 'a[href$="executive-director"]' }, { wait: 2400 },
    ],
  },
  {
    id: "et-portal-tour",
    slug: "etolv-tourism-erp",
    auth: "etolv",
    url: `${ETOLV}/home`,
    dismiss: ETOLV_DISMISS,
    blur: ETOLV_CHART_LABELS,
    // Videos can't be blurred frame by frame: blur the whole staff-names chart instead.
    hideCss: "canvas{filter:blur(9px)}",
    steps: [
      { wait: 1500 },
      { scroll: 0.85 }, { wait: 1500 },
      { click: "text=HRM >> nth=-1" }, { wait: 2500 },
    ],
  },
];
