# 11 — Deployment

## Current status

**The current six-page release is LIVE** (owner-approved and deployed 2026-10-23):

- **URL:** `https://vinod-electrical-services.vercel.app/` (Vercel free subdomain).
- **Deployed release:** `edeb34e` — six pages, "16 Years of Experience" highlight, first-visit language popup, owner-supplied contact number in `config.js`, pricing line on the contact page, `assets/logo.png`, six-URL sitemap.
- **Live checks `VERIFIED` 2026-10-23:** all six pages return HTTP `200` with their own titles/H1s; `config.js` serves the owner number (`9752399005`); `assets/logo.png` and `assets/og-image.png` return `200`; `sitemap.xml` lists all six URLs; `robots.txt` present. Security headers confirmed live: HSTS `max-age=63072000; includeSubDomains; preload` and CSP active.
- The real-phone pass (contact links, popup, one complete WhatsApp enquiry) is still `PENDING` — do not claim end-to-end launch readiness.

Git state (`VERIFIED` 2026-10-23):

- Local branch: `main`; remote `origin` = `https://github.com/Mehul-Vishwakarma/ravi-electrical-services.git`.
- Commits `1395045`…`edeb34e` pushed; pushes auto-deploy to Vercel (`c811bd9..edeb34e` deploy confirmed by the live checks above — Git-integration trigger now `CONFIRMED` in practice).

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
git add index.html services.html about.html area.html faq.html contact.html styles.css script.js config.js sitemap.xml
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

- The canonical URL is `https://ravi-electrical-services.vercel.app/` (owner-confirmed 2026-10-23). Canonical, `og:url`, `og:image`, Twitter image, `robots.txt`, and `sitemap.xml` all point there ([07](./07-SEO-AND-LOCAL.md)).
- The site is live and serves the old release with empty config, so live contact actions stay hidden. The committed config has the owner-supplied number; release it only after the real-phone tests in [10](./10-TESTING-CHECKLIST.md).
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
