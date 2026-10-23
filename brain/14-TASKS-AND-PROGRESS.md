# 14 — Tasks and progress

Status as of **2026-10-23**. Update at meaningful milestones, not every edit.

## Overall status

**Current scope:** the site is now **six static pages** (`index.html` home with the "16 Years of Experience" highlight, trust strip, CTA band and services overview; `services.html`; `about.html`; `area.html`; `faq.html`; `contact.html`), plus the earlier upgrade items (hero direct actions, responsive/contrast polish, progressive reveals, deferred scripts, page-specific metadata). A first-visit language popup (English default, Skip supported, `localStorage` + `?lang=` persistence) and CSS cross-document View Transitions are in. The projects/photo gallery was removed. **The owner-supplied contact number is configured** (`config.js`, D-023) and a no-rates pricing line was added on the contact page (D-022). A live Vercel deployment exists (`https://vinod-electrical-services.vercel.app/`), but it serves the previous single-page release `c811bd9` — the live contact buttons are still hidden until the current commits are deployed.

**Working tree:** the multi-page/experience/language-popup work is committed locally and **not pushed**. Temporary generator/verifier scripts live outside the repo (`%TEMP%\opencode`).

**Launch readiness:** still blocked on deploy approval (standing **“Do not deploy”** instruction), landmark confirmation, real-device tests. Contact numbers, coordinator assignment, and the pricing line are done.

Do not mark a task complete because code was written. "Complete" requires the verification named in the task.

## Completed / verified

| Item | Evidence | Status |
|---|---|---|
| Six-page static site: `index.html` (home), `services.html`, `about.html`, `area.html`, `faq.html`, `contact.html` | All six files; per-page title/description/canonical/OG/Twitter heads; `.page-hero` intros | `VERIFIED` structurally 2026-10-23; real-visual/device pass `PENDING` |
| "16 Years of Experience" highlight (owner-confirmed wording, no "+") | `.hero-badge` in home hero + `.trust-strip` highlighted item | `IMPLEMENTED`; re-check copy in `06`, D-018 |
| Language popup (English / हिंदी / Skip), first visit, home page only, persisted choice | `#langModal`, `#langChooseEn/Hi/Skip` in `index.html`; `script.js` `savedLanguage()`/`rememberLanguage()`, `localStorage` key `vkv-lang`, `?lang=hi|en` support | `IMPLEMENTED`; browser test `PENDING` |
| Cross-document View Transitions (smoother page change) | `@view-transition { navigation: auto; }` + 0.24s root transition in `styles.css` | `IMPLEMENTED`; graceful no-op in unsupported browsers |
| Projects/photo gallery section removed | No `#projects`, no `Our Work` links, no `project-*.jpg` references in any page | `VERIFIED` 2026-10-23 via page scan |
| Hero, services overview, process, service-area section, FAQ, contact section, footer | Respective pages | `IMPLEMENTED` |
| Navy/yellow/white visual system and responsive layout | `styles.css` | `VERIFIED` at headless widths 320/360/390/430/768/1440 (single-page era); six-page device check `PENDING` |
| English default + Hindi toggle (now with popup persistence) | `data-hi` / `data-en`; `script.js` `applyLanguage("en")`; `vkv-lang` | `VERIFIED` statically (per-page `data-hi`/`data-en` counts equal); screen-reader test `PENDING` |
| Contact configuration gating | `script.js` `setLink()`; electrician + coordinator = owner-supplied number | `VERIFIED` in code and headless tests; gating verified by `whatsappHref` producing `wa.me/919752399005` |
| Enquiry form validation and WhatsApp message builder | `contact.html` + `script.js` | `VERIFIED` at code level; real end-to-end send `PENDING` |
| Hero direct electrician Call/WhatsApp | `#heroDirect`, `#heroCall`, `#heroWhatsApp` | `VERIFIED` hidden with empty config and visible with fake config |
| Service-area page section | `area.html`; `.area-layout`; Google Maps search link | `IMPLEMENTED`; landmark accuracy `PENDING` |
| Site nav across six pages at 900px breakpoint | every page's header + `styles.css` + `script.js` | `VERIFIED` structurally (same header markup everywhere); mobile menu device check `PENDING` |
| Progressive section reveals and reduced-motion safety | `script.js` `IntersectionObserver`; `styles.css` | `VERIFIED` (single-page era); content visible without JS |
| Honest logo fallback | `assets/logo.png` present; inline badge remains the no-JS/fallback view | `VERIFIED` structurally; visual check `PENDING` |
| Mobile navigation, skip link, focus styles, reduced-motion support | every page / `styles.css` | `IMPLEMENTED`; accessibility test `PENDING` |
| Business/design/requirements knowledge base | `brain/*.md` | `VERIFIED` for link integrity; mid-sync for the multi-page change (01/11/12/13/14 updated 2026-10-23) |
| Root project overview + agent instructions | `README.md`, `README-HI-EN.md`, `AGENTS.md` | `VERIFIED` — revised for the multi-page, English-default site |
| JS syntax | `node --check script.js`, `node --check config.js` | `VERIFIED` 2026-10-23 |
| Six-page structure check (one `h1` per page, balanced `data-hi`/`data-en`, no dead anchors, all internal `*.html` targets exist) | `%TEMP%\opencode\verify-pages.js` | `VERIFIED` 2026-10-23 (index 62/62, services 39/39, about 32/32, area 34/34, faq 38/38, contact 67/67 bilingual pairs) |
| Canonical, `og:url`, `og:image` (1200×630 `assets/og-image.png`), `og:image:width/height/alt`, Twitter `summary_large_image` — on every page | each page's `<head>` | `VERIFIED` in repo; live build still previous release |
| `FAQPage` JSON-LD — 6 visible Hindi Q&As, answers byte-identical to `data-hi` copy | `faq.html` schema + automated comparison (6/6 MATCH, single-page era) | `VERIFIED` 2026-10-23 |
| `sitemap.xml` with six URLs for the Vercel URL + `robots.txt` | repo root files; live single-URL version | `VERIFIED` in repo (lastmod 2026-10-23) |
| Security headers and CSP | `vercel.json`, `_headers`; live header check | `VERIFIED` 2026-10-23 |
| Live deployment exists and serves the page | `https://vinod-electrical-services.vercel.app/` — HTTP 200 | `VERIFIED` 2026-10-23 (live build is the old single page) |
| Live `config.js` presence | served HTTP 200, all values empty; contact actions hidden live | `VERIFIED` 2026-10-23 |

