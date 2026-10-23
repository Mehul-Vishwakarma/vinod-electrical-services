# 09 — Security and privacy

This is a static marketing site with no backend. "Security" here means protecting the repository, the published contact details, and visitor trust — not server hardening.

## Data flows

| Path | What happens | Who receives it |
|---|---|---|
| Direct call | Browser opens `tel:` | Visitor's phone app / telecom provider |
| Direct WhatsApp | Browser opens `wa.me` | WhatsApp (Meta) |
| Enquiry form | Fields are placed into a WhatsApp message; visitor presses Send | WhatsApp (Meta) and the coordinator |
| Optional email | Native POST to FormSubmit endpoint | FormSubmit and the configured inbox |
| Google Fonts | Browser requests font CSS/files | Google |
| Instagram (if enabled) | Visitor navigates to Instagram | Meta |
| Website itself | **No storage, no server logs under our control, no analytics** | — |

There is no database, CRM, email server, or lead table. Do not claim enquiries are "saved", "received", or "confirmed" until a human actually receives them.

## Public repository and public config

`config.js` is delivered to every visitor. It must contain only details intended to be public:

- business display names;
- business phone/WhatsApp numbers;
- business email and Instagram URL;
- service-area text.

Never put in `config.js`, this brain, or Git:

- passwords, API keys, access tokens, private keys;
- personal customer data (names, numbers, addresses, job details);
- private WhatsApp chats or screenshots;
- Cloudflare/GitHub credentials;
- home addresses the owner has not agreed to publish.

Business numbers are published by design. Confirm the coordinator has agreed to receive public enquiries before adding their number.

## Repository risks

- **`config.js` is tracked and publicly served**, as required for the site to configure contact actions. It must contain only public business details. See [11-DEPLOYMENT.md](./11-DEPLOYMENT.md).
- **`.gitignore` exists** for OS/editor noise, `node_modules/`, and `.env` files.
- **Git history is effectively permanent.** If a secret is committed, rotate it; deleting the file later is not enough.
- **A public repo exposes the source and contact values.** That is acceptable for this site, but choose public vs private deliberately. A private repo still works with Cloudflare Pages.
- **Screenshots and docs can leak data.** Do not add customer chats, addresses, or private numbers to `brain/` or the README.
- Protect the GitHub and Cloudflare accounts with strong passwords and two-factor authentication. Do not share tokens in chat or commit them.

## Input handling

- Form validation is **client-side only** and is a usability feature, not a security boundary.
- User input is URL-encoded before being placed in the WhatsApp link; it is not inserted into the page as HTML.
- The language switcher uses `innerHTML` on static `data-hi` / `data-en` attributes. Keep those attributes trusted and static; never render user or remote content there.
- There is no server to validate, rate-limit, or sanitize submissions. Abuse would happen inside WhatsApp, not on the site.
- Phone validation accepts Indian mobile patterns; it is not a identity or fraud check.

## Privacy notice

The form currently says the details are used only for the enquiry, that the site sends/stores nothing by itself, and that the visitor must press Send in WhatsApp. That is accurate for the WhatsApp path.

If the optional email path is enabled, update the notice to name the third-party form provider and explain that the provider processes the submission. If analytics, advertising pixels, chat widgets, or a CRM are added, the privacy notice must be expanded before launch.

`PROPOSED`: add a short standalone privacy page covering what is collected, why, who processes it (WhatsApp/Meta, Google Fonts, optional FormSubmit), retention (WhatsApp/human-controlled), and a contact route for privacy questions. The owner must supply that contact route.

`PROPOSED`: if the business handles personal data at scale, the owner should take advice on India's Digital Personal Data Protection Act, 2023 and any applicable notice/consent duties. This brain does not provide legal advice and must not claim legal compliance.

## Third parties and cookies

- No first-party cookies or analytics are implemented in the site code.
- Google Fonts requests necessarily share the visitor's IP and request metadata with Google. Self-hosting fonts would remove that dependency but adds maintenance.
- WhatsApp and Instagram are external services with their own terms and privacy policies.
- FormSubmit, if enabled, is another processor.

## Deployment hardening — `VERIFIED`

Security headers are implemented in both `vercel.json` (Vercel) and `_headers` (portable static hosts). The live Vercel response was checked on 2026-10-23 and returned:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: geolocation=(), microphone=(), camera=()`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `Content-Security-Policy` allowing self, Google Fonts, `data:` images, `https://wa.me`, and `https://formsubmit.app`

`brain/`, `AGENTS.md`, and `README.md` are also marked `X-Robots-Tag: noindex, nofollow` and disallowed in `robots.txt`. Keep `vercel.json` and `_headers` in sync when adding any new external script, style, font, form endpoint, or image source; a broken CSP can silently block contact actions. Do not weaken `frame-ancestors 'none'` or `object-src 'none'` without a documented reason.

Ensure HTTPS remains on; HSTS is now sent. Avoid mixed content.

## Operating rules

1. Do not add secrets to the repo "temporarily".
2. Do not paste real customer enquiries into issues, brain files, or commits.
3. Do not add tracking without owner approval and a privacy update.
4. Do not describe the site as secure, compliant, or certified beyond what is verified.
5. If a credential is exposed, rotate it and record the incident privately — not in this public brain.

## Related

- [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md)
- [08-TECH-ARCHITECTURE.md](./08-TECH-ARCHITECTURE.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
- [11-DEPLOYMENT.md](./11-DEPLOYMENT.md)
