# 02 — Goals and scope

See [01-BUSINESS-PROFILE.md](./01-BUSINESS-PROFILE.md) for the business and [04-WEBSITE-STRUCTURE.md](./04-WEBSITE-STRUCTURE.md) for the implemented page.

## Website goals

1. Give Vinod Electrical Services a credible, mobile-first presence for Shahdol customers.
2. Make direct contact effortless: call or WhatsApp the electrician in one tap.
3. Give visitors a second route through an enquiry coordinator via a prepared WhatsApp message.
4. Explain the service range in plain Hindi, with an English option.
5. Support local discovery for "electrician in Shahdol" style searches without fake claims.
6. Present real completed work only — placeholders are honest, not fabricated proof.

## Primary conversions

In rough priority order:

1. Tap-to-call the electrician.
2. Tap-to-WhatsApp the electrician.
3. Submit the form → prepared WhatsApp message to the enquiry coordinator → visitor presses Send.
4. Call or WhatsApp the enquiry coordinator directly.

No conversion may depend on a feature that does not exist (booking, payment, automatic email, saved enquiry).

## Requirements

- One static page, deployable on free static hosting, with Cloudflare Pages preferred.
- English by default; Hindi toggle on the same page.
- Navy `#0B1C2C`, electric yellow `#F4BD32`, and white as the core palette.
- Mobile-first layout, including a fixed mobile contact bar when numbers exist.
- Central contact configuration in `config.js`; no numbers scattered through HTML.
- Unconfigured actions hidden or explained honestly.
- Accessible basics: skip link, focus states, labelled form fields, keyboard-operable menu.
- No backend, database, login, payment, or e-commerce.
- No invented business details, reviews, prices, or certifications.
- Real photos only; placeholders clearly labelled until replaced.

## Constraints

- `config.js` is public. It may hold business contact details, never secrets.
- A website cannot send WhatsApp messages by itself; the visitor must press Send.
- The site is live on Vercel at `https://vinod-electrical-services.vercel.app/`; deployment details are in [11-DEPLOYMENT.md](./11-DEPLOYMENT.md).
- Owner-supplied content and assets are prerequisites for launch.
- Google Fonts are loaded from a third party; this is an external dependency and a privacy consideration ([09-SECURITY-AND-PRIVACY.md](./09-SECURITY-AND-PRIVACY.md)).

## In scope

- Six-page marketing site (home, services, about/process, service area, FAQ, contact) with hero, experience highlight, service list, process, area, FAQ, contact, and shared header/footer. No project/photo gallery (removed).
- Bilingual copy using `data-hi` / `data-en` attributes.
- First-visit language popup (English default, Skip supported) with the choice persisted in `localStorage` and honoured from `?lang=`.
- Contact-person cards for electrician and coordinator.
- Client-side validation for the enquiry form.
- WhatsApp deep link with a readable pre-filled message.
- Optional mailto and Instagram links when configured.
- Optional FormSubmit email path already sketched in code (not configured, not verified).
- Honest logo and photo fallbacks.
- Local SEO basics present in the page head.

## Out of scope (do not add unless the owner asks)

- Online payments, cart, checkout, or product catalogue.
- Real-time booking, calendar slots, or automatic appointment confirmation.
- User accounts, dashboards, or saved enquiry history.
- CMS, database, server API, or email-sending backend.
- Fake reviews, ratings, badges, certifications, or "24/7 emergency" claims.
- Customer tracking/analytics beyond what is explicitly approved.
- Multiple service-area landing pages, blog, or multilingual routes.
## Future possibilities — `PROPOSED`, not approved

- Replace placeholders with genuine project photos (the gallery was removed; needs an owner decision to return).
- ~~Add a logo file at `assets/logo.png`~~ — **done 2026-10-23** (already supported by the loader).
- Add a custom domain and Cloudflare Pages deployment.
- Add `LocalBusiness` structured data **only after** verified name, address, phone, hours, and area exist.
- Add `robots.txt` and `sitemap.xml` after the final URL is known.
- Add a short privacy note page if analytics or any data collection is introduced.
- Add a local portfolio with more real jobs, with owner permission.
- Add service-specific detail sections if the owner wants to rank for individual services.

## Success criteria

The site is launch-ready only when every required item in [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md) passes on a real phone, including one end-to-end WhatsApp enquiry, and deployment is verified in [11-DEPLOYMENT.md](./11-DEPLOYMENT.md). Writing code is not completion.

## Related

- [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md)
- [07-SEO-AND-LOCAL.md](./07-SEO-AND-LOCAL.md)
- [14-TASKS-AND-PROGRESS.md](./14-TASKS-AND-PROGRESS.md)
