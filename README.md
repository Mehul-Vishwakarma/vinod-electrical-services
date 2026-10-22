# Vinod Electrical Services — website

A static, mobile-first website for **Vinod Electrical Services**, the electrical business of **Vinod Kumar Vishwakarma** in **Shahdol, Madhya Pradesh, India**. Hindi is the default language, with an English toggle. The site is built for enquiries, not e-commerce.

**Stack:** plain HTML, CSS, and JavaScript. No framework, build step, backend, or database.

## Status

The one-page site is implemented, but it is **not configured, end-to-end tested, or deployed**.

- Contact numbers are empty in `config.js`; related buttons stay hidden by design.
- `config.js` is currently untracked in Git.
- The logo (`assets/logo.png`) and real project photos are missing; honest placeholders are shown.
- No live URL, custom domain, or deployment configuration is recorded in the repository.

Do not describe the site as live or launch-ready until the checks in `brain/10-TESTING-CHECKLIST.md` pass.

## Run locally

```powershell
python -m http.server 8000
# open http://localhost:8000
```

You can also use VS Code Live Server. Opening `index.html` directly works for a quick look but is not representative.

## Configure

Edit `config.js` only. Use digits-only numbers in `91XXXXXXXXXX` format. Key fields:

- `electricianPhone`, `electricianWhatsApp`
- `coordinatorDisplayName`, `coordinatorPhone`, `coordinatorWhatsApp` (the form target)
- optional `businessEmail`, `instagramUrl`, `serviceArea`, `emailFormEndpoint`

Never put secrets in `config.js`; it is public.

## Project knowledge base

Start with [`brain/00-START-HERE.md`](brain/00-START-HERE.md). It maps every document so a future session can understand the business, requirements, design, implementation, and open questions without re-asking.

Key entry points:

- [Business profile](brain/01-BUSINESS-PROFILE.md)
- [Goals and scope](brain/02-GOALS-AND-SCOPE.md)
- [Contact and leads](brain/05-CONTACT-AND-LEADS.md)
- [Technical architecture](brain/08-TECH-ARCHITECTURE.md)
- [Testing checklist](brain/10-TESTING-CHECKLIST.md)
- [Deployment](brain/11-DEPLOYMENT.md)
- [Tasks and progress](brain/14-TASKS-AND-PROGRESS.md)

The original bilingual setup guide is [`README-HI-EN.md`](README-HI-EN.md). It contains the detailed FormSubmit/Cloudflare notes; verify them against current code before relying on them.

## Files

```text
index.html        page markup and bilingual copy
styles.css        all styling and responsive rules
script.js         language toggle, navigation, form, contact wiring
config.js         public contact configuration
assets/           logo and project photos (currently missing)
brain/            persistent project knowledge base
```

## Honesty rules

- No invented phone numbers, addresses, prices, reviews, hours, certifications, or completed-work claims.
- The form prepares a WhatsApp message; the visitor must press Send. The website does not store the enquiry or send email silently.
- Placeholders are not proof of completed work. Replace them only with genuine, permission-cleared photos.

## Ownership

No license is declared. Do not reuse the business name, site copy, or photographs without the owner's permission.
