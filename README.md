# kushpatel29.github.io

My data analyst and BI / analytics engineer portfolio — live at **[kushpatel29.github.io](https://kushpatel29.github.io/)**.

A static page: one HTML file, one stylesheet, one script, written with AI
coding assistants and checked by the contracts below. No framework, no
production build step, no cookies. The dashboard screenshots are real
captures from my repos. Reported project benchmarks and documented invariants
are checked by the linked repository workflows. Synthetic cases label their
modelled outcomes; public-data cases identify their sources. Employment
improvements are internal estimates.
Simulations and design-only work are labelled explicitly rather than presented
as client or production experience.

## How the page is organised

A reviewer gives a portfolio about a minute, so the page leads with three case
studies, each written as question → what I built → what I found → how to check
it: **GrowthOps OS** (Power BI and Excel that tie out to the cent), **Supply
Chain Control Tower** (a contract-tested PySpark/Delta pipeline under a Power BI
control tower) and **B.C. Local-Government Finance** (dbt over 90 official
filings, real public data). Each case study opens with a 64–72 second
captioned video tour (`assets/video/`, rendered by `tools/video/` from the
project's real screenshots and test output). The other twenty-one projects follow in brief,
with the same `#p-…` anchors as before so links already sent still land.

The page states no test totals and no self-assigned scores. Each repository
still runs its tests in CI; the page leads with findings instead.

## Portfolio Intelligence Platform

The portfolio includes its own measurement-system case study: **[Portfolio
Intelligence Platform public case study](https://kushpatel29.github.io/projects/portfolio-intelligence-platform/dist/case-study.html)**.
Reviewers can inspect the synthetic dbt pipeline without a login or API key.
The separately labelled [owner dashboard](https://kushpatel29.github.io/projects/portfolio-intelligence-platform/dist/) connects directly to the existing GoatCounter
account: real homepage visits, active section/project time and approximate visitor
countries, refreshed every minute. A read-only site-scoped key stays in the owner's
browser; no credential or live visitor data is published in the repository.
The separate [dbt case study](https://kushpatel29.github.io/projects/portfolio-intelligence-platform/dist/case-study.html)
provides working 30/60/90-day filters over 1,460 entirely synthetic delivered events,
ordered journeys, first-touch attribution and censored weekly retention. Its 31 dbt
tests are complemented by an independent Python oracle over every session, project
pair and cohort. Live measurements and fixture values never share a data source.

Its complete source, event contract, governed metric catalog, architecture,
privacy boundary and reviewer setup are under
[`projects/portfolio-intelligence-platform/`](projects/portfolio-intelligence-platform/README.md).

## Role fit: three roles up front, five more one click away

**Role fit** leads with the three roles I'm targeting — data analyst, BI / Power
BI developer and analytics engineer — with supply chain & operations, data
engineer, business analyst, financial analyst and data scientist as a quieter
second row. A hiring manager picks the role they are filling and
gets that role's usual requirements, each tied to where I met it: a paid role, a
public project or the master's. Each panel ends in a "Tied out" total, and
`tools/check-role-fit.mjs` fails the build if a total stops matching its rows.

Every view has its own address, so an application can link straight to it:

```
https://kushpatel29.github.io/?role=data-engineer#fit
```

`node tools/make-link.mjs <company> "<job title>"` writes that link for you,
inferring the view from the title ("Reporting Analyst" opens the BI view) and
tagging it for the visit counter; `--as <view>` overrides the guess and
`--roles` lists the views. Without JavaScript the tabs are plain links and all
eight panels render, so nothing is hidden from crawlers or text browsers.

## Role-fit analysis skill

Role fit shows every role at once. For one specific posting,
`.claude/skills/role-fit-analysis/` is a Claude Code skill that runs the same
comparison a posting at a time: it splits the job description into weighted
requirements, matches each to paid work, a public project or the master's,
separates **wording gaps** (the evidence exists, the résumé says it
differently) from **real gaps** (nothing to point at), decides apply now /
apply after tailoring / stretch / skip, and proposes at most three résumé
edits, each tied to existing evidence.

It reads the evidence live — `scripts/evidence-snapshot.mjs` prints the
résumé, the manifest and every Role fit row — and falls back to a ledger in
`references/evidence-inventory.md` that `tools/check-role-fit-skill.mjs` holds
to the manifest and résumé in CI. Reports and tailored résumés go under `tmp/`,
which is gitignored for the same reason `tools/links.tsv` is: this repository is
public, and an application list is not.

`.claude/skills/job-scout/` builds on it: a scheduled run finds the last day's
Canadian postings, screens each with role-fit analysis, and prepares an
application pack for the best matches (a tailored résumé that must pass
`scripts/ats_check.py`, a fit report, a cover note and an outreach draft) in a
private page. It never submits an application or sends a message: those stay
with me. Its dedupe key (`scripts/job-key.mjs`) is held stable by the same
contract.

A tailored résumé renders without touching the published PDF:

```
RESUME_SRC=tmp/role-fit/acme/resume.html RESUME_OUT=tmp/role-fit/acme/Kush-Patel-Resume.pdf bash resume/build.sh
```

## What's here

- `index.html` — all of the content, as real HTML. Nothing on this page is
  generated by JavaScript, so crawlers and link previews see the whole thing.
  Includes JSON-LD (Person + ProfilePage, and a CreativeWork per project).
- `styles.css` — dark + light themes. Authored in OKLCH, shipped as the exact
  sRGB conversions so it renders the same everywhere. Both themes are checked
  against WCAG AA.
- `main.js` — progressive enhancement only: theme toggle, scroll progress,
  work filter, scrollspy, lightbox, back-to-top and an animation pause control. If it never loads,
  the page still reads correctly and every project remains accessible through native disclosures.
- `404.html` — branded not-found page, same palette and theme toggle.
- `robots.txt`, `sitemap.xml` — crawler basics.
- `assets/` — dashboard captures, OG banner, and `Kush-Patel-Resume.pdf`.
- `assets/fonts/` — Space Grotesk and JetBrains Mono, self-hosted (see below).
- `tools/` — dependency-free content contracts and the local test server.
- `.claude/skills/role-fit-analysis/` — per-posting job-fit analysis (see above).
- `tests/` — Playwright user-flow, accessibility and visual-regression contracts.
- `DEPLOYMENT.md` — release, smoke-test and rollback runbook.
- `portfolio-manifest.json` — the machine-readable control plane for every
  promoted project's title, repository, live-app status, data boundary,
  priority (three flagships), test count as data, decision and evidence links.
- `projects/portfolio-intelligence-platform/` — source and documentation for
  the portfolio's own governed web-analytics data product.

## Third-party requests: one counter, nothing before first paint

Everything the page needs to render comes from its own origin. The fonts used
to come from `fonts.googleapis.com`, which hands every visitor's IP to Google
before first paint — while the footer claimed "no tracker". Both families are
variable fonts, so one `woff2` each covers every weight the page uses: 53 KB
for the pair, vendored under SIL OFL 1.1 (`assets/fonts/LICENSE.txt`).

They're `<link rel="preload">`ed from the HTML because the `@font-face` rules
live in `styles.css`, which the browser can't discover until that sheet has
parsed.

The one exception is visit counting. [GoatCounter](https://www.goatcounter.com/)
(`kushpatel.goatcounter.com`) loads last and async from `gc.zgo.at`, only on the
live hostname, and sets no cookies — so the footer says "NO COOKIES", not
"NO TRACKER", and `tools/check-analytics.mjs` fails the build if those two ever
disagree. It is what makes the per-application links from `tools/make-link.mjs`
worth sending: each tag shows up as a campaign in the dashboard.

## CI

The fairness example is generated from `evidence/hr-fairness.json`, a dated,
hashed snapshot of the HR project's audit. `node tools/sync-evidence-claims.mjs
--write` refreshes the displayed block; `--verify-upstream` compares both the
immutable source and the current HR export. CI rejects stale facts, an unqualified
utility planning baseline, or wording that turns the proposed recommender pilot
into a completed experiment.

The wildfire card is generated from `evidence/wildfire-evaluation.json`: the grid
and first 36 graded target days, dated through 28 October 2026. The same check
holds its point estimate, interval and uncertain top-decile advantage to four
hashed files at an immutable upstream revision. This is a frozen observed window,
separate from historical backtests; it does not claim unobserved future outcomes.
The developer-account HubSpot integration is described as project execution.

The scheduled demo check also runs `pnpm test:live-tableau`: the direct Tableau
view must draw both charts at desktop and narrow widths. An HTTP 200 metadata
page is insufficient. Screenshots are retained for diagnosis.

`.github/workflows/verify.yml` runs content, browser, accessibility, visual and
Lighthouse gates on every push and PR to `main`, plus a weekly run for checks
that depend on other people's servers. Third-party Actions are pinned to full
commit SHAs and Dependabot proposes reviewed updates.

**`tools/check-portfolio-manifest.mjs`** reconciles all twenty-four project
records to the actual HTML. A release fails when a card title, repository,
live-app link or verification date drifts, or if the page starts printing a
test total again. It also requires
an explicit data classification, primary decision and product shape, keeping
the portfolio's public claims and product strategy in one reviewable place.

**`tools/check-role-fit.mjs`** reads every Role fit panel and fails if a row
has no source, if its chip disagrees with its tick, if the "Tied out" totals
differ from the rows above them, or if a reading-list link lands nowhere.
**`tools/check-headline-counts.mjs`** holds the "24 projects / 18 live demos"
figures — hero band, link-preview descriptions and prose headings, digits or
words — to the manifest.

**`tools/check-links.mjs`** serves the repo the way GitHub Pages does,
HEAD-requests **every internal href and asset path** in `index.html` and
`404.html`, and fails the build on anything that isn't `200`. It also resolves
every in-page `#fragment` against the real element ids, so a renamed section
anchor can't quietly become a dead link, and asserts that all the "Download
Resume" CTAs point at exactly `assets/Kush-Patel-Resume.pdf`.

This exists because that file 404'd for a while and nothing caught it. A site
that argues claims should be verifiable shouldn't ship an unverified one.

**`tools/check-freshness.mjs`** fails the build if a content file changed but
the footer's "LAST UPDATED" date wasn't moved to match — a stale date is a
false claim like any other. Needs `fetch-depth: 0` to see real history.

**`tools/check-live-demos.mjs`** does for external links what `check-links`
does for internal ones: it requests every `https://` href on the page, follows
redirects, and fails on anything unreachable. Two details it exists to get
right. LinkedIn answers unattended requests with `999` — a profile refusing to
be scraped, not a broken link — so that is tolerated by host. And Streamlit
Community Cloud sleeps an app after twelve hours without a visitor, then
answers `200` with a wake-up page that JavaScript draws, so the HTML alone
cannot tell. The gate asks the platform instead (`/api/v2/app/status`: `5`
running, `12` asleep), and `--strict` makes a sleeping app fatal. Streamlit's
sign-in handshake is completed with `curl` rather than a hand-rolled redirect
follower, which loops forever on it.

**`tools/wake-streamlit-demos.mjs`** keeps those demos awake. Every three hours
`.github/workflows/wake-demos.yml` opens each Streamlit app the page or the
manifest links to in a real browser, presses "get this app back up" when it is
asleep, waits for the platform to report it running, and fails unless its first
page renders without a Python exception. It replaced a curl ping in each app
repository that stayed green for days while the demos slept: a fetch that never
opens a session is not a visitor, and every other day is not inside twelve
hours. A renamed or deleted app fails in seconds rather than after the wake
budget.

External checks run on pushes, PRs and the weekly schedule. Hosted demos can
still suffer outages the waker cannot fix; the homepage keeps screenshots and
source links available independently of those services.

Run the dependency-free contracts with `pnpm test:contracts`. Run the complete
browser suite with `pnpm test:e2e`, and the performance budgets with
`pnpm test:lighthouse`. Node 22 and the version of pnpm declared in
`package.json` are the release baseline.

## Conventions worth keeping

- **Content lives in HTML, not JS.** Published figures stay static in the DOM.
  Motion never replaces a true metric with an intermediate or inaccessible
  value.
- **The hero terminal is tested evidence, not decoration.** Its questions and
  answers come from the Ask Your Data golden contract; keep the pause control,
  reduced-motion state, and complete no-JavaScript fallback.
- **Role fit rows are claims.** Mark a row `paid` only for work done in a job
  and described under Experience; everything else is `project` or `degree`.
  The chip, the tick and the totals row must agree — the checker enforces it.
- **The delivery-documents ledger is an artifact index, not a keyword list.**
  Keep each row linked to reviewable evidence and preserve the boundary note
  for simulated, project-only and design-only work.
- **Filters are data-driven.** Each project carries `data-tags`; the chip
  count is derived, so adding another repo needs no JS change. Filter state
  round-trips through `?filter=`. A direct project anchor takes priority over
  a conflicting filter and opens any containing disclosure.
- **Cards have separate controls.** The thumbnail opens a lightbox, native
  disclosures expand evidence, and the explicit repo link opens the source.
  Links do not overlay the disclosure controls.
- **The compact nav menu hangs off the sticky header, not off its button.**
  The panel is wider than the button and the button isn't at the right edge,
  so anchoring to it pushes the panel off-screen on a phone.
- Grid tracks use `minmax(min(Npx, 100%), 1fr)` — the bare `minmax(Npx, 1fr)`
  form overflows narrow phones.

The Playwright matrix exercises desktop and mobile Chromium in light and dark
themes. Local visual baselines protect the hero and the Role fit section; the
hosted Linux gate captures those same views as review artifacts and enforces
cross-platform geometry contracts, avoiding font-rasterization false positives.
axe checks block serious or critical accessibility violations; Lighthouse
enforces performance, accessibility, best-practice and SEO budgets.
