# 13 — Decisions log

Newest decisions at the bottom. Add an entry whenever a confirmed decision changes. Statuses: `CONFIRMED`, `PROPOSED`, `PENDING`, `VERIFIED`.

## Confirmed decisions

| ID | Date | Decision | Reason | Status |
|---|---|---|---|---|
| D-001 | 2026-10-23 (initial commit) | Build a single-page static site with plain HTML/CSS/JS; no framework or backend. | Lead generation needs speed and simplicity; free static hosting; no data storage. | `CONFIRMED` |
| D-002 | 2026-10-23 | Hindi is the default language; English is available through an in-page toggle. | Local audience; English for wider comprehension. | `SUPERSEDED` by D-017 |
| D-003 | 2026-10-23 | Use navy `#0B1C2C`, electric yellow `#F4BD32`, and white as the brand palette. | Owner-supplied visual identity. | `CONFIRMED` |
| D-004 | 2026-10-23 | Show two contact persons: the electrician and an enquiry coordinator. | Direct access to the tradesperson plus a routed enquiry path. | `CONFIRMED` — amended by D-023: both roles now show the owner |
| D-005 | 2026-10-23 | The enquiry form prepares a WhatsApp message for the coordinator; the visitor must press Send. | No backend; WhatsApp is the practical local channel; no silent sending. | `CONFIRMED` |
| D-006 | 2026-10-23 | Hide unconfigured contact buttons and show an honest setup message instead of broken links. | Avoid fake or dead contact paths. | `CONFIRMED` |
| D-007 | 2026-10-23 | Do not invent contact details, reviews, prices, hours, certifications, or completed-work proof. Use honest placeholders. | Trust and accuracy. | `CONFIRMED` |
| D-008 | 2026-10-23 | The site is for lead generation, not e-commerce. | Owner brief; no products, cart, or payments. | `CONFIRMED` |
| D-009 | 2026-10-23 | Target free static hosting, preferably Cloudflare Pages. | Cost and simplicity; not yet deployed. | `CONFIRMED` as target; deployment `PENDING` |
| D-010 | 2026-10-23 | Create this `brain/` knowledge base and a short root `README.md`; keep `README-HI-EN.md` as the detailed setup guide. | Preserve project context across sessions without duplicating everything. | `CONFIRMED` |
| D-011 | 2026-10-23 | Keep `config.js` as the single runtime source for contact values. | One safe place to configure, no scattered numbers. | `CONFIRMED` |
| D-012 | 2026-10-23 | Use `https://ravi-electrical-services.vercel.app/` as the canonical deployment URL for metadata, robots.txt, and sitemap until a custom domain is decided. | Owner provided the live Vercel URL; single host keeps canonical clean. | `SUPERSEDED` by D-032 |
| D-013 | 2026-10-23 | Add a `#area` service-area section with the owner-supplied landmark shown **for directions only**, labelled as not a shop/office/public address, with a Google Maps search link. Do not use the landmark in structured data or as verified NAP. | Gives local context without inventing or over-claiming a business address. | `CONFIRMED`; landmark accuracy `PENDING` |
| D-014 | 2026-10-23 | Show config-gated electrician Call/WhatsApp actions below the hero CTAs when a valid electrician number exists. | Reduces friction for the primary mobile conversion; hides honestly when unconfigured. | `CONFIRMED` |
| D-015 | 2026-10-23 | Use one-time, below-fold section reveals, a 900px navigation breakpoint, and additive typography/contrast polish instead of a redesign. | Improves perceived quality and mobile usability while preserving the static stack and existing copy. | `CONFIRMED` |
| D-016 | 2026-10-23 | Hold deployment of the current upgrade until the owner explicitly approves it. | Owner instruction: “Do not deploy.” Pushing to `main` may deploy via Vercel. | `Lifted 2026-10-23` — owner approved (“kro”); the six-page release was pushed and live-verified |
| D-017 | 2026-10-23 | Make English the default website language; Hindi remains available via the in-page toggle. Static HTML text is English so the first paint and no-JS view are English. | Owner instruction: “English should come first.” Supersedes D-002. | `CONFIRMED` |
| D-018 | 2026-10-23 | Adopt **“16 Years of Experience”** as the owner-confirmed experience claim, highlighted at the top of the home page (hero badge + trust strip). No “+”, no other experience claims. | Owner stated “16 years of experience” and asked for it highlighted at the start. Fills open question 12 for this claim only. | `CONFIRMED` |
| D-019 | 2026-10-23 | Split the single page into six static pages (`index`, `services`, `about`, `area`, `faq`, `contact`) with hand-duplicated shared markup (no build step). Remove the projects/photo gallery section entirely. | Owner asked for “different different pages of all instead of one index.html” and to remove “the photo wali cheez”. | `CONFIRMED` |
| D-020 | 2026-10-23 | First-visit language popup on the home page only (English / हिंदी / Skip), English default; the choice persists in `localStorage` (`rkv-lang`) and is honoured from `?lang=hi|en`. | Owner asked for a language-selection popup with a Skip button and English as default. | `CONFIRMED` |
| D-021 | 2026-10-23 | Enable CSS cross-document View Transitions for smoother multi-page navigation; keep the static stack otherwise unchanged. | Supports the owner's “make pages rendering smoother” request without new dependencies. | `CONFIRMED` |
| D-022 | 2026-10-23 | Publish no prices. The contact page states “The rate is decided after we discuss your work” / “दर काम पर बात करने के बाद तय होती है” and nothing more. | Owner: “pricing wala toh decide baat karne me hoga — aisa likh dena.” | `CONFIRMED` |
| D-023 | 2026-10-23 | No separate enquiry coordinator. The owner's own mobile number receives calls, WhatsApp, and all form enquiries; the coordinator card shows Ravi Kumar Vishwakarma. | Owner supplied the number and confirmed “Nahi, abhi Ravi ka hi number rakh do.” Fills open questions 1–4 (electrician side) except email/Instagram. | `CONFIRMED` |
| D-024 | 2026-10-23 | Rewrite imported dynamic project into React 18 + TypeScript + Vite SPA on port 3000. | Cross-framework migration to React while strictly preserving all six routes, brand design system, English/Hindi language switching, 16 years experience claim, and WhatsApp enquiry flow. | `CONFIRMED` |
| D-025 | 2026-10-24 | Add light/high-contrast dark mode toggle with localStorage persistence; add ErrorBoundary, honeypot anti-spam, and strict input sanitization. | Accessibility enhancement, user preference persistence, and form security hardening. | `CONFIRMED` |
| D-026 | 2026-10-26 | Remove the fabricated testimonial carousel and seeded demo customers. Public enquiry forms no longer write customer data to `localStorage`; `/admin` is documented as a device-local manual schedule book. | The fabricated reviews, names, phone numbers and “payment received” notes violated D-007. The forms must only prepare a WhatsApp message (D-005). | `CONFIRMED` — `npm run lint` + `npm run build` pass |
| D-027 | 2026-10-26 | Move runtime contact config to `public/config.js` and load it from `index.html`; `src/config.ts` keeps the typed defaults. | The old root `config.js` was never loaded by the React app, so `window.RKV_CONFIG` overrides silently did nothing. | `CONFIRMED` — build copies `config.js` to `dist/` |
| D-028 | 2026-10-26 | Set per-route canonical/`og:url`/robots, mark `/admin` and unknown routes `noindex`, normalise Indian phone links to `+91`, and use local (not UTC) dates in the forms. | Fixes wrong canonical URLs, indexable admin/404 pages, `tel:+<10 digits>` dialling, and the early-morning date-off-by-one bug. | `CONFIRMED` |
| D-029 | 2026-10-29 | Rename the public brand to **Ravi Electrical Services** and the owner to **Ravi Kumar Vishwakarma**; change the canonical host to `ravi-electrical-services.vercel.app`; rename code identifiers (`RaviSchedulesPage`, `/ravi-schedules`, `RKV_CONFIG`, `rkv-*` storage keys) and the project folder to `ravi-electrical services`. The Instagram handle `@vinod_kumar_vishwakarma_sdl`, phone number and GitHub remote stay unchanged. | Owner requested a full rebrand of the project. Instagram was explicitly kept, and the existing GitHub remote cannot be renamed from the codebase. | `SUPERSEDED` by D-032 |
| D-030 | 2026-11-15 | Add an automated Vitest + Testing Library suite in `tests/` (`npm test`) and fix the defects it reproduced: honest setup notice when WhatsApp is unconfigured, focus + `aria-invalid`/`aria-describedby`/`role="alert"` on form errors, `?lang=` rewrite so the stored language wins on reload, rejection of leading-zero `tel:` values, and the missing route/hero/loading/FAQ motion CSS. | AGENTS.md and the testing checklist already required the notice, focus and ARIA behaviour; a shared `?lang=hi` link silently overrode the saved choice; `telHref()` emitted invalid `tel:+0...`; the earlier animation commit left `ScrollReveal` unmounted and the motion block missing. | `CONFIRMED` - `npm test` (87 tests), `npm run lint`, `npm run build` pass |
| D-031 | 2026-11-15 | Restrict the fixed quick-contact bar to mobile (`max-width:760px`), reduce it to three actions (Call / Book Work / WhatsApp), reveal it only after 360px of scroll, and hide it on `/admin*` and `/schedules*`. Desktop keeps the header CTA, hero CTAs and the static contact-page action card. Add Apple-style control styling (larger targets, 14-20px radii, soft layered shadows, spring press, focus ring, 16px form inputs). | The floating desktop pill duplicated the header/hero CTAs and overlapped content; Instagram is not a contact action and already sits in the footer and contact page; the bar doubled the hero CTAs above the fold. Owner picked "Mobile 3-slot + Contact card". | `CONFIRMED` - owner choice 2026-11-15; `npm test` 87/87, `npm run lint`, `npm run build` pass; visual check at 390px and 1440px |
| D-032 | 2026-12-05 | Rebrand the public brand to **Vinod Electrical Services** and the owner to **Vinod Kumar Vishwakarma**, and make `https://vinod-electrical-services.vercel.app/` the single canonical host in every tracked surface: code, `public/config.js`, `src/config.ts`, `index.html`, the served `public/sitemap.xml`, brain docs, package metadata and `README-HI-EN.md`. Supersedes D-029 and D-012. Code-only identifiers (`RKV_CONFIG`, `rkv-*` storage keys) stay for compatibility. | Owner-confirmed on 2026-12-03 (C-009). The first rebrand pass left the served sitemap, eleven test assertions, the Hindi README, `package-lock.json` and most of `brain/` on the old brand. Because `brain/` is the declared source of truth, stale brand docs would misdirect the next change. | `CONFIRMED` - `npm test` 90/90, `npm run lint`, `npm run build` pass 2026-12-05 |

