# Vinod Electrical Services website (Shahdol, Madhya Pradesh)

A static, mobile-first website for the electrical service of **Vinod Kumar Vishwakarma** in Shahdol, MP. Navy `#0B1C2C` / yellow `#F4BD32` styling, English-first with a Hindi toggle, two separate contact persons (electrician + enquiry coordinator), an enquiry form routed to the coordinator's WhatsApp, and honest photo placeholders.

## Important before launch

No contact details are invented anywhere. Numbers are blank in `config.js`, and the gallery holds placeholders — not fake proof of completed work. Fill the real values, test, then publish.

## 1. Set the two contact persons in `config.js`

| Field | Purpose |
|---|---|
| `electricianDisplayName` | shown on the contact card (default: Vinod Kumar Vishwakarma) |
| `electricianPhone` | the "Call" button for Vinod ji |
| `electricianWhatsApp` | the "WhatsApp" button for Vinod ji |
| `coordinatorDisplayName` | shown on the enquiry-coordinator card |
| `coordinatorPhone` | the "Call" button for the enquiry coordinator |
| `coordinatorWhatsApp` | **the form enquiry is routed to this WhatsApp** |
| `businessEmail` | optional; shown as a mailto link |
| `instagramUrl` | optional; shown only if it starts with `https://` |
| `serviceArea` | optional; replaces the default service-area text |
| `emailFormEndpoint` | optional legacy email form (FormSubmit); email button hidden while empty |

Number format: **digits only, country code 91**, e.g. `"91XXXXXXXXXX"` (12 digits). A plain 10-digit Indian mobile starting with 6–9 is also accepted — the site adds `91` automatically for WhatsApp links. Keep unknown values as `""` (empty): the related buttons simply stay hidden, so visitors never see broken links.

## 2. WhatsApp behaviour

- The enquiry form builds a readable message (name, phone, area, service, optional details, preferred contact method) and opens WhatsApp for the **coordinator's** number.
- A website cannot send WhatsApp messages silently. The visitor must **press Send** in WhatsApp — the form says this in plain language, and the site never claims the enquiry was stored or emailed.
- If the coordinator's WhatsApp number is not configured, the form shows a clear setup message instead of failing silently.
- Visitor details are used only for the enquiry; nothing is logged server-side (this is a fully static site) and no secrets belong in `config.js`.

## 3. Logo

Drop the circular logo file at `assets/logo.png` and the site automatically uses it in the header, footer and favicon. Until then a clearly-documented navy/yellow round badge stands in (see the comment in `index.html`).

## 4. Add real work photos

Create/keep these image files:

- `assets/projects/hero-project.jpg`
- `assets/projects/project-01.jpg`
- `assets/projects/project-02.jpg`
- `assets/projects/project-03.jpg`

Use genuine photos/stills of completed work with permission, compressed to WebP/JPG. The three portfolio cards are placeholders that honestly say "ADD REAL PHOTO" until then. To display each photo, replace the matching `project-placeholder` div in `index.html` with:

```html
<div class="project-image">
  <img src="assets/projects/project-01.jpg" alt="Completed switchboard fitting in Shahdol" loading="lazy">
</div>
```

and add:

```css
.project-image img { width: 100%; height: 100%; object-fit: cover; display: block; }
```

The hero background uses `assets/projects/hero-project.jpg` automatically when the file exists.

## 5. Test locally

Open `index.html` in a browser, or better use VS Code's Live Server / `python -m http.server`. Check:

- mobile and desktop layout, hamburger menu, fixed bottom Call/WhatsApp bar on mobile
- English/Hindi toggle (all text switches; English is the default)
- form validation errors in the current language, and the WhatsApp message detail after filling the form
- contact buttons after adding valid numbers in `config.js`
- keyboard navigation (Tab through links/buttons; Escape closes the mobile menu)

## 6. Deploy free on Cloudflare Pages (GitHub)

1. Create a new GitHub repository, e.g. `vinod-electrical-services`.
2. Upload the contents of this folder to the repository root; `index.html` must be at the root.
3. Sign in to Cloudflare → **Workers & Pages** → **Create application → Pages → Connect to Git**, authorize GitHub, choose the repository.
4. For plain static HTML: build command `exit 0`, output directory `/` (or repository root, per the current dashboard).
5. Deploy — you get a `*.pages.dev` URL.
6. On the live URL: test mobile + desktop, one test WhatsApp enquiry, all buttons.
7. Never put secrets in `config.js` — it is public client-side code. Keep the repo private if you don't want the source visible.

Guide: https://developers.cloudflare.com/pages/get-started/git-integration/

## 7. First-release checklist

- [ ] Electrician call + WhatsApp numbers set in `config.js`
- [ ] Enquiry coordinator name, call + WhatsApp numbers set (form target)
- [ ] Optional: business email, Instagram URL, service-area text
- [ ] Logo file at `assets/logo.png`
- [ ] Gallery placeholders replaced with real, permission-cleared photos
- [ ] Every advertised service actually offered
- [ ] Every contact link tested on a real phone
- [ ] One test WhatsApp enquiry sent end-to-end
- [ ] Only then share the URL

## Technical notes

- Plain HTML/CSS/JS — no framework, no build step, no database, no backend.
- Nothing is sent or stored automatically; the visitor always presses Send in WhatsApp.
- No fake testimonials, ratings, guarantees, certifications, working hours or emergency-service claims appear anywhere.
- No invented contact details; unconfigured actions are hidden.
