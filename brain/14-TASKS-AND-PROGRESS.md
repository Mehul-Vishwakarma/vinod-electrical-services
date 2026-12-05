# 14 — Tasks and progress

Status as of **2026-12-05**. Update at meaningful milestones, not every edit.

## 2026-12-05 repo audit + P0 remediation

| Item | Evidence | Status |
|---|---|---|
| Served sitemap points at the live host | `public/sitemap.xml` rewritten from `ravi-…` to `vinod-…`; rebuilt `dist/sitemap.xml` checked | `VERIFIED` 2026-12-05 |
| Test suite green on `main` | `npm test` — 13 files, 90/90 pass | `VERIFIED` 2026-12-05 |
| Typecheck + production build | `npm run lint`, `npm run build` | `VERIFIED` 2026-12-05 |
| Brain brand/host sync | `brain/` 00/01/02/05/06/07/08/11/12/13/14 updated; C-010 logged | `VERIFIED` 2026-12-05 |
| Inaccurate "final status" reports removed | `FINAL-REBRAND-STATUS.md`, `REBRAND-SUMMARY.md`, `FINAL-STATUS.txt` deleted; status now lives here | `VERIFIED` 2026-12-05 |
| Legacy static layer still tracked | `styles.css`, root `robots.txt`/`sitemap.xml`, root `assets/`, `_headers`, `metadata.json`, agent scratch files | `PENDING` — P1 cleanup |
| Real-phone call / WhatsApp send / visual QA | — | `PENDING` (owner) |

## 2026-10-26 audit milestone

| Item | Evidence | Status |
|---|---|---|
| Removed fabricated testimonials and seeded demo customers | `src/components/TestimonialSection.tsx` deleted; `scheduleStorage.ts` no longer seeds or returns `sch-sample-*` rows | `VERIFIED` in code |
| Public forms no longer persist customer PII | `EnquiryForm.tsx` / `EnquiryModal.tsx` no longer call `addSchedule`; they only build/open WhatsApp | `VERIFIED` in code |
| Runtime config actually loads | `public/config.js` + `<script src="/config.js">` in `index.html`; root `config.js` removed | `VERIFIED` in build (`dist/config.js`) |
| Per-route canonical / robots / OG URL, admin `noindex` | `src/utils/usePageMeta.ts` | `VERIFIED` in code |
| Phone links normalised to `+91`; local-date form helpers | `src/utils/phone.ts` | `VERIFIED` in code |
| Typecheck + production build | `npm run lint`, `npm run build` | `VERIFIED` 2026-10-26 |
| Preview smoke test | `vite preview`: HTTP 200 for `/`, `/services`, `/about`, `/admin`, `/config.js`, `/theme-init.js`, `/sitemap.xml`, `/robots.txt` | `VERIFIED` 2026-10-26 |
| Real-phone call / WhatsApp send / visual QA | — | `PENDING` (owner) |

## Overall status

**Current stack:** React 18 + TypeScript + Vite + React Router v6, deployed on Vercel. Routes are `/`, `/services`, `/about`, `/area`, `/faq`, `/contact`, `/admin`; old `*.html` URLs remain aliases. The public enquiry flow is an iPhone-style quick form plus `EnquiryModal` (Name, service, phone, area, date, notes) that opens a prefilled WhatsApp message.

**Admin:** `/admin` (`SchedulesPage`, still exported as `RaviSchedulesPage`) is a **device-local** schedule book stored in `localStorage`. It does not receive website enquiries and is not a server dashboard.

**Launch readiness (2026-10-26):** `npm run lint` and `npm run build` pass. `vite preview` returned HTTP 200 for `/`, `/services`, `/about`, `/admin`, `/config.js`, `/theme-init.js`, `/sitemap.xml` and `/robots.txt`. Real-phone call/WhatsApp send, visual QA and production deploy remain `PENDING`. This audit is **not committed or pushed**.

The rows below are historical records from the earlier static-site era. They are kept for context; verify wording against the current React app before relying on them.

Do not mark a task complete because code was written. "Complete" requires the verification named in the task.

## Completed / verified

