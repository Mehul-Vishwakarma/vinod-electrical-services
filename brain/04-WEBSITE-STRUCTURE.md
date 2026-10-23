# 04 — Website structure

The site is a single page (`index.html`) with anchor navigation. There are no secondary pages, routes, or build-time templates. See [08-TECH-ARCHITECTURE.md](./08-TECH-ARCHITECTURE.md) for file ownership.

## Section order and anchors

| Order | Section | Anchor | Purpose |
|---|---|---|---|
| 1 | Header | — | Brand, desktop nav, language toggle, request-service CTA, mobile menu |
| 2 | Hero | `#home` | Positioning, primary CTA, secondary CTA, service strip |
| 3 | Services | `#services` | Four grouped service cards + availability disclaimer |
| 4 | Projects | `#projects` | Three honest placeholder panels for real work photos |
| 5 | Process | `#about` | Three-step "how it works" explanation |
| 6 | Service area | `#area` | Location context, owner-supplied directions landmark, Google Maps search link |
| 7 | FAQ | `#faq` | Six honest questions about area, photos, cost, scope, booking and callbacks |
| 8 | Contact | `#contact` | Contact methods, enquiry checklist, two contact-person cards, enquiry form |
| 9 | Mobile contact bar | — | Fixed bottom Call / WhatsApp bar on small screens |
| 10 | Footer | — | Brand, five-link footer nav, category line, copyright year |

`#about` is a **process** section, not an owner biography. Do not add personal history unless the owner supplies it. The nav label is "About" in English and "हमारे बारे में" in Hindi.

## Navigation

- Desktop nav: Services, Our Work, About, Service Area, FAQ, Contact.
- Mobile nav: same six links in a slide-down panel, toggled by the hamburger. The desktop nav is hidden at ≤900px.
- Language toggle: `#langToggle`, switches all `[data-hi][data-en]` content and updates `<html lang>`.
- Header CTA: "Request Service" jumps to `#contact`.
- Skip link: jumps to `#main` for keyboard users.
- Mobile menu closes on link click, `Escape`, an outside click, or a resize above 900px; `aria-expanded` is maintained.
- The fixed mobile contact bar is wired from `config.js` and hidden entirely when no valid number exists. It prefers the coordinator, then the electrician.

## Layout and motion

- Sections marked `data-reveal` fade/rise once as they enter the viewport. Only sections below the fold are initially hidden, so the hero remains visible without JavaScript.
- Reveals are skipped for `prefers-reduced-motion: reduce`, disabled before first paint if `IntersectionObserver` is missing, and force-completed after 5 seconds.
- Main responsive breakpoints are 900px (nav), 700px (single-column layouts), 420px, and 380px (compact header/CTA adjustments).

## Component responsibilities

| Area | Responsibility | Main elements |
|---|---|---|
| Brand | Header/footer identity and home link | `.brand`, `.brand-mark`, `.brand-copy` |
| Language | Toggle Hindi/English text | `[data-hi]`, `[data-en]`, `#langToggle` |
| Hero | Value proposition, first action and branded electrical graphic | `.hero`, `.hero-actions`, `.hero-visual`, `.visual-bolt` |
| Hero direct actions | Config-gated electrician Call/WhatsApp above the fold | `#heroDirect`, `#heroCall`, `#heroWhatsApp` |
| Service grid | Scope at a glance | `.service-grid`, `.service-card` |
| Project gallery | Proof only when real photos exist | `.project-grid`, `.project-placeholder` |
| Process | Set expectations | `.process-grid` |
| Service area | Local context and directions landmark | `#area`, `.area-layout`, `.area-card` |
| FAQ | Answer practical pre-enquiry questions honestly | `.faq-list`, `#faq details` |
| Contact methods | Area, email, Instagram | `.contact-methods`, `#methodEmail`, `#methodInstagram` |
| Contact checklist | Tell visitors which details help | `.contact-prep` |
| Contact persons | Electrician and coordinator actions | `#electricianRow`, `#coordinatorRow` |
| Enquiry form | Collect details and prepare WhatsApp | `#enquiryForm`, `#waFromForm`, `#emailSubmit` |
| WhatsApp fallback | Re-open a blocked prepared message | `#waFallback`, `#waFallbackLink` |
| Contact bar | Persistent mobile conversion | `#contactBar`, `#barCall`, `#barWhatsApp` |
| Footer | Closing identity, navigation and year | `.site-footer`, `.footer-main`, `.footer-nav`, `.footer-meta`, `#year` |

## Customer journey

1. Visitor lands on the hero and sees Shahdol + electrical services + a clear enquiry CTA. If the electrician's number is configured, direct Call/WhatsApp actions also appear there.
2. They scan the four service cards to confirm the job type.
3. They may look at the project section. Until real photos exist, they see explicit "REAL WORK PHOTO — Not available yet" placeholders — not fake proof.
4. The process section explains that work is confirmed only after details, availability, and an estimate.
5. The service-area section explains that work happens at the customer's location and shows the owner-supplied landmark for directions. It explicitly says the landmark is not a shop, office, or public address.
6. The FAQ answers common questions about area, photos, cost, scope, booking and callbacks.
7. At contact, they see a short checklist, then choose:
   - call/WhatsApp the electrician directly;
   - call/WhatsApp the enquiry coordinator;
   - or fill the form, which prepares a WhatsApp message to the coordinator.
8. The visitor must press Send inside WhatsApp. Nothing is saved or emailed by the site. A fallback link re-opens the prepared chat if the new tab is blocked.
9. On mobile, the bottom bar keeps Call/WhatsApp reachable at all times when configured.

## Form structure

Fields: name, phone, area/locality, service, optional details, preferred contact method. Required inputs now carry the native `required` attribute as well as custom validation. Service options cover all 12 confirmed services, grouped into practical choices. Inline errors appear under each field, focus moves to the first invalid field, and error text follows the current language. See [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md) for validation rules.

## Location block

`#area` presents the owner-supplied landmark **Opposite Lagan Palace, Station Road, Transformer Wali Gali, Shahdol, Madhya Pradesh** and links to a Google Maps search query. The landmark is `PENDING` owner confirmation and must not be treated as verified NAP, a shop address, or structured-data `address`. See [07-SEO-AND-LOCAL.md](./07-SEO-AND-LOCAL.md).

## Current visual placeholders

- Hero visual: a deliberately designed navy/yellow electrical panel (grid, overlay and bolt SVG), not a missing photo. It no longer points at the absent `hero-project.jpg`.
- Project cards: dashed panels labelled "वास्तविक काम की फोटो / REAL WORK PHOTO" with "Not available yet"; no filenames are shown to visitors.
- Logo: inline `V ⚡ K` monogram (horizontal, not stacked); replaced automatically if `assets/logo.png` exists.

## Related

- [03-BRAND-IDENTITY.md](./03-BRAND-IDENTITY.md)
- [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md)
- [06-CONTENT-HI-EN.md](./06-CONTENT-HI-EN.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
