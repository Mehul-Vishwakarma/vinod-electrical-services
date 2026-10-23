# 12 — Assets and photos

## Current inventory

`VERIFIED` on 2026-10-23:

| Asset | Expected path | Status |
|---|---|---|
| Logo | `assets/logo.png` | **Missing** — circular logo reportedly generated outside the repo, not present here |
| Favicon | Inline SVG data URI in every page's `<head>` | Present as a temporary navy/yellow bolt |
| Hero visual | CSS/SVG electrical graphic (home page) | Present; no photo slot |
| Project photos | — | **REMOVED.** The projects/gallery section was deleted; no photo slots exist. Re-adding one requires an explicit owner decision |
| Asset instructions | `assets/projects/README.txt` | Present (legacy folder, unreferenced by the site) |
| Social share image | `assets/og-image.png` via `og:image` on every page | **Implemented** — 1200×630, served live |

There are no real photographs in the repository. Never describe a placeholder or stock image as completed work.

## Logo

- Drop the real circular logo at `assets/logo.png`.
- `script.js` probes that path on load. If it loads, it replaces the `V ⚡ K` badge in the header/footer and sets the favicon to the same file.
- CSS renders the badge as a circle and crops the image with `object-fit: cover`.
- Recommended file: square PNG, at least 512×512, transparent or with a safe circular composition, optimised under ~100 KB.
- Do not rename the path unless you also update `script.js`.
- If a true multi-size favicon is needed later, add the files and explicit `<link>` tags; the current loader only swaps to `logo.png`.

## Photo slots (removed)

The former three project-photo slots (`project-01..03.jpg`) and their placeholder panels were removed with the gallery. There is currently **no** photo slot to fill. If the owner later wants real work photos on the site, that is a design decision first ([04-WEBSITE-STRUCTURE.md](./04-WEBSITE-STRUCTURE.md)) — then the naming, quality, and alt-text rules below apply.

The hero uses a deliberate navy/yellow graphic (grid, overlay, bolt SVG) rather than a photo, so there is no hero photo slot either. If the owner later supplies a real hero photo, that is a design change, not an asset drop.

## Naming conventions

- Lowercase, hyphenated, descriptive: `switchboard-shahdol-01.jpg`.
- Do not use spaces, uppercase extensions, or customer names in filenames.
- Keep originals outside the repo; commit only compressed web versions.

## Required qualities

- **Genuine work only.** Photos of real jobs by Vinod Electrical Services, taken or used with permission.
- **No identifiable customer details** without consent: house numbers, nameplates, faces, documents, or personal belongings.
- **Strip EXIF/GPS metadata** before publishing (especially from phone photos).
- **Compress** to a sensible size; aim for well under ~300 KB per card image and under ~500 KB for the hero.
- **Correct orientation** and colour; do not over-edit to hide poor work.
- Avoid photos that reveal unsafe practices or unfinished work unless the owner explicitly wants them shown.

## Alt text guidance

- Describe the actual work and location only if true: "Ceiling fan installed in a Shahdol home", "Distribution board wiring for a shop".
- Keep it short (roughly 5–15 words) and specific.
- Do not keyword-stuff "best electrician Shahdol" or repeat the brand in every alt.
- Decorative images should use `alt=""`; the logo already does.
- Alt text is not translated by the language toggle. Prefer the page's primary language (Hindi) or simple English; be consistent. If bilingual alt is essential, it requires a code change.

## Do not

- Add stock photos, AI-generated "work" images, or images from other electricians.
- Label placeholders as testimonials or completed jobs.
- Add before/after claims without both photos and owner approval.
- Commit large uncompressed originals.

## Missing-asset behaviour

- The site does not break when `assets/logo.png` is missing; it shows the inline badge and designed hero graphic.
- Browser DevTools will show a 404 for `assets/logo.png`. That is expected until the logo is added.
- Do not "fix" the 404 by deleting the probing code; it is the hook for the real logo.

## Related

- [03-BRAND-IDENTITY.md](./03-BRAND-IDENTITY.md)
- [04-WEBSITE-STRUCTURE.md](./04-WEBSITE-STRUCTURE.md)
- [07-SEO-AND-LOCAL.md](./07-SEO-AND-LOCAL.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
