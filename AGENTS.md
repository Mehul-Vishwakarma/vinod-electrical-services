# Agent instructions

## Read first

Before any significant coding, content, SEO or deployment work, read [`brain/00-START-HERE.md`](brain/00-START-HERE.md). Then read the brain document that owns the task (business, contact/leads, content, SEO, architecture, security, testing, deployment, assets, decisions, tasks).

## Project invariants

- Public brand: **Vinod Electrical Services**; owner: **Vinod Kumar Vishwakarma**; location: **Shahdol, Madhya Pradesh**.
- Stack: **React 18 + TypeScript + Vite + React Router v6**, deployed on Vercel. There is a build step (`npm run build`). Routes are `/`, `/services`, `/about`, `/area`, `/faq`, `/contact`; the old `*.html` URLs are kept as aliases in `src/App.tsx`.
- `src/config.ts` holds typed defaults; `public/config.js` sets `window.RKV_CONFIG` at runtime and is loaded from `index.html`. Contact values live **only** in those two files (keep them in sync). Never add secrets, tokens, passwords or private customer data.
- English is the default language. Hindi is toggled in the UI; the choice is persisted in `localStorage` under `rkv-lang` and can be set with `?lang=hi` / `?lang=en`. Every new visible string needs both an English and a Hindi version unless it is a proper noun.
- **"16 Years of Experience"** is the owner-confirmed experience claim (no "+").
- The enquiry forms prepare a WhatsApp message for the enquiry coordinator; the visitor must press **Send** in WhatsApp. The site does **not** send, email, save or book anything server-side.
- **Do not invent phone numbers, addresses, prices, hours, reviews, ratings, certifications, sample customers, completed-job counts or testimonials.** The old fake testimonial carousel and seeded sample schedules were removed for this reason; do not re-add them without real, permission-cleared data.
- The `/admin` schedule page is a **device-local** book stored in `localStorage`. It is not a database and does not receive website enquiries. Never describe it as a server dashboard.
- Unconfigured contact actions must stay hidden or show an honest setup message.
- Placeholders and stock images must never be described as real completed work.
- The site lives on Vercel and every push to `main` auto-deploys — confirm with the owner before pushing.

## Working rules

- Preserve the React/Vite stack and the design system: navy `#0B1C2C`, electric yellow `#F4BD32`, white; Manrope/DM Sans/Noto Sans Devanagari.
- Make focused changes. Do not rewrite working sections or add features outside the approved scope.
- Update the owning brain document when behaviour, requirements, copy, assets or deployment state changes.
- Add an entry to [`brain/13-DECISIONS-LOG.md`](brain/13-DECISIONS-LOG.md) for a confirmed decision change.
- Update [`brain/14-TASKS-AND-PROGRESS.md`](brain/14-TASKS-AND-PROGRESS.md) only at meaningful milestones, with evidence.
- Mark status honestly: `CONFIRMED`, `PROPOSED`, `PENDING`, `VERIFIED`. Never mark work complete just because code was written.
- Do not commit unless the owner explicitly asks. Never force-push or rewrite history.

## Verification

```powershell
npm install
npm run lint    # tsc --noEmit
npm test        # vitest run (tests/ folder)
npm run build   # tsc && vite build
```

Also:

- Run `npm run dev` and test the changed flow on the affected routes (`/`, `*.html` aliases, `/admin`).
- Verify every internal link and hash anchor resolves.
- Keep English/Hindi pairs in sync.
- Check one `<h1>` per page, plus per-route title, description, canonical and robots meta (`src/utils/usePageMeta.ts`).
- For contact changes, test on a real phone and send one complete WhatsApp enquiry.
- Check the relevant sections of [`brain/10-TESTING-CHECKLIST.md`](brain/10-TESTING-CHECKLIST.md).

## When documents conflict

Do not silently choose. Record the discrepancy as a `CONFLICT`/`C-00x` entry in [`brain/13-DECISIONS-LOG.md`](brain/13-DECISIONS-LOG.md) and ask the owner. Current open discrepancies are listed there.
