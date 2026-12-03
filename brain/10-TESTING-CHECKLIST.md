# 10 â€” Testing checklist

**Do not mark the site launch-ready because code exists.** Record actual results. Use a real phone for contact and WhatsApp tests.

## Last verification

| Date | What was checked | Result |
|---|---|---|
| 2026-10-23 | Repository inspection; JS syntax (`node --check`); all in-page anchor targets; bilingual attribute counts; local asset references; contact config values; deployment state | `VERIFIED` for static checks. |
| 2026-10-23 | Headless Chrome smoke test on a temporary copy with fake test numbers | `VERIFIED` at code level: contact buttons/links, coordinator routing, mobile-bar priority, language toggle, empty/invalid validation, WhatsApp URL and message encoding, setup/sent notices, `serviceArea` override. **No real phone, screen reader, or end-to-end WhatsApp send has been tested.** |
| 2026-10-23 | Final static check after upgrade | `VERIFIED`: JS syntax passes; 27 in-page links / 50 unique IDs; 141 matching bilingual pairs; no missing local references; CSS braces 384/384; `og-image.png` and all local assets resolve. |
| 2026-10-23 | Responsive headless pass at 320/360/390/430/768/1440 | `VERIFIED`: no horizontal overflow; header fits; six-link menu opens at â‰¤900px; mobile links ~53px high; contact layout stacks at â‰¤700px. Screenshots captured at 320, 390, 768, and 1440. |
| 2026-10-23 | Empty-config and fake-config behavior | `VERIFIED` at code level: contact UI hidden with empty config; hero direct, coordinator bar priority, call/WhatsApp URLs, form target, fallback, language ARIA, and setup/validation notices work with fake numbers. |
| 2026-10-23 | Motion and no-JS safety | `VERIFIED`: reduced motion leaves zero pending reveals; reveal fallback completes; no reveal classes are applied without JS, so content stays visible. |
| 2026-10-23 | Live deployment check (post-push) | `VERIFIED`: the six-page release `edeb34e` is deployed â€” all pages HTTP `200` with correct titles/H1s; `config.js` serves the owner number; logo/og-image return `200`; sitemap lists six URLs; HSTS and CSP headers active. **Real-phone pass still `PENDING`.** |
| 2026-11-15 | Automated Vitest + Testing Library suite (`npm test`): 87 tests in 12 files - phone/sanitisation, schedule storage, config merge, language/theme contexts, per-route meta, section reveals, enquiry form validation/handoff/copy, plus 5 regression tests (setup notice, focus, aria, `?lang=` persistence, invalid `tel:`). `npm run lint` and `npm run build` pass. | `VERIFIED` at code level. Real-phone WhatsApp/enquiry pass still `PENDING`. |
| 2026-10-23 | Multi-page split verification | `VERIFIED` statically: all six pages pass â€” one `h1` each; `data-hi`/`data-en` counts equal per page (home 62, services 39, about 32, area 34, faq 38, contact 67); no dead in-page anchors; every internal `*.html` link target exists; no page references the removed `#projects`. `node --check` passes for `script.js` and `config.js`. **Browser/device testing of the six pages is still `PENDING`.** |

Known expected failures before configuration:

- With `assets/logo.png` present (owner logo, added 2026-10-23), the header/footer badge and favicon swap to the file on every page â€” confirm visually on a device. If the path ever breaks, the inline badge returns.
- With the committed config (owner-supplied number, D-023): contact cards, hero direct actions, and the mobile bar are active, and the form opens WhatsApp at the owner's number â€” verify these on a real phone before launch. Call buttons now render `tel:+919752399005`.

## 1. Static and structure checks

- [ ] `node --check script.js` passes.
- [ ] `node --check config.js` passes.
- [ ] Every nav/footer in-page `href="#..."` points to an existing `id` (including `#top`, `#main`).
- [ ] Every internal `*.html` link target exists (all six pages).
- [ ] Every page has exactly one `<h1>` and its own title, meta description, and canonical.
- [ ] `FAQPage` JSON-LD exists on `faq.html` only and matches the visible FAQ copy.
- [ ] Every `data-hi` element has a matching `data-en` and vice versa, on all six pages.
- [ ] No broken local paths in any HTML page, `styles.css`, or `script.js`.
- [ ] No page references the removed `#projects` section.
- [ ] No secrets, tokens, or customer data in the repo or `config.js`.
- [ ] `config.js` is tracked in Git before deployment.
- [ ] Only intended files are staged; no OS/editor junk.