| Item | Evidence | Status |
|---|---|---|
| Six-page static site: `index.html` (home), `services.html`, `about.html`, `area.html`, `faq.html`, `contact.html` | All six files; per-page title/description/canonical/OG/Twitter heads; `.page-hero` intros | `VERIFIED` structurally 2026-10-23; real-visual/device pass `PENDING` |
| "16 Years of Experience" highlight (owner-confirmed wording, no "+") | `.hero-badge` in home hero + `.trust-strip` highlighted item | `IMPLEMENTED`; re-check copy in `06`, D-018 |
| Language popup (English / हिंदी / Skip), first visit, home page only, persisted choice | `#langModal`, `#langChooseEn/Hi/Skip` in `index.html`; `script.js` `savedLanguage()`/`rememberLanguage()`, `localStorage` key `rkv-lang`, `?lang=hi|en` support | `IMPLEMENTED`; browser test `PENDING` |
| Cross-document View Transitions (smoother page change) | `@view-transition { navigation: auto; }` + 0.24s root transition in `styles.css` | `IMPLEMENTED`; graceful no-op in unsupported browsers |
| Projects/photo gallery section removed | No `#projects`, no `Our Work` links, no `project-*.jpg` references in any page | `VERIFIED` 2026-10-23 via page scan |
| Hero, services overview, process, service-area section, FAQ, contact section, footer | Respective pages | `IMPLEMENTED` |
| Navy/yellow/white visual system and responsive layout | `styles.css` | `VERIFIED` at headless widths 320/360/390/430/768/1440 (single-page era); six-page device check `PENDING` |
| English default + Hindi toggle (now with popup persistence) | `data-hi` / `data-en`; `script.js` `applyLanguage("en")`; `rkv-lang` | `VERIFIED` statically (per-page `data-hi`/`data-en` counts equal); screen-reader test `PENDING` |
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
| Live deployment exists and serves the page | `https://vinod-electrical-services.vercel.app/` — HTTP 200 | `VERIFIED` 2026-12-03 (rebranded React build live) |
| Live `config.js` presence | served HTTP 200 with the owner-supplied electrician/coordinator number; contact actions visible live | `VERIFIED` 2026-10-23 |
| Phase 0 blockers + Phase 1 design-system pass | `script.js`, all six pages, `styles.css`, `.vercelignore`; headless harnesses; see "Phase 0/1 milestone" below | `VERIFIED` at code/headless level 2026-10-23; real-device pass `PENDING` |
| Phase 2 home-page pass | `index.html` hero label; `styles.css` mobile hero/trust/CTA/service-card rules; see "Phase 2 milestone" below | `IMPLEMENTED` 2026-10-23; owner visual review `PENDING` |

## Pending tasks

### P0 — required before launch

| # | Task | Blocked by | Notes |
|---|---|---|---|
| 1 | ~~Approve pushing and deploying the committed local upgrade~~ — **done 2026-10-23** | — | Owner approved (“kro”); pushed `c811bd9..edeb34e`; Vercel auto-deployed; live checks passed ([11](./11-DEPLOYMENT.md)). |
| 2 | ~~Set electrician call + WhatsApp numbers~~ — **done 2026-10-23** | Owner | Set in `config.js` from owner chat (D-023). |
| 3 | ~~Set coordinator name, call + WhatsApp numbers~~ — **done 2026-10-23** | Owner | No separate coordinator; form targets the owner's number (D-023). |
| 4 | Test every contact link on a real phone | — | Links are live; include hero direct actions and the mobile bar. `telHref` now emits `tel:+919752399005`. |
| 5 | Send one complete form enquiry to the owner's WhatsApp | — | Confirm the visitor must press Send and the message arrives. |
| 6 | ~~Add the real logo at `assets/logo.png`~~ — **done 2026-10-23** | — | Owner-supplied file placed (320×320, ~129 KB); header/footer/favicon swap enabled by the probe. Visual check on real device still pending. |
| 7 | Confirm the `#area` landmark is accurate and approved for public directions | Owner | Landmark is directions-only and must not become structured-data NAP. |
| 8 | Run the full responsive/accessibility/content test pass on real devices across all six pages | Task 7 | Use [10](./10-TESTING-CHECKLIST.md). Covers language popup, nav, logo swap, and forms per page.
| 9 | ~~Deploy to Vercel and verify the live six-page upgrade~~ — **done 2026-10-23** | — | Pushed and live-verified; see [11](./11-DEPLOYMENT.md). |