## Recommendations — not yet approved

| ID | Date | Recommendation | Why | Status |
|---|---|---|---|---|
| R-001 | 2026-10-23 | Track `config.js` in Git before deployment. | It was untracked; a deploy would ship without contact configuration. | `VERIFIED` — tracked and served live empty |
| R-002 | 2026-10-23 | Align service copy with the confirmed catalogue: make sensor lighting and complete house/building work explicit. | Current cards omit those two items explicitly. | `VERIFIED` — cards now include both; C-001 resolved |
| R-003 | 2026-10-23 | Add the real `assets/logo.png` and genuine project photos. | Current badge and panels are honest placeholders, not finished proof. | Logo: **done 2026-10-23** (`assets/logo.png`, compressed). Photos: gallery removed — only if the owner ever re-approves photos. |
| R-004 | 2026-10-23 | Add canonical, `og:image`, `robots.txt`, `sitemap.xml` after the domain exists. | They require a final URL. | `VERIFIED` — in repo and live for the Vercel URL |
| R-005 | 2026-10-23 | Add `LocalBusiness`/`Electrician` JSON-LD only after verified NAP, hours, and area. | Avoid invalid or invented structured data. | `PROPOSED` |
| R-006 | 2026-10-23 | Add a short privacy page before enabling analytics, email forms, or a CRM. | The current inline notice covers the WhatsApp path only. | `PROPOSED` |
| R-007 | 2026-10-23 | Fix the optional email path so an invalid email submit does not show the WhatsApp setup notice. | Low impact while the email button is hidden, but misleading if enabled. | `PROPOSED` |
| R-008 | 2026-10-23 | Add `_headers` security headers on static hosting after testing. | Cheap hardening for a static site. | `VERIFIED` — `vercel.json` + `_headers` live with CSP/HSTS |
| R-009 | 2026-10-23 | Confirm whether the mobile bar should prioritise the electrician instead of the coordinator. | Current code prefers the coordinator. | `Moot` — D-023 set both to the same number |