## 2. Functional tests

### Language popup and toggle

- [ ] Home loads in English; `<html lang="en">`; the static HTML text is English before JS runs.
- [ ] First visit to `index.html` shows the language popup: English / à¤¹à¤¿à¤‚à¤¦à¥€ / "Skip (English)".
- [ ] Choosing à¤¹à¤¿à¤‚à¤¦à¥€ applies Hindi immediately and persists to other pages.
- [ ] Choosing English or Skip keeps English and remembers the choice (popup does not return).
- [ ] `Escape` and clicking the backdrop both skip to English.
- [ ] With a stored choice or `?lang=hi`, the popup does not appear and the language is applied on every page.
- [ ] Toggle switches all visible copy to Hindi; `<html lang="hi">`; toggling back restores English and persists.
- [ ] No untranslated visible strings (except proper nouns).
- [ ] Validation errors and notices follow the current language.
- [ ] `<em>` emphasis survives the switch (no raw HTML text).

### Navigation (multi-page)

- [ ] Desktop nav links (Services, About, Service Area, FAQ, Contact) open the correct pages, and the current page shows `aria-current="page"`.
- [ ] Brand link returns to `index.html`; footer "Back to top" scrolls up; header CTA opens `contact.html`.
- [ ] View Transitions render a smooth cross-fade in supporting browsers; pages still navigate normally in others.
- [ ] Mobile hamburger opens/closes the menu; `aria-expanded` follows state.
- [ ] Menu closes on link click and on `Escape`.
- [ ] Skip link appears on first Tab and jumps to main content.

### Contact actions

Configure test values first, then re-test with real values.

- [ ] With empty config: hero direct actions, electrician and coordinator cards are hidden; mobile bar is hidden; no dead links are clickable.
- [ ] Hero direct "Call" opens the correct electrician number on a phone.
- [ ] Hero direct "WhatsApp" opens the correct electrician chat.
- [ ] Electrician "Call" opens the correct number on a phone.
- [ ] Electrician "WhatsApp" opens the correct chat.
- [ ] Coordinator "Call" opens the correct number.
- [ ] Coordinator "WhatsApp" opens the correct chat.
- [ ] 10-digit input is accepted for WhatsApp and prefixed with `91`.
- [ ] Invalid/empty numbers leave the relevant button hidden.
- [ ] Mobile bar appears only when a valid number exists and uses the intended priority.
- [ ] Optional email link uses `mailto:` correctly when configured.
- [ ] Optional Instagram link opens only when a valid HTTPS URL is set.

### Enquiry form

- [ ] Submitting empty required fields shows inline errors and focuses the first invalid field.
- [ ] Invalid phone (letters, 9 digits, starting 0â€“5) is rejected with a clear message.
- [ ] Valid 10-digit and `91` + 10-digit numbers pass.
- [ ] Errors clear as the visitor edits the field.
- [ ] Optional details can be left blank.
- [ ] With coordinator WhatsApp empty, the form shows the honest setup notice and opens nothing.
- [ ] With coordinator WhatsApp set, clicking the button opens WhatsApp with the correct recipient.
- [ ] The pre-filled message includes name, phone, locality, service, optional details, and preferred contact.
- [ ] Hindi labels/values appear in the Hindi view; English in the English view.
- [ ] Special characters in the details field survive URL encoding.
- [ ] The visitor can press Send in WhatsApp and the coordinator receives it.
- [ ] The notice clearly says the site does not send/store the enquiry.
- [ ] Pop-up blocker behaviour is tested; the UI does not falsely claim delivery.
- [ ] If the optional email path is enabled, submission reaches the inbox, spam folder checked, and the privacy notice is updated.

## 3. Content and honesty checks

- [ ] All 12 confirmed services are actually offered and represented (see the noted sensor-lighting/building-work gap in [06](./06-CONTENT-HI-EN.md)).
- [ ] No invented phone, address, price, hours, review, rating, certification, or guarantee appears.
- [ ] No "24/7", "emergency", "licensed", "certified", or "guaranteed" claim without owner evidence.
- [ ] Placeholder photo panels still say they are placeholders.
- [ ] No stock image is presented as completed work.
- [ ] Real photos have owner permission and accurate captions.
- [ ] The process text does not imply automatic booking or confirmation.
- [ ] The form privacy notice matches the actual data flow.