## Pending tasks

### P0 — required before launch

| # | Task | Blocked by | Notes |
|---|---|---|---|
| 1 | Approve pushing and deploying the committed local upgrade | Owner | Owner said “Do not deploy”; push may deploy via Vercel. Commits are local only. |
| 2 | ~~Set electrician call + WhatsApp numbers~~ — **done 2026-10-23** | Owner | Set in `config.js` from owner chat (D-023). |
| 3 | ~~Set coordinator name, call + WhatsApp numbers~~ — **done 2026-10-23** | Owner | No separate coordinator; form targets the owner's number (D-023). |
| 4 | Test every contact link on a real phone | Task 1 | Links are now live in `config.js`; include hero direct actions and the mobile bar. Also check `tel:+9752399005` dials correctly (10-digit form; switch to `919752399005` if not). |
| 5 | Send one complete form enquiry to the owner's WhatsApp | Task 1 | Confirm the visitor must press Send and the message arrives. |
| 6 | ~~Add the real logo at `assets/logo.png`~~ — **done 2026-10-23** | — | Owner-supplied file placed (320×320, ~129 KB); header/footer/favicon swap enabled by the probe. Visual check on real device still pending. |
| 7 | Confirm the `#area` landmark is accurate and approved for public directions | Owner | Landmark is directions-only and must not become structured-data NAP. |
| 8 | Run the full responsive/accessibility/content test pass on real devices across all six pages | Tasks 1, 7 | Use [10](./10-TESTING-CHECKLIST.md). Covers language popup, nav, logo swap, and forms per page. |
| 9 | Deploy to Vercel and verify the live six-page upgrade | Tasks 1–8 | Update [11](./11-DEPLOYMENT.md) only after verification. |

Project photos are no longer a task: the gallery was removed (D-019). Re-adding photos requires an owner decision first ([12](./12-ASSETS-AND-PHOTOS.md)).

### P1 — content and correctness

| # | Task | Blocked by | Notes |
|---|---|---|---|
| 10 | Confirm whether the mobile bar should prefer the electrician | Owner | Current code prefers the coordinator. |
| 11 | Fix the optional email notice if the email path is enabled | Decision | See C-006. |
| 12 | Remove dead `.project-*` CSS from `styles.css` if the owner confirms the gallery stays gone | Decision D-019 | Cosmetic; harmless until then. |

