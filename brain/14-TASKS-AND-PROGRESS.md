# 14 — Tasks and progress

Status as of **2026-10-23**. Update at meaningful milestones, not every edit.

## Overall status

**Current scope:** the one-page static website has a completed local upgrade — service-area section, above-fold electrician Call/WhatsApp actions, six-link navigation, responsive/contrast polish, progressive reveals, deferred scripts, and updated metadata — all tested at code level. A live Vercel deployment exists (`https://vinod-electrical-services.vercel.app/`), but it serves the previous release `c811bd9`: the live page has the old title, no `#area`, no hero direct actions, and non-deferred scripts. `config.js` is served live and empty, so contact actions are hidden.

**Working tree:** `index.html`, `styles.css`, and `script.js` are modified and uncommitted. Temporary test fixtures have been removed.

**Launch readiness:** blocked on owner contact details, landmark confirmation, and explicit approval to commit/push/deploy. The owner instructed **“Do not deploy”**; pushing `main` may trigger Vercel.

Do not mark a task complete because code was written. "Complete" requires the verification named in the task.

## Completed / verified

| Item | Evidence | Status |
|---|---|---|
| Static single-page site with hero, services, projects, process, service area, FAQ, contact, footer | `index.html` | `IMPLEMENTED` |
| Navy/yellow/white visual system and responsive layout | `styles.css` | `VERIFIED` at headless widths 320/360/390/430/768/1440; real-device test `PENDING` |
| English default + Hindi toggle | `data-hi` / `data-en`; `script.js` `applyLanguage("en")` | `VERIFIED` statically (only the toggle label remains Devanagari in text nodes); screen-reader test `PENDING` |
| Contact configuration gating | `script.js` `setLink()`; all config values empty | `VERIFIED` in code and headless tests |
| Enquiry form validation and WhatsApp message builder | `script.js` | `VERIFIED` at code level; real end-to-end send `PENDING` |
| Hero direct electrician Call/WhatsApp | `#heroDirect`, `#heroCall`, `#heroWhatsApp` | `VERIFIED` hidden with empty config and visible with fake config |
| Service-area section for `#area` | `index.html`; `.area-layout`; Google Maps search link | `IMPLEMENTED`; landmark accuracy `PENDING` |
| Six-link desktop/mobile nav at 900px breakpoint | `index.html`, `styles.css`, `script.js` | `VERIFIED` headless: fits at 320px, opens as grid at 768px |
| Progressive section reveals and reduced-motion safety | `script.js` `IntersectionObserver`; `styles.css` | `VERIFIED`: 0 pending with reduced motion; content visible without JS |
| Honest logo/photo fallbacks | inline badge; designed hero graphic; placeholder panels | `VERIFIED` |
| Mobile navigation, skip link, focus styles, reduced-motion support | `index.html` / `styles.css` | `IMPLEMENTED`; accessibility test `PENDING` |
| Business/design/requirements knowledge base | `brain/*.md` | `VERIFIED` for link integrity; synced to current upgrade 2026-10-23 |
| Root project overview + agent instructions | `README.md`, `AGENTS.md` | `VERIFIED` |
| JS syntax | `node --check script.js`, `node --check config.js` | `VERIFIED` 2026-10-23 |
| In-page anchors | all `href="#..."` targets exist | `VERIFIED` 2026-10-23 (27 links, 50 IDs) |
| Bilingual attribute coverage | `data-hi` and `data-en` occurrences | `VERIFIED` 2026-10-23 (141 each) |
| Git/deploy state | `origin` configured; `config.js` tracked; local upgrade uncommitted | `VERIFIED` 2026-10-23 |
| Canonical, `og:url`, `og:image` (1200×630 `assets/og-image.png`), `og:image:width/height/alt`, Twitter `summary_large_image` | `index.html` head | `VERIFIED` in repo and live; title/description upgrade not yet deployed |
| `FAQPage` JSON-LD — 6 visible Hindi Q&As, answers byte-identical to `data-hi` copy | `index.html` schema + automated comparison (6/6 MATCH) | `VERIFIED` 2026-10-23 |
| `robots.txt` and `sitemap.xml` for the Vercel URL | repo root files; live HTTP 200 | `VERIFIED` 2026-10-23 |
| Security headers and CSP | `vercel.json`, `_headers`; live header check | `VERIFIED` 2026-10-23 |
| Live deployment exists and serves the page | `https://vinod-electrical-services.vercel.app/` — HTTP 200 | `VERIFIED` 2026-10-23 |
| Live `config.js` presence | served HTTP 200, all values empty; contact actions hidden live | `VERIFIED` 2026-10-23 |

## Pending tasks

### P0 — required before launch

