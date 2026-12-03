# Task Plan: Ravi Electrical Services website refresh

## Goal
Improve the existing Ravi Electrical Services site in the approved areas — design/mobile polish, speed/SEO, and enquiry/lead conversion — without changing confirmed business facts or adding unsupported claims.

## Current Phase
Phase 4 — Testing & Verification (code complete; device check pending)

## Phases

### Phase 1: Requirements & Discovery
- [x] Understand user intent and selected focus areas
- [x] Confirm project folder (`VINOD-electrical services`, branded Ravi Electrical Services)
- [x] Read project rules and owning brain documents
- [x] Inspect current React/CSS implementation and rendered baseline
- [x] Document findings in findings.md
- **Status:** completed

### Phase 2: Planning & Structure
- [x] Define focused changes for design/mobile, speed/SEO and enquiries
- [x] Check changes against confirmed business facts and project invariants
- **Status:** completed

### Phase 3: Implementation
- [x] Restore header navigation + mobile menu
- [x] Tighten mobile hero and header at narrow widths
- [x] Add Services-page Call / WhatsApp strip
- [x] Remove invented `priceRange`, update sitemaps
- [x] Compress logo and lazy-load the footer copy
- [x] Update owning brain documents
- **Status:** completed

### Phase 4: Testing & Verification
- [x] Run `npm run lint`, `npm test`, `npm run build`
- [x] Add header-navigation tests
- [ ] Physical-device check at 320–430px (header, menu, hero)
- [ ] One real WhatsApp enquiry from a phone
- [x] Record evidence in progress.md and brain/14
- **Status:** in_progress

### Phase 5: Delivery
- [ ] Review final diff and remove accidental churn
- [ ] Create a local commit (no push)
- [ ] Ask the owner before pushing or deploying
- **Status:** pending

## Decisions Made
| Decision | Rationale |
|----------|-----------|
| Preserve the navy/yellow/white visual system and React/Vite stack | Project invariants; requested improvement, not a rebrand |
| Keep English/Hindi pairs and avoid changing confirmed factual copy | AGENTS.md content and claim rules |
| Restore navigation instead of redesigning the header | Highest-value UX/SEO gap found in discovery |
| No invented price range in JSON-LD | Claim integrity; pricing was never confirmed |
| Do not push or deploy | Owner said to ask before pushing |

## Remaining Blockers
- None technical. Owner approval is required before commit push / deploy.
