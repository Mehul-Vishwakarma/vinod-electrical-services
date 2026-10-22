# 11 — Deployment

## Current status

**A live deployment exists** (owner-confirmed 2026-10-23):

- **URL:** `https://vinod-electrical-services.vercel.app/` (Vercel free subdomain).
- **Live check `VERIFIED` 2026-10-23:** the URL returns HTTP `200` with the expected title and Hindi content. `config.js` is **not** served on that URL (HTTP 404), so the deployed build predates or excludes the local `config.js` — contact actions are hidden on the live site (honest state, D-006 behaviour).
- **How it is deployed is not documented here** (no Git remote in this repo; Vercel supports Git import or CLI). Ask the owner which method is used so update instructions can be written.
- The earlier assumption of Cloudflare Pages as the deployment target is outdated; see C-007 in [13-DECISIONS-LOG.md](./13-DECISIONS-LOG.md).

Git state (`VERIFIED` 2026-10-23):

- Local branch: `main`. Initial commit: `e807608` (`initial commit`).
- **No Git remote is configured** (`git remote -v` is empty).
- **`config.js` is untracked** (`?? config.js`). The committed starter does not include it.

## Prerequisites before the next deploy (unchanged, still open)

1. Configure real contact values in `config.js` ([05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md)).
2. Add the real logo and photos, or intentionally keep the honest placeholders ([12-ASSETS-AND-PHOTOS.md](./12-ASSETS-AND-PHOTOS.md)).
3. Track `config.js` in Git — without it, the deployed site has no contact actions.
4. Run the applicable checks in [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md) locally.
5. Decide whether the GitHub repository will be public or private. Both work; private avoids exposing the source and contact config, but the published site is still public.

## GitHub setup

`PROPOSED` sequence, not yet performed:

```powershell
git add config.js
git add .
git commit -m "Configure contact details and prepare launch"
git branch -M main
git remote add origin https://github.com/<account>/<repo>.git
git push -u origin main
```

- Replace `<account>/<repo>` with the real repository.
- Review `git status` and `git diff --staged` before committing.
- Never commit secrets. `config.js` should contain only public business contact details.
- Create the remote repository first, empty (no auto-generated README) to avoid a merge.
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

- The canonical URL is `https://vinod-electrical-services.vercel.app/` (owner-confirmed 2026-10-23). Canonical, `og:url`, `og:image`, `robots.txt`, and `sitemap.xml` all point there ([07](./07-SEO-AND-LOCAL.md)).
- The site is live but **contact details are not in the deployment** (`config.js` not served). Before actively submitting the site to search engines (Google Search Console, Bing), fix `config.js` tracking and deploy — an indexed site with hidden contact actions wastes the first impression.
- A custom domain is optional and `PENDING`; if added, update the five URL references and keep exactly one canonical host.

## Updates

- How the existing Vercel deployment is refreshed is not yet documented here (no Git remote, no Vercel config in the repo). Confirm the owner's method, then write the update flow in this list.
- Static assets may be cached; hard-refresh or check the new deployment if a change does not appear.
- Update `brain/14-TASKS-AND-PROGRESS.md` when a meaningful release is verified.
- If changing contact details, re-test the live contact actions, not just local files.

## Rollback

- In Cloudflare Pages, open the project → **Deployments** → select the last known-good deployment → **Rollback** (or redeploy that commit).
- Alternatively, revert the offending commit in Git and push; the branch deploys again.
- After rollback, re-test the contact links and form. Never assume a rollback restored configuration that was never committed.

## Unresolved deployment steps

- [ ] Configure and test contact values.
- [ ] Track `config.js` in Git and redeploy so the live site has working contact actions.
- [ ] Confirm with the owner how the Vercel deployment is produced (Git import or CLI) and document the update flow.
- [ ] Add the new SEO files (`canonical`, `og:url`, `og:image`, `robots.txt`, `sitemap.xml`) to the next deployment — they are `VERIFIED` in the repo on 2026-10-23, not yet live.
- [ ] Run the full live test pass (mobile, desktop, language toggle, contact links, one complete WhatsApp enquiry).
- [ ] Choose and connect a custom domain (optional).

## Related

- [08-TECH-ARCHITECTURE.md](./08-TECH-ARCHITECTURE.md)
- [09-SECURITY-AND-PRIVACY.md](./09-SECURITY-AND-PRIVACY.md)
- [10-TESTING-CHECKLIST.md](./10-TESTING-CHECKLIST.md)
- [13-DECISIONS-LOG.md](./13-DECISIONS-LOG.md)
