# 07 — SEO and local discovery

Deployment URL (owner-confirmed, 2026-10-23): **https://vinod-electrical-services.vercel.app/** — live check returned `200` with the expected title. All absolute URLs in metadata use exactly this host; if the site ever moves to a custom domain, update canonical, `og:url`, `og:image`, `robots.txt`, and `sitemap.xml` together.

SEO changes below are `VERIFIED` in the repository on 2026-10-23; they go live on the site only after the next deployment.

| Item | Value / status |
|---|---|
| `<html lang>` | `hi` by default; changes to `en` via the toggle |
| Title | `Vinod Electrical Services | Shahdol, Madhya Pradesh` |
| Meta description | Bilingual: Hindi service summary + English service summary |
| Viewport | Present, responsive |
| Theme colour | `#0b1c2c` |
| Canonical | `https://vinod-electrical-services.vercel.app/` — `VERIFIED` in repo 2026-10-23 |
| `og:url` | Same URL — `VERIFIED` in repo 2026-10-23 |
| `og:image` | `https://vinod-electrical-services.vercel.app/assets/og-image.png` (1200×630 branded card, `assets/og-image.png`), with width/height/alt — `VERIFIED` in repo 2026-10-23 |
| Open Graph | `og:type`, `og:site_name`, `og:title`, `og:description`, `og:locale` (`hi_IN`), `og:locale:alternate` (`en_IN`) |
| Twitter card | `summary_large_image` with image + title + description |
| Structured data (JSON-LD) | `FAQPage` with the 6 visible Hindi FAQ Q&As, `VERIFIED` in repo 2026-10-23; answers are byte-identical to the visible `data-hi` copy |
| `robots.txt` | Allow public pages + sitemap reference; internal `brain/`, `AGENTS.md`, `README.md` disallowed — `VERIFIED` in repo 2026-10-23 |
| `sitemap.xml` | Single page, one `<loc>`, `lastmod` 2026-10-23 — `VERIFIED` in repo 2026-10-23 |
| `meta robots` | `index,follow` |
| Favicon | Inline SVG data URI; replaced by `assets/logo.png` if present |
| Analytics | None |

`LocalBusiness` / `Electrician` JSON-LD is deliberately **not** added yet: `config.js` has no phone numbers (owner declined today), so verified NAP does not exist.

The page uses semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`, and descriptive `h2`/`h3` structure. Service and project imagery is absent, so image SEO is not yet meaningful.

## Local focus

The page includes Shahdol in:

- the title and meta description;
- the brand sub-line ("SHAHDOL · MADHYA PRADESH");
- the hero eyebrow and area note;
- the contact service-area text (default or `config.serviceArea`);
- the Open Graph/Twitter descriptions.

This is appropriate for a single-location service business. Do not add a fake street address, pin code, map coordinates, or service radius. Once the owner supplies a verified address and area, add them consistently across the site, Google Business Profile, and structured data.

## Recommendations — what is left

Do these only when the prerequisite exists:

1. **~~After a domain is live~~ — done.** Canonical, `og:url`, and an absolute `og:image` are in place for the Vercel URL. If a custom domain is added later, switch all five URL references in one pass.
2. **After verified NAP** (name, address, phone) and hours: add `LocalBusiness` / `Electrician` JSON-LD with `name`, `url`, `telephone`, `address`, `areaServed`, `image`, and `sameAs` (Instagram, etc.). Do not add `aggregateRating`, `review`, `priceRange`, or opening hours without real data. **Owner said on 2026-10-23 that numbers are not available yet — `PENDING`.**
3. **~~robots.txt / sitemap~~ — done** for the Vercel URL (`robots.txt` with sitemap reference, single-page `sitemap.xml`).
4. **Google Business Profile:** create/claim it with the same business name, category, and area. This usually matters more than on-page tweaks for local discovery. Owner action; the profile can be created without publishing a street address (area-based service businesses may hide the address while verifying).
5. **Performance:** fonts now load through preconnect hints plus a stylesheet `<link>` in `<head>` instead of a CSS `@import`. Self-hosting remains an option if Core Web Vitals become a problem; test before changing.
6. **Images:** when real photos arrive, use descriptive filenames and specific alt text (see [12-ASSETS-AND-PHOTOS.md](./12-ASSETS-AND-PHOTOS.md)).
7. **Content depth:** a six-question FAQ now answers area, photo-sharing, cost, scope, booking, and callback questions without inventing promises. Do not generate filler beyond this.
8. **English discoverability:** the English copy lives in `data-en` attributes and is only rendered after a toggle. If English search visibility matters, a separate `/en/` page with its own URL is the reliable approach. Do not add `hreflang` for a JavaScript toggle on one URL; it is not a separate alternate URL.

## FAQ schema rule

The `FAQPage` JSON-LD must stay byte-identical to the visible FAQ copy (`data-hi` questions/answers). If any FAQ text changes in `index.html`, update the JSON-LD in the same edit and re-verify with the comparison script (compare each schema Q/A against the corresponding `data-hi` attribute). Never add a question to the schema that is not visible on the page.

## Indexing rules

- Do not add `noindex` to the live site.
- Do not publish placeholder-only project panels as completed work in image search or social previews.
- Do not submit the site to search engines before contact details and real content are tested. An indexed site with hidden contact actions wastes the first impression.
- Keep one canonical URL (with or without `www`, not both). Decide this with the domain.

## Metadata editing rules

- Keep the title under roughly 60 characters where possible; the current title is explicit and local.
- Keep the meta description readable and bilingual, not a keyword list.
- Update title/description if the service area or brand name changes, and keep Open Graph/Twitter in sync.
- `theme-color` should stay navy `#0b1c2c` unless the brand palette changes.
- The `lang` attribute must match the visible language; `script.js` already updates it.

## Do not

- Invent a domain, address, map link, review count, rating, or certification.
- Add hidden keyword blocks or doorway pages for neighbouring towns.
- Add `hreflang` for the current single-URL toggle.
- Claim "best electrician in Shahdol" or similar without evidence and approval.

## Related

- [02-GOALS-AND-SCOPE.md](./02-GOALS-AND-SCOPE.md)
- [06-CONTENT-HI-EN.md](./06-CONTENT-HI-EN.md)
- [11-DEPLOYMENT.md](./11-DEPLOYMENT.md)
- [12-ASSETS-AND-PHOTOS.md](./12-ASSETS-AND-PHOTOS.md)
