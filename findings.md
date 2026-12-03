# Findings & Decisions

## Requirements
- Improve the existing Ravi Electrical Services site in four approved areas: design/mobile look, speed, SEO and enquiries/leads.
- Preserve confirmed business facts: Ravi Kumar Vishwakarma, Shahdol (MP), 16 Years of Experience, WhatsApp-first enquiries.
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

## Technical Decisions
| Decision | Rationale |
|----------|-----------|
| Add a shared header nav using `NavLink` | Restores primary navigation and gives the current route an accessible active state |
| Add a mobile menu with Book / Call / WhatsApp | Keeps lead actions reachable when the desktop Book button is hidden below 900px |
| Keep the four hero actions but tighten their mobile size | Conversion value is preserved while the services section moves up |
| Remove `priceRange` instead of guessing a value | Project rule: no invented prices |
| Resize `logo.png` in place to 128×128 | All references (header, footer, favicon, apple-touch-icon) benefit without markup churn |
| Update both sitemap copies to clean routes | Removes stale/conflicting SEO data |

## Issues Encountered
| Issue | Resolution |
|-------|------------|
| Large pre-existing uncommitted change set | Reviewed only the files touched in this pass; did not reset or overwrite unrelated work |
| No local browser/Playwright binary | Verified with TypeScript, Vitest + Testing Library, production build and code-level responsive checks; physical-device check remains pending |