### P2 — SEO, privacy, polish

| # | Task | Blocked by | Notes |
|---|---|---|---|
| 13 | ~~Add canonical, `og:image`, `og:url`~~ — **done 2026-10-23** on all six pages; deploy pending | — | See [07](./07-SEO-AND-LOCAL.md); owner supplied the Vercel URL. |
| 14 | ~~Add `robots.txt` and `sitemap.xml`~~ — **done 2026-10-23**; sitemap now lists all six URLs | — | Lastmod 2026-10-23. |
| 15 | Add verified `LocalBusiness`/`Electrician` JSON-LD | Verified NAP/hours/area | Owner declined numbers on 2026-10-23 — `PENDING` on owner. |
| 16 | Add a privacy page | Owner contact route | Before analytics/email/CRM. |
| 17 | ~~Consider security headers via `_headers`~~ — **done**, live | — | See [09](./09-SECURITY-AND-PRIVACY.md). |
| 18 | Add `.gitignore` | None | Before adding tooling/env files. |
| 19 | Decide public vs private repository | Owner | Both deploy; public exposes source and contact values. |

## Blockers

- **Owner input:** landmark confirmation, optional email/Instagram, deploy approval.
- **Approval:** the committed upgrade must not be pushed or deployed without explicit owner approval.
- **Technical:** local upgrade not deployed; Vercel Git-integration behaviour not confirmed in the dashboard.
- **Verification:** headless/code-level tests pass; real phone, screen reader, six-page visual pass, and end-to-end WhatsApp send are still `PENDING`.

## Last verified test results

| Date | Check | Result |
|---|---|---|
| 2026-10-23 | `node --check script.js` and `node --check config.js` | Passed (re-run after config + contact-page edits) |
| 2026-10-23 | `config.js` with owner-supplied number | `whatsappHref` produces `https://wa.me/919752399005`; both cards, hero actions, and form target set to the owner |
| 2026-10-23 | Six-page structure check (`verify-pages.js`) | Passed: one `h1` per page; balanced bilingual pairs (62/39/32/34/38/67); no dead anchors; all internal links resolve; no `#projects` remnants |
| 2026-10-23 | Page generator re-run | Reproducible: all six pages regenerate cleanly from restored source (generator in `%TEMP%\opencode\split-pages.js`) |
| 2026-10-23 | Bilingual attribute counts (single-page era) | Passed (141 / 141); superseded by per-page counts above |
| 2026-10-23 | Empty-config and fake-config headless behavior | Passed: hero direct, contact links, coordinator routing, language toggle, validation, WhatsApp URL/message, fallback, notices, `serviceArea` (single-page era) |
| 2026-10-23 | Responsive headless pass (320–1440) | Passed for the single page; six-page device check pending |
| 2026-10-23 | Reduced motion and reveal fallback | Passed: zero pending reveals; content visible without JS |
| 2026-10-23 | Real device / WhatsApp end-to-end | **Not tested** |
| 2026-10-23 | Live Vercel check | Page/config/robots/sitemap/og-image all HTTP 200; headers/CSP active; live build is previous single-page release |

### Fix applied during verification

`applyLanguage("hi")` was overwriting a custom `config.serviceArea` value on load, because the service-area elements carry `data-hi`/`data-en`. `script.js` now mirrors the custom value into both attributes before the language pass; re-tested in headless Chrome and the custom area survives toggling.

## Next action

**Exact next step:** contact config is in and the pricing line is added; the work is committed locally. Ask the owner to approve pushing/deploying. Do **not** push or deploy without that approval — the standing owner instruction is “Do not deploy,” and pushing `main` may trigger Vercel.

Then run the device pass on all six pages ([10](./10-TESTING-CHECKLIST.md)): language popup first visit + persistence, page navigation, contact links (note the 10-digit `tel:` form caveat in [05](./05-CONTACT-AND-LEADS.md)), the contact form with one complete WhatsApp enquiry, and the pricing wording.

Remaining owner inputs: landmark confirmation, optional email/Instagram (logo done 2026-10-23).

## Related

- [00-START-HERE.md](./00-START-HERE.md)
- [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
- [11-DEPLOYMENT.md](./11-DEPLOYMENT.md)
- [13-DECISIONS-LOG.md](./13-DECISIONS-LOG.md)