Project photos are no longer a task: the gallery was removed (D-019). Re-adding photos requires an owner decision first ([12](./12-ASSETS-AND-PHOTOS.md)).

### P1 — content and correctness

| # | Task | Blocked by | Notes |
|---|---|---|---|
| 10 | Confirm whether the mobile bar should prefer the electrician | Owner | Current code prefers the coordinator. |
| 11 | Fix the optional email notice if the email path is enabled | Decision | See C-006. |
| 12 | Remove dead `.project-*` CSS from `styles.css` if the owner confirms the gallery stays gone | Decision D-019 | Cosmetic; harmless until then. |
| 20 | Remove the duplicated page-hero/intro heading on every inner page | Design decision | Each inner page currently renders the same eyebrow + title twice: once in `.page-hero` (h1) and again in the following section heading (h2). On `contact.html` this also leaves a large empty band between the two. Confirmed visually at 390 px and 1440 px on 2026-10-23; fix belongs in the secondary-page pass (Phase 3/4). |

### P2 — SEO, privacy, polish

| # | Task | Blocked by | Notes |
|---|---|---|---|
| 13 | ~~Add canonical, `og:image`, `og:url`~~ — **done and LIVE 2026-10-23** on all six pages | — | See [07](./07-SEO-AND-LOCAL.md); owner supplied the Vercel URL. |
| 14 | ~~Add `robots.txt` and `sitemap.xml`~~ — **done 2026-10-23**; sitemap now lists all six URLs | — | Lastmod 2026-10-23. |
| 15 | Add verified `LocalBusiness`/`Electrician` JSON-LD | Verified NAP/hours/area | Owner declined numbers on 2026-10-23 — `PENDING` on owner. |
| 16 | Add a privacy page | Owner contact route | Before analytics/email/CRM. |
| 17 | ~~Consider security headers via `_headers`~~ — **done**, live | — | See [09](./09-SECURITY-AND-PRIVACY.md). |
| 18 | Add `.gitignore` | None | Before adding tooling/env files. |
| 19 | Decide public vs private repository | Owner | Both deploy; public exposes source and contact values. |

## Blockers

- **Owner input:** landmark confirmation, optional email/Instagram, deploy approval.
- **Approval:** the committed upgrade must not be pushed or deployed without explicit owner approval.
- **Technical:** none open for the deployment itself; Vercel Git-integration is now confirmed in practice (pushes deploy automatically — treat every `git push origin main` as a release).
- **Verification:** headless/code-level tests pass and the live HTTP checks passed; real phone, screen reader, six-page visual pass, and end-to-end WhatsApp send are still `PENDING`.

## Last verified test results

| Date | Check | Result |
|---|---|---|
| 2026-10-23 | `node --check script.js` and `node --check config.js` | Passed (final pre-push re-run) |
| 2026-10-23 | `config.js` with owner-supplied number | `whatsappHref` produces `https://wa.me/919752399005`; both cards, hero actions, and form target set to the owner |
| 2026-10-23 | Six-page structure check (`verify-pages.js`) | Passed: one `h1` per page; balanced bilingual pairs (62/39/32/34/38/67); no dead anchors; all internal links resolve; no `#projects` remnants |
| 2026-10-23 | **Live Vercel deployment check (post-push)** | Passed 10/11 patterns: all six pages HTTP `200` with correct titles/H1s; `config.js` serves the owner number; `assets/logo.png` + `og-image.png` HTTP `200`; `sitemap.xml` lists six URLs; HSTS and CSP headers active (the single "FAIL" was a wrong test pattern, not the site) |
| 2026-10-23 | Reduced motion and reveal fallback | Passed: zero pending reveals; content visible without JS |
| 2026-10-23 | Real device / WhatsApp end-to-end | **Not tested** |

### Fix applied during verification

`applyLanguage("hi")` was overwriting a custom `config.serviceArea` value on load, because the service-area elements carry `data-hi`/`data-en`. `script.js` now mirrors the custom value into both attributes before the language pass; re-tested in headless Chrome and the custom area survives toggling.

