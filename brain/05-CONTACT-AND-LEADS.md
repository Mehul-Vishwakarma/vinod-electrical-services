# 05 — Contact and leads

Implementation: `public/config.js` (runtime values), `src/config.ts` (typed defaults) and `src/utils/phone.ts` (link/message helpers). Do not hard-code contact details anywhere else.

## Current configuration status

`VERIFIED` by repository inspection on 2026-10-23: `config.js` is tracked in Git. The owner supplied the electrician's mobile number on 2026-10-23 and confirmed WhatsApp runs on it, with **no separate coordinator** — form enquiries also route to the owner's own number (`CONFIRMED` in chat).

| Key | Purpose | Current value |
|---|---|---|
| `electricianDisplayName` | Name shown on the electrician card | `"Vinod Kumar Vishwakarma"` (`CONFIRMED`) |
| `electricianPhone` | Electrician "Call" button | Owner-supplied mobile, 10-digit form (`CONFIRMED` 2026-10-23) |
| `electricianWhatsApp` | Electrician WhatsApp button | Same number (`CONFIRMED` 2026-10-23) |
| `coordinatorDisplayName` | Name shown on the coordinator card | `"Vinod Kumar Vishwakarma"` — no separate coordinator; enquiries go to the owner |
| `coordinatorPhone` | Coordinator "Call" button | Same owner-supplied number |
| `coordinatorWhatsApp` | **Target of the enquiry form** | Same owner-supplied number |
| `businessEmail` | Optional mailto link | `""` — `PENDING` |
| `instagramUrl` | Optional Instagram link | `https://www.instagram.com/vinod_kumar_vishwakarma_sdl/` — configured (`VERIFIED` 2026-12-05) |
| `serviceArea` | Overrides the default area text | `""` — default copy used |
| `emailFormEndpoint` | Optional FormSubmit email path | `""` — email button hidden |