## 4. Responsive checks

Test at minimum: 320px, 375px, 414px, 768px, 900px (nav breakpoint), 1024px, 1440px.

- [ ] No horizontal scrolling at any width.
- [ ] Header, brand, language toggle, and hamburger fit without overlap.
- [ ] Hero stacks cleanly on mobile; headline remains readable.
- [ ] Service cards go 4 â†’ 2 â†’ 1 column.
- [ ] Project cards go 3 â†’ 1 column.
- [ ] Contact layout stacks correctly; form remains usable.
- [ ] Mobile contact bar does not cover the footer or form controls (`body.has-bar` padding).
- [ ] Tap targets are comfortably sized (roughly 44px).
- [ ] Long Hindi words do not overflow buttons or cards.
- [ ] Zoom to 200% does not break layout.

## 5. Accessibility checks

- [ ] Keyboard-only journey: skip link â†’ nav â†’ hero CTAs â†’ services â†’ form â†’ footer.
- [ ] Visible focus ring on all interactive elements.
- [ ] Form labels are programmatically associated; required fields are announced.
- [ ] Errors are announced via `aria-live` and linked with `aria-describedby`.
- [ ] `aria-invalid` is set on invalid fields and removed on correction.
- [ ] Mobile menu exposes correct expanded state.
- [ ] Contact buttons have meaningful accessible names.
- [ ] Colour contrast passes for body text, yellow buttons, muted text, and form errors.
- [ ] Screen-reader smoke test on at least one desktop and one mobile browser.
- [ ] `prefers-reduced-motion` disables transitions/smooth scroll.
- [ ] Page remains usable at 200% zoom and with large text.

## 6. Cross-browser and device checks

- [ ] Android Chrome (primary audience).
- [ ] iOS Safari.
- [ ] Desktop Chrome.
- [ ] Desktop Firefox.
- [ ] Desktop Safari if available.
- [ ] WhatsApp links open the native app or web fallback as expected.

## 7. SEO and performance checks

- [ ] Title, meta description, and Open Graph tags render correctly.
- [ ] No `noindex` on the live site.
- [ ] Canonical/OG URL matches the live host; if a custom domain is added, update all URL references together.
- [ ] The `#area` landmark is not presented as a verified shop address or in structured data.
- [ ] Structured data (if added) validates and contains only verified facts.
- [ ] Lighthouse mobile run recorded; investigate poor scores before launch.
- [ ] Images compressed and correctly sized; no missing-asset 404s.
- [ ] Fonts load; fallback remains readable if blocked.

## 8. Privacy and security checks

- [ ] No analytics, cookies, or unexpected third-party requests beyond fonts/WhatsApp.
- [ ] No form data appears in the URL of the website itself (it appears inside the WhatsApp message, which is expected).
- [ ] No console errors or secret values.
- [ ] Repository has no secrets; `.gitignore` added if needed.
- [ ] HTTPS active on the deployed URL.
- [ ] `vercel.json` and `_headers` stay in sync and all contact actions still work under the CSP.

## 9. Pre-launch acceptance criteria

Launch only when **all** are true:

- [ ] Real electrician and coordinator details are configured and tested on a real phone.
- [ ] One complete test enquiry arrives at the coordinator via WhatsApp.
- [ ] Logo and at least the hero photo are real, permission-cleared assets â€” or the honest placeholders are intentionally retained.
- [ ] Every advertised service is accurate.
- [ ] No fake claims or invented details.
- [ ] Mobile, desktop, keyboard, and screen-reader checks pass.
- [ ] Deployment is live on HTTPS and [11-DEPLOYMENT.md](./11-DEPLOYMENT.md) is updated with the verified URL.
- [ ] [14-TASKS-AND-PROGRESS.md](./14-TASKS-AND-PROGRESS.md) records the test date and result.

## Related

- [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md)
- [08-TECH-ARCHITECTURE.md](./08-TECH-ARCHITECTURE.md)
- [09-SECURITY-AND-PRIVACY.md](./09-SECURITY-AND-PRIVACY.md)
- [11-DEPLOYMENT.md](./11-DEPLOYMENT.md)
