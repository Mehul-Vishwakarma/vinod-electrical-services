# Agent instructions

## Read first

Before any significant coding, content, SEO, or deployment work, read [`brain/00-START-HERE.md`](brain/00-START-HERE.md). It is the map of the project's persistent knowledge base and source-of-truth rules.

Then read the specific brain document for the task (business, contact/leads, content, SEO, architecture, security, testing, deployment, assets, decisions, tasks).

## Project invariants

- Public brand: **Vinod Electrical Services**; owner: **Vinod Kumar Vishwakarma**; location: **Shahdol, Madhya Pradesh**.
- The site is **multi-page**, not a single page: `index.html` (home), `services.html`, `about.html`, `area.html`, `faq.html`, and `contact.html`. Each page repeats the same header, contact bar, footer, and script tags by hand. There is still **no build step or templating**; shared-markup edits must be applied to all six pages.
- English is the default language. A first-visit language popup appears on `index.html` only; the visitor's choice is persisted in `localStorage` under the key `vkv-lang` and can also be set with `?lang=hi` / `?lang=en`. Every new visible string needs both `data-hi` and `data-en` unless it is a proper noun.
- **"16 Years of Experience"** is the owner-confirmed experience claim (no "+"). It is highlighted in the home-page hero badge and trust strip.
- Contact values live only in `config.js`, which is public client-side code. **Never add secrets, tokens, passwords, or private customer data.**
- The form prepares a WhatsApp message for the enquiry coordinator; the visitor must press Send. Do not claim the site saves, emails, or confirms enquiries.
- Do not invent phone numbers, addresses, prices, hours, reviews, ratings, certifications, or completed-work claims. The only experience claim is the owner-confirmed 16 years.
- Unconfigured contact actions must stay hidden or show an honest setup message.
- Placeholders and stock images must never be described as real completed work. The projects/photos section has been removed; do not re-add project photo slots without an owner decision.
- `config.js` is tracked in Git with the owner-supplied electrician/enquiry number set (2026-10-23) and is **live**; email, Instagram, and the optional form endpoint stay empty. The site lives on Vercel and every push to `main` auto-deploys — confirm with the owner before pushing.

## Working rules

- Preserve the existing static stack (HTML/CSS/JS, no build step) unless the owner explicitly approves a change.
- Keep the design system: navy `#0B1C2C`, electric yellow `#F4BD32`, white; Manrope/DM Sans/Noto Sans Devanagari.
- Make focused changes. Do not rewrite working sections or add features outside the approved scope.
- Update the owning brain document when behaviour, requirements, copy, assets, or deployment state changes.
- Add an entry to [`brain/13-DECISIONS-LOG.md`](brain/13-DECISIONS-LOG.md) for a confirmed decision change.
- Update [`brain/14-TASKS-AND-PROGRESS.md`](brain/14-TASKS-AND-PROGRESS.md) only at meaningful milestones, with evidence.
- Mark status honestly: `CONFIRMED`, `PROPOSED`, `PENDING`, `VERIFIED`. Never mark work complete just because code was written.
- Do not commit unless the owner explicitly asks. Never force-push or rewrite history.

## Verification

There is no test suite or build. Minimum checks after code changes:

```powershell
node --check script.js
node --check config.js
```

Also:

- Open the site root through a local server (`python -m http.server 8000`) and test the changed flow on every affected page.
- Verify every in-page anchor still resolves and every internal `*.html` link target exists.
- Keep `data-hi` / `data-en` pairs in sync on all six pages.
- Check one `<h1>` per page and page-specific title, meta description, canonical, and structured data.
- For contact changes, test on a real phone and send one complete WhatsApp enquiry.
- Check the relevant sections of [`brain/10-TESTING-CHECKLIST.md`](brain/10-TESTING-CHECKLIST.md).

## When two documents conflict

Do not silently choose. Record the discrepancy as a `CONFLICT`/`C-00x` entry in [`brain/13-DECISIONS-LOG.md`](brain/13-DECISIONS-LOG.md) and ask the owner. Current open discrepancies are listed there.
