/** Hide the Next.js dev-tools badge when capturing a dev server. */
const LEEN_CSS = "nextjs-portal{display:none!important}";
const LEEN = "http://localhost:3000";
const RED_SEA = "http://127.0.0.1:4201";
const HWADI = "http://127.0.0.1:4202/dashboard/xp";
const EPATH = "https://demo.skyapps.me";
const ETOLV = "https://portal.etolv.net/newportal";
/** The weak-password notice on ETOLV's home page: close it, never click "Change password". */
const ETOLV_DISMISS = [".home-alert__close"];
/** "Top officers" chart draws staff names on its canvas — blur the label column. */
const ETOLV_CHART_LABELS = [{ selector: "canvas", x: 0, y: 0, w: 0.17, h: 1 }];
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
  { id: "leen-dashboard", slug: "leen", auth: "leen", page: "dashboard", url: `${LEEN}/ar/dashboard`, devices: ["desktop", "mobile"], hideCss: LEEN_CSS },
  { id: "leen-schedule", slug: "leen", auth: "leen", page: "schedule", url: `${LEEN}/ar/schedule`, schemes: ["dark"], hideCss: LEEN_CSS },
  { id: "leen-students", slug: "leen", auth: "leen", page: "students", url: `${LEEN}/ar/students`, hideCss: LEEN_CSS },
  { id: "leen-question-bank", slug: "leen", auth: "leen", page: "question-bank", url: `${LEEN}/ar/exams/bank`, hideCss: LEEN_CSS },
  { id: "leen-payments", slug: "leen", auth: "leen", page: "payments", url: `${LEEN}/ar/finance/payments`, schemes: ["dark"], hideCss: LEEN_CSS },
  { id: "leen-honor-board", slug: "leen", auth: "leen", page: "honor-board", url: `${LEEN}/ar/honor-board`, hideCss: LEEN_CSS },
  { id: "leen-groups-en", slug: "leen", auth: "leen", page: "groups", url: `${LEEN}/en/groups`, hideCss: LEEN_CSS },
  { id: "leen-public-page", slug: "leen", local: true, page: "public-page", url: `${LEEN}/ar/c/al-nour-demo`, devices: ["desktop", "mobile"], hideCss: LEEN_CSS },

  // ── Red Sea (local: clone AbdulrhmanSamir3579/red-sea-frontend, `npx ng serve --port 4201`) ──
  // Only the Partnerships page is built in that repo; the video shows its interactions.
  { id: "rs-partnerships", slug: "film-sa-red-sea", local: true, page: "partnerships", url: `${RED_SEA}/main/rsg-analysis/partnerships` },
  { id: "rs-partner-details", slug: "film-sa-red-sea", local: true, page: "partner-details", url: `${RED_SEA}/main/rsg-analysis/partnerships`, steps: [{ click: ".card >> nth=1" }, { wait: 1600 }] },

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

  // Its public sign-in page, after the in-app shots.
  ...site({ prefix: "et", slug: "etolv-tourism-erp", base: ETOLV, pages: [["sign-in", "/login"]] }),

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
    id: "rs-partnerships-tour",
    slug: "film-sa-red-sea",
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