### Phase 0/1 milestone (2026-10-23)

Uncommitted fixes applied in the working tree:

- `applyLanguage()` no longer replaces whole `innerHTML` for ordinary text. It uses `renderCopy()` with a narrow safe-copy whitelist, so the hero CTA `↗` arrow and other child spans survive EN→HI→EN toggling.
- `setLink()` removes `target` for `tel:` links instead of writing `target="null"`; WhatsApp links still open in a new tab.
- The coordinator card is hidden when its name, phone and WhatsApp match the electrician's; contact page now shows one person.
- The optional email path now shows the honest `noticeEmailUnavailable` message when no endpoint is configured, and the dead form action/method restore code was removed.
- The language toggle click listener is guarded.
- `viewport-fit=cover` added to all six pages.
- Skip link added as the first focusable element on all six pages.
- Contact bar gets `role="navigation"`; mobile bar markup unchanged.
- Design-system pass in `styles.css`: muted colors darkened to pass contrast, small text raised to 11–15 px, iOS inputs set to 16 px (no zoom), 44 px tap targets for buttons/toggles/footer links, mobile brand subtitle hidden at ≤480 px, touch-device hover transforms disabled, hide-on-focus skip link.
- `.vercelignore` excludes `brain/`, agent/README files, `_headers`, `.freebuff/` and `assets/projects/` from the Vercel upload.

Evidence (headless Edge, local `python -m http.server`):

- `node --check script.js` and `node --check config.js` pass.
- Link/anchor check passes on all six pages: one `h1` each, balanced `data-hi`/`data-en` tags, no dead anchors, all internal page targets exist, balanced CSS braces.
- 390 px iframe scan: no horizontal overflow on any of the six pages; brand subtitle `display:none`; form input `16px`; language toggle `44px`; mobile bar `role="navigation"`.
- Functional harness: hero arrow present in EN and HI; `#heroCall` target `null`; `#heroWhatsApp` target `_blank`; coordinator hidden, electrician visible; empty form shows 5 field errors; valid form builds `https://wa.me/919752399005?text=...`; email submit shows the "not set up" notice.
- Before/after screenshots for home and contact at 390 px and 1440 px in `%TEMP%\opencode\rkv-shots`.

Not verified yet: real-phone dial/WhatsApp send, screen-reader pass, and visual review on physical devices.

### Phase 2 milestone (2026-10-23)

Uncommitted home-page pass on top of `5a7b2d6`:

- The decorative hero panel is hidden at ≤700 px. It duplicated the service strip and pushed the services below the fold; the mobile hero is now ~745 px instead of ~1037 px.
- The mobile trust strip is a compact 3-column bar at 341–700 px (1 column at ≤340 px), reducing it from 265 px to 109 px at 390 px. Typography and padding were reduced for the narrower cells.
- The CTA band now has 24–28 px of separation from the trust strip instead of sitting flush against it.
- Service cards are flex columns with the action link pushed to the bottom, so desktop card links align; the link keeps its 44 px tap target.
- The fake-looking `VES / 01` hero label is now the honest location `SHAHDOL · MP`.

Evidence (headless Edge, local server):

- 320/360/390/1440 px: one `h1`, no horizontal overflow, no dead links; home body height 3525 → 3101 px at 390 px.
- `hero-visual` computes `display:none` at 320/360/390 and `block` at 1440.
- Trust strip computes 3 columns at 360/390 and 1 column at 320; CTA top margin 24 px mobile / 28 px desktop.
- Full-page screenshots in `%TEMP%\opencode\rkv-shots` (`home-p2-390.png`, `home-p2-1440.png`).

Not verified yet: owner visual review and real-device check.

## 2026-11-15 - Automated tests and defect fixes

- Added a Vitest + Testing Library suite (`tests/`, `npm test`): 87 tests covering phone helpers, schedule storage, config merge, language/theme contexts, per-route meta, section reveals, and the enquiry form. Test files live outside `src`, so `tsc --noEmit` and `vite build` are unaffected.
- Fixed five reproduced defects: silent submit with no WhatsApp configured (now an honest setup notice), validation focus, error ARIA semantics, stale `?lang=` overriding the saved language, and invalid `tel:+0...` links.
- Finished the earlier motion wiring: `route-transition`, hero stagger, loading-fallback styles, FAQ open animation in `src/index.css`, and `<ScrollReveal />` mounted in the portfolio layout.