## Open questions — owner input needed

1. ~~Electrician phone and WhatsApp numbers?~~ — **Resolved (2026-10-23, D-023):** owner-supplied mobile, WhatsApp on the same number.
2. ~~Who is the enquiry coordinator?~~ — **Resolved (2026-10-23, D-023):** none separate; the owner receives all enquiries.
3. ~~Coordinator phone and WhatsApp numbers?~~ — **Resolved (2026-10-23, D-023):** the owner's number.
4. Business email and Instagram URL, if any?
5. Exact service area/radius and any localities to name?
6. Operating hours, emergency availability, and response expectations?
7. ~~Pricing policy or call-out charge wording?~~ — **Resolved (2026-10-23, D-022):** no rates published; "decided after we discuss your work".
8. ~~Is the generated logo available as a file? Where is it?~~ — **Resolved (2026-10-23):** the owner dropped `Ravi-Electrical-Services-logo.png`; it is now at `assets/logo.png` (compressed).
9. Which real photos are available, and is permission cleared? (Gallery removed; only if photos ever return.)
10. Will the GitHub repo be public or private?
11. Custom domain preference?
12. ~~Should the site claim any certifications, licences, or years of experience?~~ — **Resolved (2026-10-23, D-018):** the claim is exactly "16 Years of Experience"; nothing beyond it.
13. ~~Should the mobile bar prioritise the electrician?~~ — **Moot (2026-10-23, D-023):** coordinator = electrician, same number either way.
14. Should English get its own URL for search visibility?
15. Is the published landmark (`Opposite Lagan Palace, Station Road, Transformer Wali Gali`) accurate and approved for public directions? Should the Google Maps link stay?
16. ~~Is the current upgrade approved to be pushed and deployed?~~ — **Resolved (2026-10-23):** owner approved (“kro”); deployed and live-verified.

