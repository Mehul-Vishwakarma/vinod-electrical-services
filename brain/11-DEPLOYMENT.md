# 11 — Deployment

## Current status

**The current six-page release is LIVE** (owner-approved and deployed 2026-10-23):

- **URL:** `https://vinod-electrical-services.vercel.app/` (Vercel free subdomain).
- **Deployed release:** the React 18 + TypeScript + Vite build from `main`; the `vinod` host serves the rebranded build (see C-009).
- **Live checks:** six public routes return HTTP `200` with route-specific titles/H1s; `/config.js` serves the owner number (`9752399005`); `/assets/logo.png` and `/assets/og-image.png` return `200`; `robots.txt` and `sitemap.xml` are present. Security headers confirmed live: HSTS `max-age=63072000; includeSubDomains; preload` and CSP active. Verified on the vinod host 2026-12-03; served sitemap host corrected 2026-12-05.
- The real-phone pass (contact links, popup, one complete WhatsApp enquiry) is still `PENDING` — do not claim end-to-end launch readiness.

Git state (`VERIFIED` 2026-12-05):

- Local branch: `main`; remote `origin` = `https://github.com/Mehul-Vishwakarma/vinod-electrical-services.git`.
- `main` is clean and in sync with `origin/main`; latest commit `36a820d` (2026-12-05). Pushes auto-deploy to Vercel.

`HOLD` lifted: the owner approved the deploy on 2026-10-23 ("kro"). Future pushes to `main` will deploy again — still confirm before pushing anything new.

## Prerequisites still open after this release

1. ~~Configure real contact values in `config.js`~~ — **done 2026-10-23** (owner-supplied number; D-023).
2. ~~Add the real logo~~ — **done 2026-10-23** (`assets/logo.png`, [12-ASSETS-AND-PHOTOS.md](./12-ASSETS-AND-PHOTOS.md)).
3. Confirm the landmark may be published, or adjust the copy before the next release ([07](./07-SEO-AND-LOCAL.md)).
4. Run the real-phone pass: contact links, language popup, and one complete WhatsApp enquiry ([10](./10-TESTING-CHECKLIST.md)).

## GitHub repository — `DONE`

The repository already exists at `https://github.com/Mehul-Vishwakarma/vinod-electrical-services.git`, branch `main`, with `origin` configured. Future release sequence (only with owner approval):

```powershell
git status
git diff
git add -A
git commit -m "Describe the change"
git push origin main
```

- Review `git status` and `git diff --staged` before committing.
- Never commit secrets. `config.js` should contain only public business contact details.
- `git push` may trigger a live Vercel deployment; confirm the deploy method and get approval first.
- Protect the account with 2FA.

## Cloudflare Pages setup

`SUPERSEDED — see Vercel note above; kept as an alternative if the owner migrates.`, based on the standard Git integration flow. Verify labels in the current Cloudflare dashboard.

1. Sign in to Cloudflare → **Workers & Pages**.
2. Create a Pages application → **Connect to Git**.
3. Authorize GitHub and select the repository and `main` branch.
4. Framework preset: **None**.
5. Build command: `exit 0`.
6. Build output directory: `/` (repository root).
7. Deploy.
8. Record the generated `*.pages.dev` URL here **only after it loads successfully**.
9. Test on the live URL: mobile, desktop, language toggle, all contact links, one complete WhatsApp enquiry.
10. Add the custom domain after the free URL is verified.

If the dashboard requires a different output setting for a root-level static site, use the repository root rather than inventing a `dist/` folder.

## Domain

`CONFIRMED` for first release:

- The canonical URL is `https://vinod-electrical-services.vercel.app/` (owner-confirmed 2026-12-03). Canonical, `og:url`, `og:image`, Twitter image, `robots.txt`, and `sitemap.xml` all point there ([07](./07-SEO-AND-LOCAL.md)).
- The owner number is committed in `public/config.js`, so call/WhatsApp actions are live. The real-phone pass in [10](./10-TESTING-CHECKLIST.md) is still `PENDING`.
- A custom domain is optional and `PENDING`; if added, update all URL references together and keep exactly one canonical host.

## Updates

- The repository is connected to `origin`; the earlier `c811bd9` push produced the live release, which strongly suggests Git-triggered Vercel deploys. Confirm in the Vercel dashboard before writing the update flow as fact.
- Static assets may be cached; hard-refresh or check the new deployment if a change does not appear. A stale CSS cache caused a false mobile-menu failure during testing.
- Update `brain/14-TASKS-AND-PROGRESS.md` when a meaningful release is verified.
- If changing contact details, re-test the live contact actions, not just local files.
- Every push to `main` deploys — get the owner's nod before pushing anything new.

## Rollback

- In Cloudflare Pages, open the project → **Deployments** → select the last known-good deployment → **Rollback** (or redeploy that commit).
- Alternatively, revert the offending commit in Git and push; the branch deploys again.
- After rollback, re-test the contact links and form. Never assume a rollback restored configuration that was never committed.

## Unresolved deployment steps

- [ ] Configure and test contact values.
- [ ] Get explicit approval to commit/push the current local upgrade (no deploy without approval).
- [ ] Confirm with the owner how the Vercel deployment is produced (Git import or CLI) and document the update flow.
- [ ] After the next deploy, run the full live pass (mobile, desktop, language popup/toggle, all six pages, contact links, one complete WhatsApp enquiry).
- [ ] Choose and connect a custom domain (optional).

## Related

- [08-TECH-ARCHITECTURE.md](./08-TECH-ARCHITECTURE.md)
- [09-SECURITY-AND-PRIVACY.md](./09-SECURITY-AND-PRIVACY.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
- [13-DECISIONS-LOG.md](./13-DECISIONS-LOG.md)
