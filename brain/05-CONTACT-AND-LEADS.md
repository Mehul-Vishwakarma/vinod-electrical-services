# 05 — Contact and leads

Implementation: `config.js` (values) and `script.js` (behaviour). Do not hard-code contact details anywhere else.

## Current configuration status

`VERIFIED` by repository inspection and a live check on 2026-10-23: all contact values in `config.js` are empty strings. `config.js` is tracked in Git, and the live URL now returns it with HTTP `200`, so deployments include the safe empty configuration. Contact actions remain hidden because the values are still blank.

| Key | Purpose | Current value |
|---|---|---|
| `electricianDisplayName` | Name shown on the electrician card | `"Vinod Kumar Vishwakarma"` (`CONFIRMED`) |
| `electricianPhone` | Electrician "Call" button | `""` — `PENDING` |
| `electricianWhatsApp` | Electrician WhatsApp button | `""` — `PENDING` |
| `coordinatorDisplayName` | Name shown on the coordinator card | `""` — `PENDING` |
| `coordinatorPhone` | Coordinator "Call" button | `""` — `PENDING` |
| `coordinatorWhatsApp` | **Target of the enquiry form** | `""` — `PENDING` |
| `businessEmail` | Optional mailto link | `""` — `PENDING` |
| `instagramUrl` | Optional Instagram link | `""` — `PENDING` |
| `serviceArea` | Overrides the default area text | `""` — default copy used |
| `emailFormEndpoint` | Optional FormSubmit email path | `""` — email button hidden |

Consequence: in the current state the electrician and coordinator cards are hidden, the mobile contact bar is hidden, and the form shows the "coordinator WhatsApp not set" message instead of opening WhatsApp. This is intentional graceful degradation.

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

If the coordinator WhatsApp is empty, no URL is opened; a plain-language setup message is shown. The form does not silently fall back to the electrician's number.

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
- `config.js` is tracked and live with all values empty. Contact actions stay honestly hidden until the owner supplies verified numbers.
- No analytics or lead tracking exists; do not report conversion numbers.

## Privacy

The form collects name, phone, locality, service, optional job details, and contact preference, then places them in a WhatsApp message the visitor sends. The site itself does not transmit or store them. See [09-SECURITY-AND-PRIVACY.md](./09-SECURITY-AND-PRIVACY.md).

## Configuration checklist

- [ ] Decide who the enquiry coordinator is and whether their number may be published.
- [ ] Add electrician call and WhatsApp numbers.
- [ ] Add coordinator call and WhatsApp numbers.
- [ ] Optionally add email, Instagram, and a custom service-area sentence.
- [ ] Test every link on a real phone.
- [ ] Send one complete test enquiry and confirm it arrives at the coordinator.
- [ ] Update [14-TASKS-AND-PROGRESS.md](./14-TASKS-AND-PROGRESS.md) with the verified result.

## Related

- [04-WEBSITE-STRUCTURE.md](./04-WEBSITE-STRUCTURE.md)
- [06-CONTENT-HI-EN.md](./06-CONTENT-HI-EN.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
- [11-DEPLOYMENT.md](./11-DEPLOYMENT.md)
