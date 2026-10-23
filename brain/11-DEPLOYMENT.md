# 11 — Deployment

## Current status

**A live deployment exists** (owner-confirmed 2026-10-23):

- **URL:** `https://vinod-electrical-services.vercel.app/` (Vercel free subdomain).
- **Live check `VERIFIED` 2026-10-23:** the page, `config.js`, `robots.txt`, `sitemap.xml`, and `assets/og-image.png` all return HTTP `200`. The **live** `config.js` still has empty values, so contact actions are hidden on the live site (honest state, D-006); the local committed config now carries the owner-supplied number.
- **Live release:** the previous release (`c811bd9`). The live site is still the old single page. The newer working-tree upgrade (six pages, experience highlight, language popup) is **not deployed**.

Git state (`VERIFIED` 2026-10-23):

- Local branch: `main`; remote `origin` = `https://github.com/Mehul-Vishwakarma/vkv-electrical-services.git`.
- Commits: `e807608` (initial), `c811bd9` (previous live release), then local commits `1395045` (site upgrade), `62c8da2` (brain sync), `c0bfcab` (English default), `8e5e09d` (docs), followed by the current multi-page/experience/language work.
- All changes are **committed locally but not pushed**. Pushing to `main` may deploy.
- **Security headers `VERIFIED` live:** `vercel.json` headers are active, including CSP and HSTS ([09](./09-SECURITY-AND-PRIVACY.md)).
- **Deployment trigger is not fully documented:** pushes have previously produced a Vercel deployment, but the Vercel project's Git integration has not been inspected in the dashboard. Confirm before relying on push-to-deploy.

`HOLD`: the standing owner instruction is **“Do not deploy.”** Treat the local upgrade as review-ready, not released.

`HOLD`: the latest owner instruction was **“Do not deploy.”** Treat the local upgrade as review-ready, not released.

## Prerequisites before the next deploy (still open)

1. ~~Configure real contact values in `config.js`~~ — **done 2026-10-23** (owner-supplied number; D-023). Real-phone test still pending.
2. ~~Add the real logo~~ — **done 2026-10-23** (`assets/logo.png`, compressed from the owner's 1254×1254 original; [12](./12-ASSETS-AND-PHOTOS.md)).
3. Confirm the landmark may be published, or adjust the copy before release ([07](./07-SEO-AND-LOCAL.md)).
4. Test the multi-page navigation and language popup on a real phone ([10](./10-TESTING-CHECKLIST.md)).
5. Get explicit owner approval to push/deploy the current upgrade.
6. Run a real-phone and one complete WhatsApp enquiry test after configuration ([10](./10-TESTING-CHECKLIST.md)).

## GitHub repository — `DONE`

The repository already exists at `https://github.com/Mehul-Vishwakarma/vkv-electrical-services.git`, branch `main`, with `origin` configured. Future release sequence (only with owner approval):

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

- The canonical URL is `https://vinod-electrical-services.vercel.app/` (owner-confirmed 2026-10-23). Canonical, `og:url`, `og:image`, Twitter image, `robots.txt`, and `sitemap.xml` all point there ([07](./07-SEO-AND-LOCAL.md)).
- The site is live and serves the old release with empty config, so live contact actions stay hidden. The committed config has the owner-supplied number; release it only after the real-phone tests in [10](./10-TESTING-CHECKLIST.md).
- A custom domain is optional and `PENDING`; if added, update all URL references together and keep exactly one canonical host.

## Updates

- The repository is connected to `origin`; the earlier `c811bd9` push produced the live release, which strongly suggests Git-triggered Vercel deploys. Confirm in the Vercel dashboard before writing the update flow as fact.
- Static assets may be cached; hard-refresh or check the new deployment if a change does not appear. A stale CSS cache caused a false mobile-menu failure during testing.
- Update `brain/14-TASKS-AND-PROGRESS.md` when a meaningful release is verified.
- If changing contact details, re-test the live contact actions, not just local files.
- Deploy only with explicit owner approval; the current instruction is a deployment hold.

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
