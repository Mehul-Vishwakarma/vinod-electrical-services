# Findings & Decisions

## Requirements
- Improve the existing Vinod Electrical Services site in four approved areas: design/mobile look, speed, SEO and enquiries/leads.
- Preserve confirmed business facts: Vinod Kumar Vishwakarma, Shahdol (MP), 16 Years of Experience, WhatsApp-first enquiries.
- Do not invent reviews, prices, hours, certifications, completed-job counts or testimonials.
- Update Git locally; ask before pushing.

## Research Findings
- The header had **no navigation links at all** before this pass: only brand, language, Instagram, theme and Book Work. Desktop visitors could reach Services/About/Area/FAQ only through the footer.
- `src/index.css` already contained responsive rules for `.desktop-nav`, `.mobile-nav` and `.nav-toggle`, but the base styles and markup had been removed. The styles were unused.
- The mobile hero stacks four 78px action buttons, which pushes the "Our Services" section well below the first scroll on a phone.
- `index.html` declared `priceRange: "$$"` in the `Electrician` JSON-LD. That is an invented price claim and conflicts with the project rules.
- `public/assets/logo.png` was 320×320 / 126.3 KB while displayed at 36–48px. It is also the favicon.
- Root `sitemap.xml` was stale (2026-10-23, `.html` URLs) while `public/sitemap.xml` used clean routes.
- The enquiry form already has service chips, date shortcuts, validation, call fallback and copy-message fallback, so no form rewrite was needed.
- Headless render at 390px showed the header brand and language controls clipped, the hero H1 forced onto one line, and the hero CTA cut off. Root cause was the header's min-content width plus a pill-in-pill language control, not a global page width bug.
- The WhatsApp green `#25D366` gave weak contrast under white button text; `#25D366` is also the icon-brand green, not a UI surface.
- Navy surfaces used `var(--white)`, which the dark theme redefines, so dark-mode headings could disappear. Explicit `#fff` fixes it.
- Decorative uppercase kickers/eyebrows above every heading were the clearest generated-UI tell on the site.

## Technical Decisions
| Decision | Rationale |
|----------|-----------|
| Add a shared header nav using `NavLink` | Restores primary navigation and gives the current route an accessible active state |
| Add a mobile menu with Book / Call / WhatsApp | Keeps lead actions reachable when the desktop Book button is hidden below 900px |
| Replace the four-button hero grid with primary + Call/WhatsApp pair + text Instagram link | One obvious action beats four equal-weight buttons on a phone; supersedes the earlier "keep four actions, tighten size" idea |
| Replace the four-button hero grid with primary + Call/WhatsApp pair + text Instagram link | One obvious action beats four equal-weight buttons on a phone |
| Remove decorative kickers/eyebrows | They repeated the heading and read as generated-UI filler |
| Use darker WhatsApp greens for button surfaces | White text needs ≥4.5:1 contrast; brand-icon green is not a button surface |
| Use explicit `#fff` on navy surfaces | `--white` is redefined in the dark theme and can hide headings |
| Replace side-stripe borders with full borders or tinted backgrounds | Side tabs are the most recognizable AI-UI tell; the accent still reads without them |
| Remove `priceRange` instead of guessing a value | Project rule: no invented prices |
| Resize `logo.png` in place to 128×128 | All references (header, footer, favicon, apple-touch-icon) benefit without markup churn |
| Update both sitemap copies to clean routes | Removes stale/conflicting SEO data |

## Issues Encountered
| Issue | Resolution |
|-------|------------|
| Large pre-existing uncommitted change set | Reviewed only the files touched in this pass; did not reset or overwrite unrelated work |
| No local browser/Playwright binary | Verified with TypeScript, Vitest + Testing Library, production build and code-level responsive checks; physical-device check remains pending |
