# True Path Digital — Consulting Website

A high-performance marketing consultancy website for **True Path Digital**, built with Next.js (App Router) and a headless WordPress CMS backend. Designed for owner-operated service businesses — HVAC, plumbing, electrical — with an emphasis on AI search visibility and conversion.

**Live:** [truepath406.com](https://truepath406.com)

## Review materials and Google Business Profile checklist — release configuration

The tools use the dedicated True Path Redis database. Preview and production share spend limits and cached results.

- `/google-review-link-generator` accepts a direct Google review URL without an
  account or server lookup. Logos, artwork, messages and QR generation stay in the
  browser. Test the listing on a signed-in phone before printing. The QR points
  directly to Google. Test again after a listing changes or merges.
- With live comparisons enabled, the same protected API accepts the `link` action.
  The generator adds five searches per network per UTC day and separate estimated
  Maps limits of $0.20/day and $3/month. It shares the per-minute request limits.
  A cached result can serve repeated lookups for 30 minutes. Both tools together
  budget $8/month for DataForSEO at the current rates. Provider billing can differ.
- `/google-business-profile-audit` is a client-side ten-question self-check. It
  uses no API and routes visitors to `/marketing-audit` after the printable plan.
- Verified locally with a saved Benchmark listing and a direct review URL. Decoded
  the PNG and PDF QR codes at 150 dpi. Samples live in `outputs/review-materials`.
  The plan uses hypothetical answers. No public release or live review submission.
- [ ] Before release, verify signed-in Google review destinations on mobile and
  desktop, including a service-area listing. Print and scan a physical proof.
  Keep testing with dedicated Redis and DataForSEO settings.
- [ ] After launch, ask qualified inquiries which tool helped them. Review actual
  sales contribution, support time and provider charges before funding more tools.

## Future to-dos for the Google review comparison

### December 23, 2026 checkpoint

[Protected Vercel preview](https://truepath-consultant-ainmmabqn-trevor-riggs-projects.vercel.app/google-review-comparison)
is ready for review. Choose **Explore an example report**. The preview explicitly
sets `REVIEW_LIVE=false`. No production release or GitHub push. Keep this
tool free with no email or sign-up. Do not promote this example-only build.

### Upstash Free and protected preview — December 23, 2026

- [x] Created dedicated Upstash Free database `truepath-review-tools` in Oregon
  with eviction off. The United Formulas database is separate and unchanged.
- [x] Added `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` to ignored
  local settings and verified sensitive Preview-only variables on Vercel
  project `truepath-consultant`. Production is unchanged.
- [x] Ran `TEST_REVIEW_REDIS=1 node --env-file=.env.local --test scripts/test-review*.mjs`.
  The opt-in test uses live Redis with isolated temporary keys and simulated
  DataForSEO responses. Two workers shared limits and reused one completed
  report. Verified one increment and 90-day expiry. Separately replayed saved
  Benchmark data for four listings (77 reviews) and verified the QR Place ID.
- [x] Configured DataForSEO login and password as sensitive Preview-only variables.
  [Protected Benchmark preview](https://truepath-consultant-ckggm3nnu-trevor-riggs-projects.vercel.app/google-review-comparison)
  used a deployment-specific `REVIEW_LIVE=true`. No production release.
- [x] Fresh Preview API test for Benchmark Automotive, brake repair in Missoula,
  returned 77 reviews across four profiles. Repeating the same start request
  returned the same key. UTC 2026-12-24 counters moved from zero to one
  completion and 16,000 estimated USD millionths ($0.016). Browser display
  used a local replay of the protected responses. Storage failure tested separately
  with simulated failure. The aggregate expires after 90 days.
- [x] Verified shared limits using isolated test traffic and simulated provider
  responses. Checked five QR lookups, four searches and two new reports per network per UTC day,
  30 POST requests per minute per network, 240 per minute sitewide and estimated
  spend limits of $0.25 per UTC day and $5 per UTC month. Never load-test paid endpoints.
- [ ] Review the unpublished **Review comparison POST burst** Vercel Firewall
  draft. It logs traffic above 90 POSTs per IP per 60 seconds on
  `/api/review-comparison` only. It does not block bots. Check the diff and
  legitimate polling before approving a rollout. Review logged bursts before
  switching to enforcement.
- [x] Trevor approved production. Configured sensitive production settings for
  Upstash and DataForSEO, including `REVIEW_LIVE=true`. Keep
  `REVIEW_LIVE=false` available as the fallback to example mode.

### Completed preview checks

- [x] Confirmed funded balance. The four comparisons used eight Maps calls at
  $0.002 each and 16 priority review requests at $0.003 each. Posted charges
  were $0.064. Observed balance change was $0.061. Keep budgeting $0.016 per
  full comparison and check prices before increasing limits.
- [x] Tested Benchmark Automotive (Missoula), Greatfalls Heating and Air
  (Great Falls), Confluence Plumbing (Lolo) and Double L Roofing (Hamilton).
  Two name results lacked a public street address. Verified profile IDs,
  totals, ratings, latest dates and sample sizes against provider responses.
  Checked service wording against customer text. Across 16 listings, 15
  returned histories with 261 entries. Montana Roof Man had no usable history.
  Its missing values display as unavailable. Local PDFs are in
  `outputs/review-comparison-2026-12-23/` and stay out of the deployment.
- [x] Added progress feedback, explicit selection for ambiguous listings,
  retry protection and an aggregate completion counter. No visitor identifiers
  or search terms enter the count. Google Analytics stays off this tool.
- [x] Ran `node --test scripts/test-review-*.mjs` (12 tests), including
  missing profiles, credits, timeouts, partial results, duplicate requests,
  a simulated 1,000-request burst and unavailable storage. Tested spending and
  duplicate completion logic locally with simulated Redis commands.
- [x] Build, lint and 11 SEO tests passed. Checked the protected preview's
  example, canonical, title, structured data, sitemap and links. Replayed
  saved responses in the browser at 320, 390, 768 and 1440 pixels without
  additional purchases. Checked charts, accessibility and two-page print output.

## SEO improvement checklist

Updated November 15, 2026. Work through these steps in order and update the
checkboxes as each item is completed. **Steps 1 and 2 are live and verified. Step 3 Search Console collection is
complete; basic GA4 tracking is live as of November 16; inquiry conversion measurement remains pending.
The Step 4 Google Profile and Booking articles are published with reference
graphics and downloads. All three service-page updates are also published; three article revisions remain.**
Trevor approved these releases on November 15, 2026. Article rewrites,
consolidation, content removal, and unrelated settings remain separate work.

Google’s current SEO Starter Guide, Search Essentials, and relevant spam policies
were reviewed before the Lead Response page work. Use the
[working checklist](docs/seo-working-standard-2026-11-15.md) for the next revisions.

### November 15 repository checkpoint

- [x] Complete and verify Steps 1 and 2 on the live site and WordPress backend.
- [x] Complete Step 3 Search Console collection and save the content baseline.
- [x] Complete Step 4 preparation: five researched article replacements,
  exact field comparisons, reading preview, and the separate Google Profile
  service-page proposal.
- [x] Save the completed work and review artifacts in the Git repository.

Trevor requested this checkpoint and a Vercel rebuild on November 15. The
remaining three article replacements remain **review-only and unpublished**
while he reads them. The subsequently approved Google Profile and Booking
articles and the Google Profile service-page update are published separately; see their release records below. Basic GA4 tracking is now live; see [the November 16 setup record](docs/analytics-2026-11-16/README.md). The remaining publication checkboxes
and Steps 5–7 below are intentionally still open.

Details: [SEO audit and page recommendations](docs/seo-audit-2026-11-15.md)
and [export data and HTTP evidence](docs/seo-evidence-2026-11-15.json).

### Preparation completed

- [x] Review the three Search Console exports, public pages, and WordPress integration.
- [x] Add `/checkup` to the local sitemap and footer, correct its social metadata,
  and preserve editorial article links while normalizing legacy destinations.
- [x] Pass the production build, lint, five SEO tests, and ten existing worksheet/email tests.

### Step 1 Deploy and verify the technical fixes

- [x] Get Trevor's approval to deploy the prepared public-site changes.
- [x] Review the diff, rerun the relevant checks if anything has changed, then
  deploy. A push to `main` triggers Vercel production deployment.
- [x] Verify the live sitemap includes `/checkup` and all current articles;
  check the footer link, metadata, preserved article links, redirects, and 404s.
  The tested November 15 sitemap contains 26 URLs; future counts depend on the CMS.
- [x] Record the deployment date and commit: **November 15, 2026**, technical
  release [`bfb5141`](https://github.com/triggsmt67-cmd/truepath-consultant/commit/bfb51413836decd4c325e289fdaafdb7e1ec6104),
  Vercel deployment `dpl_6EvMnsVvU3HT474zD6rjoemQif36` (**READY**, Next.js;
  build approximately 19 seconds).

Live verification passed: 26 sitemap pages and 26 distinct internal anchor
paths; canonical tags, metadata, crawl directives, preserved CMS links, nine
representative redirects, expected 404s, and disabled email previews. The new
footer link opens the worksheet correctly in the browser. The WordPress API
still returns all 19 published articles. Build, lint, five SEO tests, and ten
mocked worksheet/email tests passed; no real email was sent. The deployment's
available error/fatal log scan returned no entries. No external log drains are
configured, so this is a release check rather than continuous monitoring.

### Step 2 Clean up the WordPress frontend

- [x] Inspect the redirect rule/plugin/server configuration and prepare the
  exact changes for approval before modifying live settings.
- [x] After approval, retire the irrelevant admin frontend and stop exposing
  unnecessary archive links and broken backend sitemap destinations. Retain
  the backend's existing HTTP `noindex, nofollow` policy.
  Send actual legacy articles directly to their matching public articles;
  let nonexistent archives return appropriate 404/410 responses.
- [x] Verify GraphQL, REST reads, images, login, the authenticated dashboard,
  an existing draft preview, and the public site. Keep APIs accessible and
  retain the existing publishing and hourly revalidation configuration.

**Applied November 15, 2026, with Trevor's approval.** The
[Step 2 cleanup and release record](docs/wordpress-cleanup-proposal/README.md)
contains the before/after `.htaccess`, installed helper and minimal 404 template,
the Yoast sitemap setting change, and rollback instructions. The two existing
Hostinger must-use plugins and six regular active plugins were preserved.

Verification passed: **46 backend checks**, including all 19 published article
redirects and public destinations; direct archive/feed/sitemap 404s; crawlable
robots.txt without the admin sitemap; GraphQL and REST reads; login, media,
and tracking parameters. The five SEO tests also passed against the public
site, covering all 26 sitemap pages and 26 internal paths. Chrome verified
the saved XML sitemap switch is off, the REST switch remains on, and an
existing signed-in draft preview renders. Hostinger's cache was cleared only
for `admin.truepath406.com` to remove cached old redirects and robots output.
See [HTTP verification evidence](docs/wordpress-cleanup-proposal/live-verification-2026-11-15.json).

Rollback copy: `/Users/trevorriggs/.codex/backups/truepath-wordpress-2026-11-15/htaccess-before.txt`.
The reviewed baseline is also retained in the cleanup folder. No article was
edited, deleted, or published for testing; a full new-publication/revalidation
cycle was not exercised. Search Console submissions remain unchanged.

Correction to the original audit: the admin homepage already sends an HTTP
`noindex, nofollow` header, despite its conflicting HTML `index, follow` tag.
The earlier claim that it was indexable missed that HTTP header. The confirmed
redirect source is the custom block in `.htaccess`, not Yoast's redirect manager.

### Step 3 Gather missing Search Console details and a content baseline

- [x] Obtain the exact URLs for the two redirect errors, duplicate/canonical
  cases, discovered-but-not-indexed pages, and seven noindex exclusions.
- [x] Inspect the three discovered final URLs and two old duplicate URLs.
  Record Google's selected canonical or N/A and distinguish recorded index data
  from live HTTP checks. `/work` now reports unknown in Inspection, despite the
  older discovered-page list.
- [x] Save three-month and 28-day search performance, canonical content inventory,
  and available backlink information before consolidation.
- [ ] Add GA4 and qualified inquiry measurements later. **Deferred by Trevor;
  unavailable, not zero.** No GA4 setup is included in this step.

[Step 3 baseline, exact URLs, and evidence](docs/search-console-baseline-2026-11-15/README.md)
records 8 clicks/982 impressions over August 14–November 13 and 1 click/228
impressions over October 17–November 13. All seven noindex examples are backend
URLs. Four old error/duplicate examples now reach the correct articles through
three redirects; shortening those chains remains a technical follow-up.
No content, indexing requests, or Search Console submissions were changed.

### Step 4 Correct the priority articles

- [x] Prepare revisions for review: fix the booking-rate formula and unsupported
  response-time claims in **Home Service Booking**, and update the outdated
  posting advice and ranking claims in **Inactive Google Profile**.
- [x] Prepare removal of the editing instruction from **Why Digital Marketing Fails Early**;
  verify source claims in **Estimate Follow-Up** and **Reviews Process**, and
  reconcile conflicting follow-up advice in the proposed drafts.

The [Step 4 review package](docs/step-four-article-review-2026-11-15/README.md)
contains five full replacements, research/source notes, current/proposed fields,
corrected summaries and FAQs, and the frontend release status.
[Open the reading preview](docs/step-four-article-review-2026-11-15/review.html).
The companion Google Profile service-page update is approved and published. It uses exact-page Search Console queries to improve the local offer, metadata, H1, review scope, example, and FAQs.
[Service-page release and search baseline](docs/google-profile-service-2026-11-15/README.md).
Verified live: updated local title/H1, ten matching FAQs/schema, indexability,
working review-form controls, and all five SEO checks. Google accepted a fresh
indexing request. Reassess search outcomes after recrawl and four to six weeks.
**Google Profile article approved and published November 15.** Trevor reviewed
the owner-friendly rewrite and authorized a colorful website planning map and
WordPress publication. The map includes 30 numbered example pages, a text
equivalent, PNG/CSV downloads, and optional image-and-credit markup. The
frontend now uses the WordPress article title.
[Google Profile article and map release record](docs/google-profile-map-2026-11-15/README.md).
Live verification passed: revised title/body, four FAQs and schema, all four
downloads, and five SEO checks across 26 sitemap pages and 29 internal paths.
The Booking article was then authorized for full completion and publication:
[Booking guide and inquiry-map release record](docs/booking-guide-2026-11-15/README.md).
It now includes a reconciled 30-inquiry example, five outcome groups, a reference
graphic, blank and filled CSV worksheets, and five corrected FAQs.
Live verification passed: article metadata, body, five FAQs/schema, all five
resource files, and five SEO checks across 26 sitemap pages and 33 internal paths.
The remaining three article revisions are unapplied.

- [x] Publish the approved Google Profile article and its matching summary/FAQ
  fields with the reference map.
- [x] Research, rewrite, illustrate, and publish the Booking article and its
  corrected formula, summaries, FAQs, and worksheet downloads.
- [x] Improve and publish the Google Profile service page using its exact-page
  Search Console queries; verify content, metadata, links, schema, and inquiry controls.
- [ ] Get approval for the remaining three article revisions before publication;
  verify their text, metadata, links, and schema.

### Lead Response and Follow-Up service page

Trevor authorized full revision and publication using the current Google SEO
and generative AI guidance. The exact-page Search Console baseline is 82
impressions and zero clicks; only two brand-like query rows are visible.
The revision explains inquiry ownership, next action, due time, and backups,
with a handoff map and blank worksheet.
[Release, research, resources, and verification](docs/lead-response-service-2026-11-15/README.md).

- [x] Publish and verify the lead response service-page revision and downloads.

Live verification passed: ten matching FAQs/schema, three downloads, desktop
and mobile layout, inquiry-form controls, and five SEO checks across 26 sitemap
pages and 36 internal paths. Google accepted the indexing request. Ranking and
inquiry outcomes remain to be assessed after recrawl and a comparable period.

### Website Strategy and Builds service page

Trevor requested a shorter, distinct page after noticing repeated service-page
layouts. The revision uses the exact-page Search Console query “conversion
focused web design missoula,” an editorial repair/restructure/rebuild guide,
a custom decision map, and six compact questions. Main copy is 829 words,
down from 1,418; length is an editorial choice, not a ranking target.
Future service-page revisions should follow the buyer’s decision rather than
a fixed section sequence, FAQ count, or word count. Shared branding can stay.
[Baseline, redesign decisions, sources, and release checks](docs/website-builds-service-2026-11-15/README.md).

- [x] Publish and verify the Website Strategy and Builds page and decision map.

Live verification passed: six matching expandable FAQs/schema, two map downloads,
form controls, desktop/tablet/mobile layouts, and five SEO checks across 26
sitemap pages and 38 internal paths. Google accepted the indexing request.
Ranking and qualified-inquiry gains remain unmeasured.

### Step 5 Consolidate the overlapping AI search articles

- [ ] Correct and strengthen **AI Search Visibility** as the proposed destination,
  using current guidance and a documented example. Review the baseline from Step 3.
- [ ] Get approval before retiring **Digital Inversion** and transferring its
  useful material into the revised destination.
- [ ] Add a relevant permanent redirect, update internal links and sitemap
  inclusion, and verify one final indexable article remains. Do not consolidate
  into a destination that still contains the same unsupported claims.

### Step 6 Improve supporting content and proof

- [ ] Substantiate portfolio/homepage percentage improvements with dates,
  baselines, metric definitions, and owner-approved evidence, or prepare narrower
  claims for approval. Keep visible claims and structured data consistent.
- [ ] Review the remaining article recommendations in the audit, starting with
  the Montana marketing-decisions, attention, and dated tactics articles.
- [x] Added a dedicated `/privacy-policy` page on November 17, 2026 covering
  inquiries, optional Checkup email delivery, Google Analytics, hosting, and privacy
  requests. Linked from the footer and forms and included in the sitemap. See
  `docs/privacy-policy-2026-11-17.md` for release verification.
- [ ] Keep useful service pages and the worksheet; do not delete or noindex
  pages just to reduce Search Console exclusion counts.

### Step 7 Follow up in Search Console and measure results

November 15 follow-up: **Validation started** for Redirect error (2 URLs),
Duplicate without user-selected canonical (1), and Google chose a different
canonical (1). Google has not yet passed these repairs. All eight canonical
articles from the crawled/unindexed report were individually inspected:
successful fetch, indexing allowed, correct canonical, still unindexed.
Insights, Work, and the Local SEO guide remain discovered/unindexed with no
crawl recorded. [Per-page findings and validation evidence](docs/search-console-validation-2026-11-15/README.md).

The next editorial priorities include public drafting notes in Profit Leak and
Why Marketing Fails Early, a literal source-link placeholder in the phone-leak
article, and unsupported claims in Reviews and Thin Service Pages. These are
documented findings, not completed content repairs. Expected redirects,
intentional backend noindex, and legitimate removed-resource 404s were preserved.

- [ ] After Step 1, check the canonical public sitemap submission and inspect
  important final URLs; request indexing where appropriate. Do not wait for all
  editorial work to finish before checking the deployed technical fixes.
- [ ] After approved backend cleanup, remove the obsolete admin sitemap
  submission. The redundant `www` submission is optional cleanup.
- [x] Submit validation for the confirmed repaired redirect/canonical categories.
  All three started November 15; passing remains pending. Leave
  expected redirects, obsolete resources, and intentional 404s alone.
- [x] Individually inspect the 11 important crawled/discovered article and page
  URLs and record separate editorial/technical follow-up recommendations.
- [ ] Recheck after Google recrawls, then review visibility and qualified
  inquiries over roughly four to six weeks. Record results and the next priority here.

### Step 8 Businesses in ChatGPT service and owner guide

- [x] Research the November 10 OpenAI beta using current policies, operational
  setup help, terms, launch coverage, and YouTube. Record feature limits and
  separate third-party predictions from supported capabilities.
- [x] Research keywords using a U.S. seven-day Google Trends comparison,
  rising related queries, search-result language and this site's Search Console
  baseline. Assign commercial profile-setup intent to the service and Business
  Hub/claim intent to the guide. [Keyword research and exact tags](docs/businesses-in-chatgpt-2026-11-15/KEYWORDS.md).
- [x] Create the service page and a WordPress guide, an original readiness map,
  a correctly sized article cover, and a reusable blank business fact sheet.
  Use an eligibility-first offer, owner-approved facts and a labeled fictional
  appliance-repair example. No OpenAI affiliation or ranking promises.
- [x] Publish and verify both live pages, current metadata and canonical URLs,
  all 28 sitemap pages and 43 internal paths, the downloads, and the existing
  inquiry route. Correct the article overlay's confirmed horizontal-scroll
  issue and verify the live phone, tablet and desktop widths. WordPress remains
  editable and its public content API is healthy. Content release `f03be9c`;
  layout follow-up `1b950c4`.
- [ ] After crawl/data collection, review the two exact pages' queries and
  inquiries. Current Search Console `chatgpt` query filter has no reported
  impressions through November 13; this is not a market-demand estimate.

[Research, publication package and verification record](docs/businesses-in-chatgpt-2026-11-15/README.md).

November 15 follow-up: the approved early-readiness opinion section is published
and verified on the live Business Hub article. The local article and publication
record are synchronized. The section explains potential preparation benefits;
it does not claim an established early-adopter ranking boost.

Deployment, live WordPress settings, domain/DNS changes, content removal, and
major architectural changes require approval under the audit brief. Checking
off preparation does not authorize these actions.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Styling | Tailwind CSS v4 (CSS-first config) |
| Typography | Inter + Newsreader (next/font) |
| CMS | Headless WordPress via WPGraphQL |
| Deployment | Vercel |

## Architecture

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout, fonts, global schema
│   ├── insights/
│   │   ├── page.tsx          # Blog listing (Intelligence Feed)
│   │   └── [slug]/page.tsx   # Individual blog posts
│   ├── services/             # Service pages
│   ├── work/                 # Case studies
│   ├── sitemap.ts            # Dynamic XML sitemap
│   └── robots.ts             # Robots.txt generation
├── components/
│   ├── Header.tsx            # Navbar with pill navigation
│   ├── Footer.tsx            # Site footer
│   ├── Button.tsx            # Reusable CTA button
│   ├── DrawerButton.tsx      # Lead capture drawer trigger
│   ├── LeadDrawer.tsx        # Slide-out contact form
│   ├── LeadFlowAnimation.tsx # Animated lead flow visualization
│   └── ScrollImage.tsx       # Scroll-aware image component
├── context/                  # React context providers
└── lib/
    └── wordpress.ts          # WPGraphQL client, types, queries
```

## Headless WordPress Integration

Blog content is fetched at build time from the WordPress GraphQL endpoint at `admin.truepath406.com/graphql`.

### Data Flow

```
WordPress (ACF + Gutenberg) → WPGraphQL → Next.js SSG → Vercel CDN
```

### ACF "AI Overviews" Field Group

Each blog post can include an **AI Overviews** custom field group with three properties:

| ACF Field | Purpose | Rendering |
|---|---|---|
| `ai_quick_answer` | Prose TLDR summary | ⚡ Quick Answer card below hero image |
| `ai_takeaways` | Bullet-point key claims | ✎ Key Takeaways list below Quick Answer |
| `ai_faqs` | Q&A pairs (Q:/A: delimited) | FAQ cards at article bottom |

All three are conditionally rendered — posts without ACF data show no empty sections.

### Content Normalization

The `cleanHtmlContent` utility performs render-time transformations:
- Strips WordPress "more-link" artifacts
- Normalizes legacy `truepath406.com` and `truepathdigital.com` links to the
  canonical `https://truepath406.com` host
- Remaps `/blog/` paths to `/insights/` for URL consistency

## AI Search Optimization

Blog posts output **5 structured data blocks** for maximum AI crawler visibility:

| Schema Type | Purpose |
|---|---|
| `BlogPosting` | Article metadata, author, dates, `abstract` from takeaways |
| `FAQPage` | Structured Q&A pairs for Google AI Overviews and People Also Ask |
| `BreadcrumbList` | Navigation hierarchy (Home → Insights → Article) |
| `SpeakableSpecification` | Targets Quick Answer + Takeaways for voice assistants |
| `ProfessionalService` | Business entity (from root layout) |

### Semantic HTML Attributes

```html
<main data-ai-content="article" data-ai-slug="post-slug">
  <div data-ai-speakable="quick-answer">...</div>
  <div data-ai-speakable="takeaways">...</div>
  <div data-ai-main-content="true">...</div>
</main>
```

## Environment Variables

Create a `.env.local` file with:

```bash
WORDPRESS_API_URL=https://admin.truepath406.com
CONTACT_EMAIL_TO=trevor@truepath406.com
```

`WORDPRESS_API_URL` is server-only and may be either the WordPress base URL or
the full `/graphql` endpoint. The production default above is used when the
variable is not set.

The canonical contact email is **trevor@truepath406.com**. The shared footer,
email links, business/contact schema, public contact resource, and contact-form
recipient use this address. `CONTACT_EMAIL_TO` is server-only and defaults to
that address. The local configuration and `.env.example` match it.
Recipient routing for both the homepage and review drawer is checked with
`node --test scripts/test-contact-email.mjs` using mocked sends.

## November 15 stopping point

- [x] Both ChatGPT pages are live with the approved early-preparation perspective. The service-page follow-up passed lint/build and live content, metadata, canonical and phone-layout checks. See the linked publication record for evidence.
- [x] Stop the local project dev server for the night and save the work to Git. Production remains online.
- Next session: work through the documented public editing artifacts and unsupported claims in the older articles, then continue the prepared article corrections. Search Console’s three repair validations remain started; indexing/ranking outcomes are still pending. GA4 remains deferred.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

Deployed via Vercel with automatic builds on push to `main`. WordPress images are served through Next.js Image Optimization via the `remotePatterns` config in `next.config.ts`.

## Bing and IndexNow — November 16, 2026

Bing accepted the canonical sitemap and reports Success with 28 URLs discovered.
IndexNow is installed and automatically checks the live site after successful
production deployments and daily for WordPress changes. Its verified run received
HTTP 200 for 28 canonical URLs; the next run restored its history and sent zero
duplicate notifications. Bing's IndexNow screen confirms all 28 submissions.

[Setup, exact evidence, remaining Bing issues and maintenance](docs/bing-indexnow-2026-11-16/README.md).
The new ChatGPT guide still has an unresolved stored Bing Blocked status despite
a passing live test; re-indexing was requested. The ten-page Bing scan is queued.
Neither submission receipt nor live indexability proves indexing or AI citations.
