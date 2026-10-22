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
| 6 | FAQ | `#faq` | Six honest questions about area, photos, cost, scope, booking and callbacks |
| 7 | Contact | `#contact` | Contact methods, enquiry checklist, two contact-person cards, enquiry form |
| 8 | Mobile contact bar | — | Fixed bottom Call / WhatsApp bar on small screens |
| 9 | Footer | — | Brand, category line, copyright year |

`#about` is a **process** section, not an owner biography. Do not add personal history unless the owner supplies it. The nav label is "About" in English and "हमारे बारे में" in Hindi.

## Navigation

- Desktop nav: Services, Our Work, About, FAQ, Contact.
- Mobile nav: same five links in a slide-down panel, toggled by the hamburger.
- Language toggle: `#langToggle`, switches all `[data-hi][data-en]` content and updates `<html lang>`.
- Header CTA: "Request Service" jumps to `#contact`.
- Skip link: jumps to `#main` for keyboard users.
- Mobile menu closes on link click, `Escape`, an outside click, or a resize above 700px; `aria-expanded` is maintained.
- The fixed mobile contact bar is wired from `config.js` and hidden entirely when no valid number exists.

## Component responsibilities

| Area | Responsibility | Main elements |
|---|---|---|
| Brand | Header/footer identity and home link | `.brand`, `.brand-mark`, `.brand-copy` |
| Language | Toggle Hindi/English text | `[data-hi]`, `[data-en]`, `#langToggle` |
| Hero | Value proposition, first action and branded electrical graphic | `.hero`, `.hero-actions`, `.hero-visual`, `.visual-bolt` |
| Service grid | Scope at a glance | `.service-grid`, `.service-card` |
| Project gallery | Proof only when real photos exist | `.project-grid`, `.project-placeholder` |
| Process | Set expectations | `.process-grid` |
| FAQ | Answer practical pre-enquiry questions honestly | `.faq-list`, `#faq details` |
| Contact methods | Area, email, Instagram | `.contact-methods`, `#methodEmail`, `#methodInstagram` |
| Contact checklist | Tell visitors which details help | `.contact-prep` |
| Contact persons | Electrician and coordinator actions | `#electricianRow`, `#coordinatorRow` |
| Enquiry form | Collect details and prepare WhatsApp | `#enquiryForm`, `#waFromForm`, `#emailSubmit` |
| WhatsApp fallback | Re-open a blocked prepared message | `#waFallback`, `#waFallbackLink` |
| Contact bar | Persistent mobile conversion | `#contactBar`, `#barCall`, `#barWhatsApp` |
| Footer | Closing identity and year | `.site-footer`, `#year` |

## Customer journey

1. Visitor lands on the hero and sees Shahdol + electrical services + a clear enquiry CTA.
2. They scan the four service cards to confirm the job type.
3. They may look at the project section. Until real photos exist, they see explicit "REAL WORK PHOTO — Not available yet" placeholders — not fake proof.
4. The process section explains that work is confirmed only after details, availability, and an estimate.
5. The FAQ answers common questions about area, photos, cost, scope, booking and callbacks.
6. At contact, they see a short checklist, then choose:
   - call/WhatsApp the electrician directly;
   - call/WhatsApp the enquiry coordinator;
   - or fill the form, which prepares a WhatsApp message to the coordinator.
7. The visitor must press Send inside WhatsApp. Nothing is saved or emailed by the site. A fallback link re-opens the prepared chat if the new tab is blocked.
8. On mobile, the bottom bar keeps Call/WhatsApp reachable at all times when configured.

## Form structure

Fields: name, phone, area/locality, service, optional details, preferred contact method. Required inputs now carry the native `required` attribute as well as custom validation. Service options cover all 12 confirmed services, grouped into practical choices. Inline errors appear under each field, focus moves to the first invalid field, and error text follows the current language. See [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md) for validation rules.

## Current visual placeholders

- Hero visual: a deliberately designed navy/yellow electrical panel (grid, overlay and bolt SVG), not a missing photo. It no longer points at the absent `hero-project.jpg`.
- Project cards: dashed panels labelled "वास्तविक काम की फोटो / REAL WORK PHOTO" with "Not available yet"; no filenames are shown to visitors.
- Logo: inline `V ⚡ K` monogram (horizontal, not stacked); replaced automatically if `assets/logo.png` exists.

## Related

- [03-BRAND-IDENTITY.md](./03-BRAND-IDENTITY.md)
- [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md)
- [06-CONTENT-HI-EN.md](./06-CONTENT-HI-EN.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
