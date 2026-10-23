# 12 — Assets and photos

## Current inventory

`VERIFIED` on 2026-10-23:

| Asset | Expected path | Status |
|---|---|---|
| Logo | `assets/logo.png` | **Missing** — circular logo reportedly generated outside the repo, not present here |
| Favicon | Inline SVG data URI in `index.html` | Present as a temporary navy/yellow bolt |
| Hero visual | CSS/SVG electrical graphic | Present; `hero-project.jpg` is no longer referenced |
| Project photo 1 | `assets/projects/project-01.jpg` | **Missing** — placeholder panel |
| Project photo 2 | `assets/projects/project-02.jpg` | **Missing** — placeholder panel |
| Project photo 3 | `assets/projects/project-03.jpg` | **Missing** — placeholder panel |
| Asset instructions | `assets/projects/README.txt` | Present |
| Social share image | `assets/og-image.png` via `og:image` | **Implemented** — 1200×630, served live |

There are no real photographs in the repository. Never describe a placeholder or stock image as completed work.

## Logo

- Drop the real circular logo at `assets/logo.png`.
- `script.js` probes that path on load. If it loads, it replaces the `V ⚡ K` badge in the header/footer and sets the favicon to the same file.
- CSS renders the badge as a circle and crops the image with `object-fit: cover`.
- Recommended file: square PNG, at least 512×512, transparent or with a safe circular composition, optimised under ~100 KB.
- Do not rename the path unless you also update `script.js`.
- If a true multi-size favicon is needed later, add the files and explicit `<link>` tags; the current loader only swaps to `logo.png`.

## Photo slots

| File | Where it appears | Suggested crop |
|---|---|---|
| `project-01.jpg` | First project card | Landscape or square, ~1200×900 |
| `project-02.jpg` | Second project card | Same |
| `project-03.jpg` | Third project card | Same |

To display a project card image, replace the relevant placeholder block in `index.html`:

```html
<div class="project-image">
  <img src="assets/projects/project-01.jpg" alt="Switchboard fitting in a Shahdol home" loading="lazy">
</div>
```

The current CSS does not yet contain a rule for `.project-image img`; add:

```css
.project-image img { width: 100%; height: 100%; object-fit: cover; display: block; }
```

The hero uses a deliberate navy/yellow graphic (grid, overlay, bolt SVG) rather than a missing photo, so there is no hero photo slot to fill. If the owner later supplies a real hero photo, that is a design change, not an asset drop.

The README mentions WebP/JPG, but the code paths are `.jpg`. If you use `.webp`, update both the HTML/CSS paths and the documentation.

## Naming conventions

- Lowercase, hyphenated, descriptive: `switchboard-shahdol-01.jpg`.
- Keep the three reserved project names exactly as above; they are wired into the code.
- For future gallery items, use `project-04.jpg`, `project-05.jpg`, etc., and add matching HTML.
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

- The site does not break when assets are missing; it shows the inline badge, designed hero graphic, and placeholder copy.
- Browser DevTools will show 404s for the missing paths. That is expected until assets are added.
- Do not "fix" the 404s by deleting the references; they are the hooks for the real assets.

## Related

- [03-BRAND-IDENTITY.md](./03-BRAND-IDENTITY.md)
- [04-WEBSITE-STRUCTURE.md](./04-WEBSITE-STRUCTURE.md)
- [07-SEO-AND-LOCAL.md](./07-SEO-AND-LOCAL.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