Evidence: `npm test` 87/87 pass; `npm run lint` pass; `npm run build` pass (Ravi + portfolio); dev server `http://127.0.0.1:8000/` serves the new CSS (`route-transition`, `loading-fallback` present).

Not verified: real-phone WhatsApp enquiry, visual review of the new motion on a device. Both remain `PENDING`.

## Quick-contact bar placement + Apple-style controls (2026-11-15)

- `src/components/ContactBar.tsx`: three actions only (Call / Book Work / WhatsApp); bar stays hidden until `window.scrollY > 360`; not rendered on `/admin*` or `/schedules*`; `has-bar` body padding still applied on public routes.
- `src/index.css`: quick bar is mobile-only (`@media(min-width:761px)` hides it), 56px rows, 3 equal columns, safe-area padding, dark `bar-call` text fixed to white; removed unused `bar-insta` / `insta-icon-badge` rules.
- Apple-style control block appended to `src/index.css`: `.btn` 48px / 14px radius / spring press / 3px focus ring; `.ios-big-action-btn` 78px / 20px radius with 2-column hero grid at ≥700px; pill `.ios-chip` at 44px; `.ios-date-chip` 44px; `.ios-actions-stack .btn` 52px full width; segmented `.ios-lang-btn`; 40px `.theme-toggle` / `.nav-toggle`; dark variants for outline, call, insta, chip, date chip, segment.
- Contact page already carries the static 4-action card (Book / Call / WhatsApp / Instagram), so no markup change was needed there.

Evidence: `npx vitest run` 87/87; `npm run lint` pass; `npm run build` pass; computed targets at 390px: big action 78px tall / 20px radius, chip 44px, date chip 44px, header CTA 40px; desktop 1440px shows no fixed bar.

Not verified: real-phone bottom-bar safe-area on iOS/Android (still `PENDING`).

## 2026-12-03 - Navigation, mobile hero, SEO integrity and logo weight

- `src/components/Header.tsx`: restored primary navigation (Services / About / Area / FAQ / Contact) with `NavLink` active state and `aria-current`; added a hamburger panel below 900px with Book Work / Call / WhatsApp / theme actions; menu closes on route change and `Escape`.
- `src/index.css`: added the header-nav styles, sticky-header scroll offset (92px), compact language control and theme placement at ≤560px, icon-only Book button at ≤1060px, and a tighter mobile hero (smaller action buttons, padding and gaps) so the services section arrives sooner.
- `src/pages/ServicesPage.tsx`: added a bottom Call / WhatsApp strip for visitors who cannot choose a service card.
- `index.html`: removed the invented `priceRange: "$$"` from the `Electrician` JSON-LD (claim integrity) and added `@id` / `url`.
- `public/assets/logo.png`: resized 320×320 → 128×128, 126.3 KB → 25.1 KB (displayed at 36–48px). Footer logo is now lazy-loaded.
- `public/sitemap.xml` + root `sitemap.xml`: canonical clean routes, `lastmod` 2026-12-03.
- `tests/headerNav.test.tsx`: new coverage for link rendering, toggle `aria-expanded`, and close-on-navigation.

Evidence: `npm run lint` pass; `npm test` 90/90 pass (87 existing + 3 header-nav); `npm run build` pass (CSS 63.60 KB / 12.37 KB gzip, main JS 210.37 KB / 67.53 KB gzip).

Not verified: physical-device visual check of the new header at 320–430px, and the iPhone Safari safe-area behaviour. Both remain `PENDING`.

## 2026-12-03 - Home hero CTA hierarchy