Consequence: the electrician and coordinator cards show (both under the owner's name/number), the hero direct Call/WhatsApp actions and the mobile contact bar are active, and the form opens WhatsApp at the owner's number. **Live 2026-10-23:** the deployed release `edeb34e` serves this config; the real-phone enquiry test is still `PENDING`.

Number-format note: the stored value is a bare 10-digit mobile. Both `whatsappHref()` and `telHref()` now add `91` automatically, so links resolve to `wa.me/919752399005` and `tel:+919752399005`. Still confirm dialling on a real phone ([10](./10-TESTING-CHECKLIST.md)).

## Number formats

- Store **digits only**, no `+`, spaces, or dashes.
- Recommended for both call and WhatsApp: country code + number, e.g. `91XXXXXXXXXX` (12 digits).
- WhatsApp also accepts a 10-digit Indian mobile starting with 6–9 and adds `91` automatically.
- Call links accept 8–15 digits and prefix `+`. A bare 10-digit number would become `tel:+XXXXXXXXXX`, which is not a valid country-coded E.164 number — always use `91` for the call fields.
- Invalid or empty values keep the corresponding button hidden.

Relevant helpers: `whatsappHref()` and `telHref()` in `script.js` (around lines 90–101).

## Direct-contact paths

1. **Hero direct actions** — `#heroDirect` appears below the hero CTAs only when the electrician has a valid call or WhatsApp value. It links to the electrician, not the coordinator, and is above the fold.
2. **Electrician card** — Call and WhatsApp buttons, shown only when the respective value is valid.
3. **Coordinator card** — Call and WhatsApp buttons, shown only when the respective value is valid.
4. **Mobile bottom bar** — visible on screens ≤700px when any valid number exists. It prefers the **coordinator** number, then falls back to the electrician. This priority is `IMPLEMENTED`; confirm with the owner whether the bar should prioritise the electrician instead.
5. **Email** — shown only when `businessEmail` matches a basic email pattern; opens a `mailto:` link.
6. **Instagram** — shown only when `instagramUrl` starts with an HTTPS Instagram URL.

All generated WhatsApp links use `rel="noopener noreferrer"`. The hero direct group and the bar are independently hidden when their numbers are missing.

## Enquiry form

### Fields

| Field | Name | Required | Validation |
|---|---|---|---|
| Name | `customer_name` | Yes | Non-empty after trimming; `maxlength="60"` |
| Phone | `phone` | Yes | Digits only; `91` + 10 digits starting 6–9, or a bare 10-digit Indian mobile; `maxlength="16"` |
| Area / locality | `locality` | Yes | Non-empty; `maxlength="100"` |
| Service | `service` | Yes | One option from the select (all confirmed service groups represented) |
| Details | `job_details` | No | Free text; `maxlength="600"` |
| Preferred contact | `preferred_contact` | Yes | "Call" or "WhatsApp" |

Validation is client-side only. Messages appear inline, the first invalid field is focused, and `aria-invalid` is set. There is no server-side validation because there is no server. See `script.js` lines ~224–306.

### WhatsApp flow

1. Visitor fills the form and clicks **"WhatsApp पर enquiry भेजें"**.
2. The site validates the fields.
3. If the coordinator WhatsApp is configured, the site builds a readable message with name, phone, area, service, optional details, and preferred contact method.
4. It opens `https://wa.me/<coordinator>?text=<encoded message>` in a new tab and also reveals a "WhatsApp didn't open? Tap here directly →" fallback link with the same URL.
5. A notice tells the visitor that the message is ready and they must press **Send** in WhatsApp.
6. **Nothing is stored, emailed, or confirmed by the website.** The notice says this explicitly. Do not change that wording to imply otherwise.

If the coordinator WhatsApp is empty, no URL is opened; a plain-language setup message is shown. The form does not silently fall back to the electrician's number. `VERIFIED` 2026-11-15 by automated test (`tests/enquiryFormSetupNotice.test.tsx`); the previous build failed silently and showed nothing.

Validation now focuses the first invalid field in visual order (name, service, phone, locality) and each message has an `id` plus `role="alert"`, with `aria-invalid`/`aria-describedby` on the input. `VERIFIED` 2026-11-15 (`tests/enquiryFormFocus.test.tsx`, `tests/enquiryFormAria.test.tsx`).

### Optional email path

`emailFormEndpoint` supports a FormSubmit-style endpoint beginning with `https://formsubmit.app/f/`. When set, a secondary email submit button appears and the form POSTs natively to that endpoint. This path is **`IMPLEMENTED` but untested and unconfigured**. Before offering it publicly:

- confirm the provider and endpoint shape are current;
- test delivery and spam handling;
- add a privacy notice appropriate to that provider;
- verify the behaviour when validation passes but the provider fails.

Known minor issue: if a visitor submits the form via Enter while the email button is hidden, the code shows the WhatsApp-setup notice, which is misleading. The visible email button is hidden, so this is low impact but should be fixed if the email path is ever enabled.

## Known limitations

- No enquiry is saved anywhere. Refreshing or closing WhatsApp loses it.
- No booking is created; no slot is reserved.
- No automatic reply, email confirmation, or delivery receipt.
- A browser pop-up blocker may block `window.open`; the prepared-message fallback link remains visible so the visitor can retry. Headless tests confirm the fallback appears; real-phone testing is still `PENDING`.
- The form targets only the coordinator's WhatsApp. If the owner wants electrician-routing options, that is a new product decision.
- `config.js` is tracked and holds the owner-supplied numbers; email/Instagram/service-area remain unconfigured and hidden.
- No analytics or lead tracking exists; do not report conversion numbers.

## Privacy

The form collects name, phone, locality, service, optional job details, and contact preference, then places them in a WhatsApp message the visitor sends. The site itself does not transmit or store them. See [09-SECURITY-AND-PRIVACY.md](./09-SECURITY-AND-PRIVACY.md).

## Configuration checklist

- [x] Decide who the enquiry coordinator is — owner decision 2026-10-23: none separate; the owner's own number receives enquiries.
- [x] Add electrician call and WhatsApp numbers (owner-supplied 2026-10-23).
- [x] Add coordinator call and WhatsApp numbers (same owner number, per owner decision).
- [ ] Optionally add email, Instagram, and a custom service-area sentence.
- [ ] Test every link on a real phone.
- [ ] Send one complete test enquiry and confirm it arrives at the owner's WhatsApp.
- [ ] Update [14-TASKS-AND-PROGRESS.md](./14-TASKS-AND-PROGRESS.md) with the verified result.

## Pricing copy

Owner instruction 2026-10-23: no pricing is published. The contact page carries the line **"The rate is decided after we discuss your work"** / **"दर काम पर बात करने के बाद तय होती है"** in the contact-methods list. Do not add tariffs, per-service prices, or a call-out charge anywhere.

## Related

- [04-WEBSITE-STRUCTURE.md](./04-WEBSITE-STRUCTURE.md)
- [06-CONTENT-HI-EN.md](./06-CONTENT-HI-EN.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
- [11-DEPLOYMENT.md](./11-DEPLOYMENT.md)