## Conflicts and discrepancies — flagged, not silently resolved

| ID | Discrepancy | Current handling |
|---|---|---|
| C-001 | Confirmed catalogue includes LED/sensor lighting and complete house/building work; the page's four cards say "lighting" and "new-house fitting" without those explicit phrases. | **Resolved 2026-10-23:** cards now explicitly include LED/sensor lighting and complete house/building fitting. See [06](./06-CONTENT-HI-EN.md). |
| C-002 | `README-HI-EN.md` describes an optional FormSubmit email path; `script.js` only enables it for endpoints beginning `https://formsubmit.app/f/`, and the path is untested. | Do not advertise email enquiries. Verify the provider before enabling. |
| C-003 | `README-HI-EN.md` mentions WebP/JPG photos; the code references `.jpg` paths only. | Use `.jpg` for now, or update code and docs together. |
| C-004 | The brief says a circular logo has been generated; no logo file existed in `assets/`. | **Resolved 2026-10-23:** the owner-supplied file was placed, resized, and committed at `assets/logo.png`; [12](./12-ASSETS-AND-PHOTOS.md) records the original kept outside the repo. |
| C-005 | `README-HI-EN.md` says contact numbers are blank; `config.js` was also untracked in Git, so the blank state was not even committed. | **Resolved 2026-10-23:** `config.js` is tracked and served live with blank values. `README-HI-EN.md` still describes the old state; treat the brain docs as current. |
| C-006 | The optional email path reuses the WhatsApp setup notice on an invalid submit. | Documented in [05](./05-CONTACT-AND-LEADS.md); fix if the email path is enabled. |
| C-007 | Docs (D-009, [11](./11-DEPLOYMENT.md)) assumed Cloudflare Pages as the hosting target, but the owner confirmed on 2026-10-23 that the site is live on **Vercel** (`https://ravi-electrical-services.vercel.app/`). Cloudflare instructions remain as an option; Vercel is the actual host until an owner-reversible change. | Resolved in favour of reality: [11](./11-DEPLOYMENT.md) now records the Vercel URL as live. D-009 downgraded to an alternative. Ask the owner how the deployment is produced. |

| C-008 | `README-HI-EN.md` still describes the pre-upgrade structure (hero photo path, no `#area`) and the old deployment state. | **Resolved 2026-10-23:** `README-HI-EN.md` was revised for the multi-page, English-default site and the removed gallery; treat both READMEs as secondary to the brain docs. |
| C-009 | **Discovered 2026-12-03 after pushing `eec30e8`:** the new build is live at `https://vinod-electrical-services.vercel.app/` (new JS/CSS hashes, Vinod branding, no `priceRange`), but `https://ravi-electrical-services.vercel.app/` still serves an older build. All code canonicals, `SITE_URL`, `robots.txt`, sitemaps and `og:url` have been switched to the **vinod** host. | **CONFIRMED** — owner decision: switch all URL references to the `vinod` host permanently. Vinod-hosted build is live at `https://vinod-electrical-services.vercel.app/`; rebranded code serves the new build. **Correction 2026-12-05:** the *served* `public/sitemap.xml` was missed by that pass and still listed the `ravi` host (C-010); it now lists `vinod`. |
| C-010 | Three committed rebrand reports (`FINAL-REBRAND-STATUS.md`, `REBRAND-SUMMARY.md`, `FINAL-STATUS.txt`) and parts of `brain/` claimed the Ravi→Vinod rebrand was "100% complete", while the served `public/sitemap.xml`, eleven test assertions, `README-HI-EN.md`, `package-lock.json` and eleven brain files still referenced Ravi/ravi, and `RaviSchedulesPage` was still the exported component name. | **Resolved 2026-12-05 (D-032):** reports deleted, brand/host corrections applied, tests made green. Remaining cosmetic identifiers (`RaviSchedulesPage`, `/ravi-schedules` alias) and the dead legacy static files are logged as P1 cleanup in [14](./14-TASKS-AND-PROGRESS.md). |

- [00-START-HERE.md](./00-START-HERE.md)
- [01-BUSINESS-PROFILE.md](./01-BUSINESS-PROFILE.md)
- [14-TASKS-AND-PROGRESS.md](./14-TASKS-AND-PROGRESS.md)
