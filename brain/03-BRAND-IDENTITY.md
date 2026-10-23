# 03 — Brand identity

Inspect `styles.css` and [12-ASSETS-AND-PHOTOS.md](./12-ASSETS-AND-PHOTOS.md) before changing visuals.

## Core palette

`CONFIRMED`

| Name | Hex | Current use |
|---|---|---|
| Navy | `#0B1C2C` | Primary background, dark sections, footer, text accents |
| Electric yellow | `#F4BD32` | Primary buttons, highlights, icons, emphasis |
| White | `#FFFFFF` | Cards, header, text on navy |

Supporting tokens exist in `styles.css` (`--navy2 #102b41`, `--navy3 #17364e`, `--paper #f5f6f4`, `--ink #172534`, `--muted #657381`, `--line #dce2e5`). These are implementation details, not new brand colours. Do not introduce a new primary colour without an owner decision.

Note: some text uses darker amber values such as `#a77900`, `#9b7100`, `#b0810a`, `#936b00` on light backgrounds. Treat these as darker amber derivatives, not replacements for the brand yellow; verify contrast when changing them.

## Logo

- Status: `PENDING` in the repository. A circular logo has been generated externally per the owner brief, but **no logo file exists in `assets/`** as of 2026-10-23.
- Expected path: `assets/logo.png`.
- Current behaviour: an inline navy/yellow badge (`V ⚡ K`) is rendered by HTML/CSS. On load, `script.js` probes `assets/logo.png`; if the image loads, it replaces the badge in the header and footer and switches the favicon.
- Until the real file is added, do not describe the badge as the final logo and do not claim the favicon is the brand logo.
- When adding the logo, use a square, high-resolution PNG with transparency or a circular-safe composition. The CSS crops it into a circle (`object-fit: cover`).

## Typography

Loaded through Google Fonts via preconnect hints and a stylesheet `<link>` in `index.html`:

- **Manrope** — display/headings, strong geometric character.
- **DM Sans** — body text.
- **Noto Sans Devanagari** — Hindi text support.

Fallback stack: system sans-serif. The site must remain readable if the font request fails.

Rules:

- Headings are tight and bold (`font-weight: 800`, negative letter-spacing) with a yellow `<em>` phrase.
- Body copy is restrained and small; do not mirror the display scale in paragraphs.
- Avoid adding more font families for a single section.

## Tone of voice

`CONFIRMED` direction from the existing copy:

- **English-first, practical, respectful.** Write clear English; use everyday electrical terms a Shahdol customer recognises in the Hindi toggle.
- **Honest, not salesy.** Explain what happens; do not promise outcomes.
- **Calm confidence.** No hype, no "best in town", no invented urgency.
- **Clear about the process.** "Send details; availability and estimate are confirmed separately."
- English is a genuine translation, not keyword stuffing. It may be slightly more formal than the Hindi.

Avoid:

- Guarantees, superlatives, fake scarcity, fake reviews.
- "24/7", "emergency", "certified", "licensed", "insured", or "guaranteed" unless the owner provides proof and asks for the claim.
- Mixing English jargon into Hindi where a common Hindi word exists.

## Design principles

1. **Mobile-first.** Most visitors will arrive on a phone; tap targets and thumb reach matter.
2. **One clear next action.** Call/WhatsApp and the enquiry form are the only conversions. Configured electrician actions also appear directly below the hero CTAs.
3. **Honest surfaces.** Placeholders say they are placeholders; unconfigured buttons disappear.
4. **High contrast.** Navy/yellow pairing with white cards; darker amber derivatives are used for small text on light backgrounds. Verify contrast when changing shades.
5. **Restrained motion.** Short hover lifts and one-time section reveals; no parallax, autoplay, or attention-seeking loops. Respect `prefers-reduced-motion`.
6. **Local, not generic.** Shahdol and Madhya Pradesh appear in the brand line, hero, service-area section, contact area, and metadata.

## Visual consistency rules

- Keep the header white, the hero navy, the project section navy, and the contact section light grey.
- Primary CTA = yellow background with navy text. Secondary = outlined. Dark button is reserved for the optional email path.
- Cards use square-ish corners (3–10px radius), thin borders, and soft shadows. Service cards gain a yellow top accent on hover.
- Section rhythm: eyebrow → headline with yellow emphasis → supporting paragraph.
- Do not add decorative stock photos. The hero uses a deliberate navy/yellow electrical graphic, not a fake job photo or missing-image placeholder.
- Keep the logo area at 44px desktop / 38px mobile unless the logo needs different optical sizing.
- Header height is 82px desktop and 72px on phones; keep nav labels short enough for the 900px breakpoint.

## Related

- [04-WEBSITE-STRUCTURE.md](./04-WEBSITE-STRUCTURE.md)
- [06-CONTENT-HI-EN.md](./06-CONTENT-HI-EN.md)
- [12-ASSETS-AND-PHOTOS.md](./12-ASSETS-AND-PHOTOS.md)
