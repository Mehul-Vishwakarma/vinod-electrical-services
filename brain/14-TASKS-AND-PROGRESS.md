# 14 — Tasks and progress

Status as of **2026-10-23**. Update at meaningful milestones, not every edit.

## Overall status

**Current scope:** the one-page static website is implemented, bilingual, and structurally complete. A live Vercel deployment exists (`https://vinod-electrical-services.vercel.app/`, owner-confirmed and live-checked 2026-10-23), but the deployed build ships **without `config.js`** — contact actions are hidden on the live site — and the new SEO metadata is not yet deployed.

**Launch readiness:** blocked mostly on owner-supplied contact details and assets, plus a redeploy that includes `config.js` and the SEO files.

Do not mark a task complete because code was written. "Complete" requires the verification named in the task.

## Completed / verified

| Item | Evidence | Status |
|---|---|---|
| Static single-page site with hero, services, projects, process, contact, footer | `index.html` | `IMPLEMENTED` |
| Navy/yellow/white visual system and responsive layout | `styles.css` | `IMPLEMENTED`; browser testing `PENDING` |
| Hindi default + English toggle | `data-hi` / `data-en`; `script.js` `applyLanguage()` | `IMPLEMENTED`; manual test `PENDING` |
| Contact configuration gating | `script.js` `setLink()`; all config values empty | `VERIFIED` in code inspection |
| Enquiry form validation and WhatsApp message builder | `script.js` lines ~224–344 | `IMPLEMENTED`; code-level browser test passed, real end-to-end send `PENDING` |
| Contact wiring, language toggle, validation, notices, and `serviceArea` override | Headless Chrome test on a temporary copy with fake numbers | `VERIFIED` 2026-10-23 at code level; real-phone test `PENDING` |
| Honest logo/photo fallbacks | inline badge; gradient hero; placeholder panels | `VERIFIED` |
| Mobile navigation, skip link, focus styles, reduced-motion support | `index.html` / `styles.css` | `IMPLEMENTED`; accessibility test `PENDING` |
| Business/design/requirements knowledge base | `brain/*.md` | `VERIFIED` for link integrity and content consistency |
| Root project overview + agent instructions | `README.md`, `AGENTS.md` | `VERIFIED` |
| JS syntax | `node --check script.js`, `node --check config.js` | `VERIFIED` 2026-10-23 |
| In-page anchors | all `href="#..."` targets exist | `VERIFIED` 2026-10-23 |
| Bilingual attribute coverage | 85 `data-hi` and 85 `data-en` occurrences | `VERIFIED` 2026-10-23 |
| Git/deploy state | no remote; `config.js` untracked | `VERIFIED` 2026-10-23 |
| Canonical, `og:url`, `og:image` (1200×630 `assets/og-image.png`), `og:image:width/height/alt`, Twitter `summary_large_image` | `index.html` head | `VERIFIED` in repo 2026-10-23; live after next deploy |
| `FAQPage` JSON-LD — 6 visible Hindi Q&As, answers byte-identical to `data-hi` copy | `index.html` schema + automated comparison (6/6 MATCH) | `VERIFIED` 2026-10-23 |
| `robots.txt` (allow all + sitemap ref) and `sitemap.xml` (single URL, `lastmod` 2026-10-23) | repo root files | `VERIFIED` in repo 2026-10-23 |
| Live deployment exists and serves the page | `https://vinod-electrical-services.vercel.app/` — HTTP 200, expected title/date | `VERIFIED` 2026-10-23 (owner-provided URL) |
| Live `config.js` presence | `https://vinod-electrical-services.vercel.app/config.js` — HTTP 404; contact actions hidden live | `VERIFIED` 2026-10-23 |

## Pending tasks

### P0 — required before launch

| # | Task | Blocked by | Notes |
|---|---|---|---|
| 1 | Add `config.js` to Git | None | It is currently untracked; deployment would omit it. |
| 2 | Set electrician call + WhatsApp numbers | Owner | Use `91XXXXXXXXXX` digits only. |
| 3 | Set coordinator name, call + WhatsApp numbers | Owner | `coordinatorWhatsApp` is the form target. |
| 4 | Test every contact link on a real phone | Task 2–3 | Include mobile bar priority. |
| 5 | Send one complete form enquiry to the coordinator | Task 3 | Confirm the visitor must press Send and the message arrives. |
| 6 | Add the real logo at `assets/logo.png` or approve the badge as final | Owner asset | Loader already supports it. |
| 7 | Add genuine, permission-cleared photos, or keep honest placeholders | Owner assets | See [12](./12-ASSETS-AND-PHOTOS.md). |
| 8 | Run the full responsive/accessibility/content test pass | Tasks 2–7 | Use [10](./10-TESTING-CHECKLIST.md). |
| 9 | Deploy to Cloudflare Pages and verify the live URL | Tasks 1–8 | Update [11](./11-DEPLOYMENT.md) only after verification. |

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

- **Owner input:** all contact numbers, coordinator identity, optional email/Instagram, exact service area, hours/pricing claims, logo file, photo permissions.
- **Technical:** `config.js` untracked and missing from the live deployment (404); no Git remote; Vercel deployment method undocumented; SEO files not yet in the live deploy.
- **Verification:** no browser/device/screen-reader test has been run yet.

## Last verified test results

| Date | Check | Result |
|---|---|---|
| 2026-10-23 | `node --check script.js` and `node --check config.js` | Passed |
| 2026-10-23 | All in-page anchor targets | Passed (18 links) |
| 2026-10-23 | Bilingual attribute counts | Passed (85 / 85) |
| 2026-10-23 | Brain relative-link scan | Passed after final docs were created |
| 2026-10-23 | Contact config values | All empty; UI gracefully hidden |
| 2026-10-23 | Headless Chrome smoke test (temporary fake config) | Passed: contact links, coordinator routing, language toggle, validation, WhatsApp URL/message, notices, `serviceArea` |
| 2026-10-23 | Real device / WhatsApp end-to-end | **Not tested** |
| 2026-10-23 | Live Vercel URL check | HTTP 200, expected title; `config.js` 404 (contact hidden live) |
| 2026-10-23 | `node --check script.js`, `config.js`, JSON-LD parse, head-tag audit, robots/sitemap check | Passed |

### Fix applied during verification

`applyLanguage("hi")` was overwriting a custom `config.serviceArea` value on load, because the service-area elements carry `data-hi`/`data-en`. `script.js` now mirrors the custom value into both attributes before the language pass; re-tested in headless Chrome and the custom area survives toggling.

## Next action

**Exact next step:** add `config.js` to Git and redeploy so the live site gets working contact actions **and** the new SEO metadata (`canonical`, `og:url`, `og:image`, FAQ schema, `robots.txt`, `sitemap.xml`). Then set the electrician's call and WhatsApp numbers and the coordinator's name, call, and WhatsApp numbers in `config.js` using digits-only `91XXXXXXXXXX` format, and re-test the live contact actions. Only after the live site has working enquiry paths, submit the site to Google Search Console.

If those details are not available yet, the next best step is to supply the real `assets/logo.png` and one permission-cleared hero photo so the visual placeholders can be replaced.

## Related

- [00-START-HERE.md](./00-START-HERE.md)
- [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
- [11-DEPLOYMENT.md](./11-DEPLOYMENT.md)
- [13-DECISIONS-LOG.md](./13-DECISIONS-LOG.md)
