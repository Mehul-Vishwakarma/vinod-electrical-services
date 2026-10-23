# 07 — SEO and local discovery

Deployment URL (owner-confirmed, 2026-10-23): **https://vinod-electrical-services.vercel.app/** — live check returned `200`. All absolute URLs in metadata use exactly this host; if the site ever moves to a custom domain, update canonical, `og:url`, `og:image`, Twitter image, `robots.txt`, and `sitemap.xml` together.

The live deployment is the previous release (`c811bd9`): it serves the old single page, old title, and non-deferred scripts. The newer multi-page metadata below is `VERIFIED` in the working tree but **not deployed**; deploy only with owner approval.

| Item | Value / status |
|---|---|
| `<html lang>` | `en` by default; changes to `hi` via the toggle or stored choice |
| Page titles | Per page: home `Electrician in Shahdol | 16 Years Experience | Vinod Electrical Services`; `services.html`, `about.html`, `area.html`, `faq.html`, `contact.html` carry their own titles |
| Meta descriptions | Per page, English, each naming Shahdol/MP; OG/Twitter use the same page description |
| Viewport | Present, responsive |
| Theme colour | `#0b1c2c` on every page |
| Canonical | One per page: `https://vinod-electrical-services.vercel.app/` for home; `/services.html` etc. for subpages |
| `og:url` | Same as canonical per page |
| `og:image` | `https://vinod-electrical-services.vercel.app/assets/og-image.png` (1200×630 branded card) with width/height/alt, on every page |
| Open Graph | `og:type`, `og:site_name`, `og:title`, `og:description`, `og:locale` (`en_IN`), `og:locale:alternate` (`hi_IN`) |
| Twitter card | `summary_large_image` with image + title + description on every page |
| Structured data (JSON-LD) | `FAQPage` with the 6 visible Hindi FAQ Q&As lives on `faq.html` (moved off the old single page); answers are byte-identical to the visible `data-hi` copy |
| `robots.txt` | Allow public pages + sitemap reference; internal `brain/`, `AGENTS.md`, `README.md` disallowed — `VERIFIED` in repo 2026-10-23 |
| `sitemap.xml` | Six URLs (all pages), `lastmod` 2026-10-23 |
| `meta robots` | `index,follow` on every page |
| Favicon | Inline SVG data URI; replaced by `assets/logo.png` if present |
| Analytics | None |

`LocalBusiness` / `Electrician` JSON-LD is deliberately **not** added yet: `config.js` has no phone numbers (owner declined today), so verified NAP does not exist.

The pages use semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), exactly one `h1` per page (subpages get a dark `.page-hero` intro heading), and descriptive `h2`/`h3` structure. Project imagery was removed, so image SEO is not yet meaningful.

## Local focus

The pages include Shahdol in:

- the page titles and meta descriptions;
- the brand sub-line ("SHAHDOL · MADHYA PRADESH");
- the home hero eyebrow and area note, and the `area.html` intro;
- the service-area section heading, directions card, and Google Maps search link (`area.html`);
- the contact service-area text (default or `config.serviceArea`, `contact.html`);
- the Open Graph/Twitter descriptions.

The `#area` landmark is **owner-supplied but unverified**: `Opposite Lagan Palace, Station Road, Transformer Wali Gali, Shahdol, Madhya Pradesh`. It is presented only for directions and explicitly labelled as not a shop, office, or public address. The map link is a Google Maps search query, not a verified pin.

Do not add a fake street address, pin code, map coordinates, or service radius. Do not put the landmark into `PostalAddress`/`LocalBusiness` structured data until the owner confirms it as a business address. Once verified NAP and area exist, add them consistently across the site, Google Business Profile, and structured data.

## Recommendations — what is left

Do these only when the prerequisite exists:

1. **~~After a domain is live~~ — done.** Canonical, `og:url`, and an absolute `og:image` are in place for the Vercel URL. If a custom domain is added later, switch all URL references in one pass.
2. **After verified NAP** (name, address, phone) and hours: add `LocalBusiness` / `Electrician` JSON-LD with `name`, `url`, `telephone`, `address`, `areaServed`, `image`, and `sameAs` (Instagram, etc.). Do not add `aggregateRating`, `review`, `priceRange`, or opening hours without real data. **Owner said on 2026-10-23 that numbers are not available yet — `PENDING`.**
3. **~~robots.txt / sitemap~~ — done** for the Vercel URL (`robots.txt` with sitemap reference; `sitemap.xml` now lists all six pages).
4. **Google Business Profile:** create/claim it with the same business name, category, and area. This usually matters more than on-page tweaks for local discovery. Owner action; the profile can be created without publishing a street address (area-based service businesses may hide the address while verifying).
5. **Performance:** fonts now load through preconnect hints plus a stylesheet `<link>` in `<head>` instead of a CSS `@import`. Self-hosting remains an option if Core Web Vitals become a problem; test before changing.
6. **Images:** when real photos arrive, use descriptive filenames and specific alt text (see [12-ASSETS-AND-PHOTOS.md](./12-ASSETS-AND-PHOTOS.md)).
7. **Content depth:** a six-question FAQ now answers area, photo-sharing, cost, scope, booking, and callback questions without inventing promises. Do not generate filler beyond this.
8. **Hindi discoverability:** English is the default and is present in the static HTML text, so crawlers see English. Hindi copy lives in `data-hi` attributes and is only rendered after a toggle. If Hindi search visibility matters, a separate `/hi/` page with its own URL is the reliable approach. Do not add `hreflang` for a JavaScript toggle on one URL; it is not a separate alternate URL.

## FAQ schema rule

The `FAQPage` JSON-LD lives on `faq.html` and must stay byte-identical to the visible FAQ copy on that page (`data-hi` questions/answers). If any FAQ text changes in `faq.html`, update the JSON-LD in the same edit and re-verify with the comparison script (compare each schema Q/A against the corresponding `data-hi` attribute). Never add a question to the schema that is not visible on the page. Do not duplicate the FAQ schema on other pages.

## Indexing rules

- Do not add `noindex` to the live site.
- Do not publish placeholder-only panels as completed work in image search or social previews. There are no project photo panels on the site.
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
