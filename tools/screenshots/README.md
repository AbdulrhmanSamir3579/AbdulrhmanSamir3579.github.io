# Screenshot tool

Captures project screenshots with headless Chromium (Playwright) and encodes them to WebP (sharp).
It has its own `package.json` and is never installed in CI.

```bash
cd tools/screenshots && npm install    # uses the Chromium Playwright already cached, or: npx playwright install chromium

node capture.mjs --full [--only <id|slug|part>,...]                            # public full-page shots → .tmp/
node capture.mjs [--only <id|slug|part>,...] [--device desktop|mobile] [--headed]   # any target → .tmp/
node capture.mjs --sheet                                                       # → .tmp/contact-sheet.html
node capture.mjs --publish [--only <id|slug|part>,...]                         # → web/public/portfolio + media.generated.json
```

Targets (URLs, pages, devices, colour schemes, steps, blur regions) live in `targets.mjs`.

## Full-page shots

Public sites are captured page by page (`site({ … pages })` in `targets.mjs`), desktop (1440 px) and mobile
(390 px), whole page. Chromium can't paint one texture taller than ~16k device px, so each page is shot in
3,000 px clips and stitched. Every shot gets three files:

- `<id>-<device>-<scheme>.webp`: the whole page (1440 px wide on desktop, 780 px on mobile; narrower when a
  page is so tall that WebP's 16,383 px limit would be exceeded)
- `…-preview.webp` (desktop only): 800 px wide, used by cards and the gallery on small screens
- `…-thumb.webp`: a top crop for the gallery's page rail

Add `"dark"` to `schemes` only for sites with a theme switch, with `themeKey` naming the localStorage key the
site reads. Desktop contexts send a normal Chrome user agent (SkyApps answers 406 to HeadlessChrome).
Sites whose scroll reveals hide again off-screen (Belvro) set `forceReveal: true`, which pins elements with an
inline `opacity: 0` plus a translate to visible before the clips are taken.

`--publish` merges into `media.generated.json`: a shot with the same id is replaced, new ids are added, and
shots that aren't recaptured stay (for example a host that is down). Ids listed in `retired` are dropped, and
files nothing points at any more are deleted.

## Videos

```bash
node capture.mjs --video [--only <id|slug>]   # → .tmp/<slug>/<id>.mp4 + WebP poster + a frame strip for review
```

Recordings are MP4/H.264 (via the bundled `ffmpeg-static`). Apps that need a login sign in inside a separate,
unrecorded browser context first, so credentials never appear on screen.

## Logins

Credentials are read from the environment only — never pass them inline (shell history) and never commit them:

```bash
read -rs EPATH_DEMO_USER && export EPATH_DEMO_USER
read -rs EPATH_DEMO_PASS && export EPATH_DEMO_PASS
node capture.mjs --only epath-erp          # add --headed if the demo asks for an OTP
```

The script never writes storage-state files, HAR files or traces, records video only after the login has happened in a
separate context, and aborts if a login asks for a password change.

ETOLV's new portal uses a demo account the same way (`ETOLV_DEMO_USER` / `ETOLV_DEMO_PASS`). Its targets close the
"weak password" notice (never "Change password"), blur the staff names on the home chart, and never visit the
customers or suppliers lists (personal data).

The accounting, reservations, Umrah and HR screens (`et-accounting`, `et-reservations`, `et-reservation-reports`,
`et-umrah-trips`, `et-umrah-housing`, `hr-*`) blur every table cell and the housing tab's name fields with
`ETOLV_PII_CSS`. Capture them, then check the sheet for any name or phone that slipped through before publishing:

```bash
read -rs ETOLV_DEMO_USER && export ETOLV_DEMO_USER
read -rs ETOLV_DEMO_PASS && export ETOLV_DEMO_PASS
node capture.mjs --only et-accounting,et-reservations,et-reservation-reports,et-umrah-trips,et-umrah-housing,trio-hr-module
node capture.mjs --sheet
node capture.mjs --publish --only et-accounting,et-reservations,et-reservation-reports,et-umrah-trips,et-umrah-housing,trio-hr-module
```

Red Sea, Hwadi, Momah and the Film SA admin run locally from their repos (static sample data, no backend):

```bash
git clone https://github.com/AbdulrhmanSamir3579/red-sea-frontend && cd red-sea-frontend && npm ci && npx ng serve --port 4201
git clone https://github.com/Next-devteam/hwadi_dashboard_front && cd hwadi_dashboard_front && npm ci && npx ng serve --port 4202
git clone https://github.com/AbdulrhmanSamir3579/momah && cd momah && npm ci && npx ng serve --port 4203
```

The Film SA admin is `Next-devteam/filmsa_admin_dashboard` at `99873942`, the last commit before the API services.
Its `src/environments/` is gitignored: add `environment.ts` exporting `{ production: false, api: "" }`, then
`npx ng serve --port 4204`.

Leen is captured from a local seeded build: `cd ~/Personal/markaz && pnpm db:up && pnpm dev`, then
`LEEN_DEMO_USER=… LEEN_DEMO_PASS=… node capture.mjs --only leen` with a seeded demo account.

## Portfolio checks

With `web/out` served locally (`python3 -m http.server 4123 -d web/out`):

```bash
node capture.mjs --og --base http://127.0.0.1:4123          # web/public/og/{en,ar}.png
node capture.mjs --self-check --base http://127.0.0.1:4123  # full-page EN/AR × device × theme + console errors
```