| # | Task | Blocked by | Notes |
|---|---|---|---|
| 1 | Approve committing, pushing, and deploying the local upgrade | Owner | Owner said “Do not deploy”; push may deploy via Vercel. |
| 2 | Set electrician call + WhatsApp numbers | Owner | Use `91XXXXXXXXXX` digits only. Hero direct actions appear once set. |
| 3 | Set coordinator name, call + WhatsApp numbers | Owner | `coordinatorWhatsApp` is the form target. |
| 4 | Test every contact link on a real phone | Task 2–3 | Include hero direct actions and mobile bar priority. |
| 5 | Send one complete form enquiry to the coordinator | Task 3 | Confirm the visitor must press Send and the message arrives. |
| 6 | Add the real logo at `assets/logo.png` or approve the monogram as final | Owner asset | Loader already supports it. |
| 7 | Add genuine, permission-cleared project photos, or keep honest placeholders | Owner assets | See [12](./12-ASSETS-AND-PHOTOS.md). |
| 8 | Confirm the `#area` landmark is accurate and approved for public directions | Owner | Landmark is directions-only and must not become structured-data NAP. |
| 9 | Run the full responsive/accessibility/content test pass on real devices | Tasks 2–8 | Use [10](./10-TESTING-CHECKLIST.md). |
| 10 | Deploy to Vercel and verify the live upgrade | Tasks 1–9 | Update [11](./11-DEPLOYMENT.md) only after verification. |

### P1 — content and correctness

| # | Task | Blocked by | Notes |
|---|---|---|---|
| 10 | Decide whether to make sensor lighting and complete building work explicit in the service cards | Owner | See C-001 in [13](./13-DECISIONS-LOG.md). |
| 11 | Update the projects intro from owner instruction to customer-facing copy once photos exist | Task 7 | Current text tells the owner to replace panels. |
| 12 | Confirm whether the mobile bar should prefer the electrician | Owner | Current code prefers the coordinator. |
| 13 | Fix the optional email notice if the email path is enabled | Decision | See C-006. |

### P2 — SEO, privacy, polish

| # | Task | Blocked by | Notes |
|---|---|---|---|
| 14 | ~~Add canonical, `og:image`, `og:url~~ — **done 2026-10-23**, `VERIFIED` in repo; deploy pending | — | See [07](./07-SEO-AND-LOCAL.md); owner supplied the Vercel URL. |
| 15 | ~~Add `robots.txt` and `sitemap.xml`~~ — **done 2026-10-23** for the Vercel URL | — | Single-page sitemap. |
| 16 | Add verified `LocalBusiness`/`Electrician` JSON-LD | Verified NAP/hours/area | Owner declined numbers on 2026-10-23 — `PENDING` on owner. |
| 17 | Add a privacy page | Owner contact route | Before analytics/email/CRM. |
| 18 | Consider security headers via `_headers` | Deployment | Test CSP if used. |
| 19 | Add `.gitignore` | None | Before adding tooling/env files. |
| 20 | Decide public vs private repository | Owner | Both deploy; public exposes source and contact values. |

## Blockers

- **Owner input:** all contact numbers, coordinator identity, optional email/Instagram, landmark confirmation, hours/pricing claims, logo file, photo permissions.
- **Approval:** the current upgrade is uncommitted and must not be pushed or deployed without explicit owner approval.
- **Technical:** local upgrade not deployed; Vercel Git-integration behaviour not confirmed in the dashboard.
- **Verification:** headless/code-level tests pass; real phone, screen reader, and end-to-end WhatsApp send are still `PENDING`.

## Last verified test results

| Date | Check | Result |
|---|---|---|
| 2026-10-23 | `node --check script.js` and `node --check config.js` | Passed |
| 2026-10-23 | In-page anchors / IDs | Passed (27 links, 50 unique IDs) |
| 2026-10-23 | Bilingual attribute counts | Passed (141 / 141) |
| 2026-10-23 | CSS braces, duplicate IDs, local references | Passed (384/384 braces; no duplicate IDs; no missing local assets) |
| 2026-10-23 | Brain relative-link scan | Passed (17 Markdown files scanned) |
| 2026-10-23 | Contact config values | All empty; contact UI gracefully hidden |
| 2026-10-23 | Empty-config and fake-config headless behavior | Passed: hero direct, contact links, coordinator routing, language toggle, validation, WhatsApp URL/message, fallback, notices, `serviceArea` |
| 2026-10-23 | Responsive headless pass (320–1440) | Passed: no horizontal overflow; six-link menu works; screenshots captured |
| 2026-10-23 | Reduced motion and reveal fallback | Passed: zero pending reveals; content visible without JS |
| 2026-10-23 | Real device / WhatsApp end-to-end | **Not tested** |
| 2026-10-23 | Live Vercel check | Page/config/robots/sitemap/og-image all HTTP 200; headers/CSP active; live build is previous release without the local upgrade |

### Fix applied during verification

`applyLanguage("hi")` was overwriting a custom `config.serviceArea` value on load, because the service-area elements carry `data-hi`/`data-en`. `script.js` now mirrors the custom value into both attributes before the language pass; re-tested in headless Chrome and the custom area survives toggling.

## Next action

**Exact next step:** ask the owner to review the uncommitted upgrade (`git diff`) and approve or reject committing/pushing it. Do **not** commit, push, or deploy without that approval — the current owner instruction is “Do not deploy,” and pushing `main` may trigger Vercel.

Once approved, configure the electrician and coordinator call/WhatsApp numbers in `config.js` using digits-only `91XXXXXXXXXX` format, then re-test the live contact actions. Only after the live site has working, tested enquiry paths should it be submitted to Google Search Console.

If contact details are still unavailable, the next best owner action is to confirm the `#area` landmark and supply the real `assets/logo.png` so the remaining placeholders can be replaced.

## Related

- [00-START-HERE.md](./00-START-HERE.md)
- [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
- [11-DEPLOYMENT.md](./11-DEPLOYMENT.md)
- [13-DECISIONS-LOG.md](./13-DECISIONS-LOG.md)
