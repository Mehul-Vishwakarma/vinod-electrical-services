# 10 — Testing checklist

**Do not mark the site launch-ready because code exists.** Record actual results. Use a real phone for contact and WhatsApp tests.

## Last verification

| Date | What was checked | Result |
|---|---|---|
| 2026-10-23 | Repository inspection; JS syntax (`node --check`); all in-page anchor targets; bilingual attribute counts; local asset references; contact config values; deployment state | `VERIFIED` for static checks. |
| 2026-10-23 | Headless Chrome smoke test on a temporary copy with fake test numbers | `VERIFIED` at code level: contact buttons/links, coordinator routing, mobile-bar priority, language toggle, empty/invalid validation, WhatsApp URL and message encoding, setup/sent notices, `serviceArea` override. **No real phone, screen reader, or end-to-end WhatsApp send has been tested.** |

Known expected failures before configuration:

- `assets/logo.png` absent → logo probe falls back to the inline badge.
- `assets/projects/hero-project.jpg` and `project-01..03.jpg` absent → placeholder visuals and failed image requests.
- All contact values empty → contact cards and mobile bar hidden; form cannot open WhatsApp.

## 1. Static and structure checks

- [ ] `node --check script.js` passes.
- [ ] `node --check config.js` passes.
- [ ] Every nav/footer `href="#..."` points to an existing `id`.
- [ ] Every `data-hi` element has a matching `data-en` and vice versa.
- [ ] No broken local paths in `index.html`, `styles.css`, or `script.js`.
- [ ] No secrets, tokens, or customer data in the repo or `config.js`.
- [ ] `config.js` is tracked in Git before deployment.
- [ ] Only intended files are staged; no OS/editor junk.

## 2. Functional tests

### Language toggle

- [ ] Page loads in Hindi; `<html lang="hi">`.
- [ ] Toggle switches all visible copy to English; `<html lang="en">`.
- [ ] Toggle back restores Hindi.
- [ ] No untranslated visible strings (except proper nouns).
- [ ] Validation errors and notices follow the current language.
- [ ] `<em>` emphasis survives the switch (no raw HTML text).
- [ ] Reload returns to Hindi (current expected behaviour).

### Navigation

- [ ] All four desktop nav links scroll to the correct section.
- [ ] Header CTA scrolls to contact.
- [ ] Mobile hamburger opens/closes the menu; `aria-expanded` follows state.
- [ ] Menu closes on link click and on `Escape`.
- [ ] Skip link appears on first Tab and jumps to main content.
- [ ] Brand link returns to top.

### Contact actions

Configure test values first, then re-test with real values.

- [ ] With empty config: electrician and coordinator cards are hidden; mobile bar is hidden; no dead links are clickable.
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
- [ ] Invalid phone (letters, 9 digits, starting 0–5) is rejected with a clear message.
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

Test at minimum: 320px, 375px, 414px, 768px, 1024px, 1440px.

- [ ] No horizontal scrolling at any width.
- [ ] Header, brand, language toggle, and hamburger fit without overlap.
- [ ] Hero stacks cleanly on mobile; headline remains readable.
- [ ] Service cards go 4 → 2 → 1 column.
- [ ] Project cards go 3 → 1 column.
- [ ] Contact layout stacks correctly; form remains usable.
- [ ] Mobile contact bar does not cover the footer or form controls (`body.has-bar` padding).
- [ ] Tap targets are comfortably sized (roughly 44px).
- [ ] Long Hindi words do not overflow buttons or cards.
- [ ] Zoom to 200% does not break layout.

## 5. Accessibility checks

- [ ] Keyboard-only journey: skip link → nav → hero CTAs → services → form → footer.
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
- [ ] Canonical/OG URL added only after the final domain exists.
- [ ] `robots.txt` and `sitemap.xml` added after the domain exists.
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
- [ ] If headers/CSP are added, all contact actions still work.

## 9. Pre-launch acceptance criteria

Launch only when **all** are true:

- [ ] Real electrician and coordinator details are configured and tested on a real phone.
- [ ] One complete test enquiry arrives at the coordinator via WhatsApp.
- [ ] Logo and at least the hero photo are real, permission-cleared assets — or the honest placeholders are intentionally retained.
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