- `src/pages/HomePage.tsx`: replaced the four equal hero buttons (Book / Call / WhatsApp / Instagram) with a clear hierarchy: one full-width primary "Book Work Online" button, a compact Call + WhatsApp pair, and Instagram as a subtle text link. Call shows the real configured number; WhatsApp keeps the "send photo or message" hint.
- `src/index.css`: added `.ios-hero-cta`, `.ios-hero-primary`, `.ios-hero-secondary`, `.ios-contact-btn` / `.ios-contact-emoji` / `.ios-contact-copy`, and `.ios-insta-link`, including dark-theme call styling. Removed the dead `.ios-hero-cta-grid` rules; the Call/WhatsApp pair stacks only below 360px.
- `brain/04-WEBSITE-STRUCTURE.md`: documented the new hero CTA hierarchy and retired grid class.

Evidence: `npm run lint` pass; `npm test` 90/90 pass; `npm run build` pass (CSS 65.16 KB / 12.51 KB gzip after the polish pass).

Not verified: visual check of the new hierarchy on a real phone; Instagram link placement depends on `config.instagramUrl` being set. Both remain `PENDING` for owner review.

## 2026-12-03 - Impeccable design/UX polish pass

- Removed decorative uppercase kickers/eyebrows from Home, Services, About, Contact, FAQ, Area, 404 and the CTA section. Headings now lead directly; dead `.eyebrow`, `.ios-kicker` and `.not-found-kicker` styles were deleted.
- Fixed the 390px/320px header: language and menu controls are 44×44px, the language segment loses its pill-in-pill wrapper, and the brand truncates instead of pushing content off-screen. Confirmed `scrollWidth === innerWidth` at 320, 390, 768 and 1440px.
- Replaced `#25D366` WhatsApp surfaces with darker greens (`#0f7a3d` / `#0f7f3f`) so white text clears contrast; navy/page-hero/footer text now uses explicit `#fff` so dark-mode token overrides cannot hide headings.
- Removed side-stripe accent borders from `.trust-item.is-highlight`, `.inline-cta`, `.contact-prep`, `.ios-notice-box`, `.beginner-guide-banner::before` and `.service-card::before`; highlights use a full border or tinted background.
- Home hero CTA hierarchy retained: one primary Book button, a Call/WhatsApp pair, and a subtle Instagram link.

Evidence: `npm run lint` pass; `npm test` 90/90 pass; `npm run build` pass (CSS 65.16 KB / 12.51 KB gzip). Renders verified at 390px (Home, Services, Contact, FAQ, light + dark) and 1440px. Impeccable detector returns `[]` for the changed files.

Not verified: real-phone visual/WhatsApp pass remains `PENDING` for the owner.

## 2026-12-03 - Hero rebuild & language auto-default

- **Hero CTA rebuild** (`src/pages/HomePage.tsx`, `src/index.css`): replaced the three-card hero buttons with a compact inline pill row — primary amber "Book Work Online", glass pill with phone number, subtle WhatsApp green pill, helper copy underneath; inline SVG icons (`BoltIcon`, `PhoneIcon`, `ChatIcon`); soft amber/blue glow + 3.5% electrical grid on the hero background; tighter vertical rhythm so the services grid starts above the fold.
- **Language modal 3-second auto-English** (`src/components/LangModal.tsx`): if the visitor makes no choice within 3 seconds, the modal closes and English is selected (Escape/backdrop click also default to English).
- `README.md` updated with both changes.

Evidence: `npm run lint` pass; `npm test` 90/90 pass; `npm run build` pass (CSS 64.97 KB / 12.59 KB gzip).

Not verified: real-phone visual/WhatsApp pass remains `PENDING` for the owner.

## Next action

**Exact next step:** owner review of the 2026-12-03 navigation/mobile/SEO pass. The local working tree already contained a large uncommitted Phase 2 change set before this pass; review both together before deciding what to commit. Do not push until the owner approves; a push to `main` auto-deploys. The real-phone pass (live URL, language toggle, every contact link, one complete WhatsApp enquiry) remains the launch gate and is still `PENDING`.

Remaining owner inputs: landmark confirmation, optional email/Instagram (contact number and logo done 2026-10-23).

## Related

- [00-START-HERE.md](./00-START-HERE.md)
- [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
- [11-DEPLOYMENT.md](./11-DEPLOYMENT.md)
- [13-DECISIONS-LOG.md](./13-DECISIONS-LOG.md)
