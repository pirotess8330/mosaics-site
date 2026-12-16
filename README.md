# Gilded Gem Mosaics — website infrastructure

Current phase: owner-private premium website design review on the existing infrastructure. Marketing HQ’s supplied references remain the creative authority. The public website has not been published.

Node24, Astro7.4.5, TypeScript and the existing VP static/manual GitHub Pages workflow. `npm ci --ignore-scripts`; `npm run check`; `npm run build`; `npm test`. Use `npm run dev` for the plain private integration screen. No backend, account system, analytics, forms or additional hosting service.

## Routing and content integration

Intended origin: https://gildedgemmosaics.velvetandpixel.com/ . Reserved routes: `/`, `/gameplay/`, `/worlds/`, `/gallery/`, `/press/`, `/privacy/`, `/support/`. Purchase help may use `/support/#purchases` without a duplicate page. These are private technical integration routes, not approved marketing pages or legal policies.

`src/data/routes.json` owns route identities, final titles/descriptions and content approval. `src/data/site.config.json` owns public identity, canonical origin, publication/release state, destinations, support and approved media IDs. `src/layouts/Document.astro` provides SEO/canonical/social/structured-data plumbing and a review-document shell; Marketing may replace its visual shell while preserving those contracts. `src/components/MarketingContent.astro` is an explicit delivery slot, not a proposed homepage. Its guard rejects accidental approval before delivery. Replace it with the supplied compositions and consume the shared Availability and PressDownloads components.

Review mode shows seven technical routing screens with noindex and no promotional artwork. Production emits **zero pending pages**; robots disallow indexing and the sitemap remains empty until approved content/publication. No final policy placeholders are published. After Marketing delivery, approve actual route content and metadata explicitly; no route or application-ID rename is required.

## Availability

Stable product key: `cursed-gem-mosaics`; Android package: `com.velvetandpixel.cursedgemmosaics`. The owner-approved display name is **Gilded Gem Mosaics**.

`availability.state` defaults to `prelaunch`: no install link or Play badge. A future `released` configuration requires a verified HTTP200 public listing record, matching final URL/package, and verification date. Known package URL is not proof of release. The released component uses the existing official shared Play badge unchanged. Tests use synthetic verification fixtures; they do not certify a public release.

## Assets and press

- Website sources: `src/assets/branding/`; public game derivatives: `public/assets/game/`; approved flattened promotional derivatives: `public/assets/marketing/`.
- Press destination: `/press/`; future approved PDF/fact-sheet downloads: `public/press/downloads/`. No empty PDF or invented press content is provided.
- Email-compatible images remain under the main VP convention: `https://velvetandpixel.com/email-media/products/cursed-gem-mosaics/`. The filtered manifest, `asset-urls-v1.txt` and `USAGE-v1.txt` are staged in the existing central repository, not claimed live here.
- Reused verified icon: https://velvetandpixel.com/email-media/products/cursed-gem-mosaics/ggm-app-icon-v1.png . No icon redraw or copy of shared wordmark/Play/services assets.
- `src/data/shared-media-manifest.json` is a filtered offline snapshot of the existing central registry. Refresh with `node scripts/sync-media.mjs /path/to/canonical/manifest.json`. No network calls/private-source synchronization during builds.
- `media.hero`, `wordmark`, `socialImage` remain null until approved resources arrive. Open Graph image tags are omitted rather than inventing a URL. The real icon can serve as favicon; no placeholder social art is generated.
- Press images can reference approved shared asset IDs in `press.downloadAssetIds`; absent entries produce no download links. Approved PDF documents should be supplied at their reserved versioned paths with actual MIME/bytes/hash recorded before linking; none exists yet.

## Privacy and support dependencies

The existing studio policy at https://velvetandpixel.com/privacy/cursed-gem-mosaics/ returns200 but needs technical/legal reconciliation: its chapel/window terminology and no-purchase-server statement differ from the current Mosaics handoff. It is a reference, not copied or certified as the new site's final policy. `/privacy/` awaits approved app-specific content.

A dedicated support address is unconfirmed. The existing published policy's studio address velvetandpixel@gmail.com is retained only as a labeled fallback; do not invent an outreach mailbox. Final support wording, app contact and policy acceptance are required before launch.

## Publication and domain setup — pending owner approval

No remote website repository was found in the repository audit; the private game repository is a separate project and is not modified. This standalone checkout is prepared locally. Confirm/create the website repository before configuring Pages. Do not point the new website at the private game's deployment.

Reuse GitHub Actions Pages, the existing Node24 checks and one manual launch workflow. Source pushes only validate; they do not deploy. Before publication: accept Marketing's designs/copy/assets; reconcile privacy/support; confirm repository; set route approval/publication flags; regenerate the exact inventory with `node scripts/refresh-inventory.mjs`; record its reviewed SHA in launch-approval.json and obtain explicit owner publication authorization. The launch check verifies actual file hashes and required content; changing one flag is insufficient.

DNS is not configured/verified in this pass. When authorized, configure `gildedgemmosaics` as a CNAME to the verified Pages host for the confirmed repository/account (existing VP convention pirotess8330.github.io), set the identical custom domain in repository Pages settings, wait for the certificate and enable Enforce HTTPS. The CNAME file here is preparation, not proof of DNS or certificate provisioning. Verify all final routes, asset/PDF URLs, metadata, MIME and anonymous HTTPS access after approved deployment.

See docs/PROJECT_HANDOFF.md, docs/RELEASE_ROADMAP.md and docs/PORTFOLIO_AUDIT.md for readiness, source evidence and remaining dependencies. Do not publish the new website or promote its URL in campaigns until verified live.


## Premium implementation review

Repository confirmed by owner: https://github.com/pirotess8330/mosaics-site. `src/components/exhibition/` implements the bounded first visual review on the existing root review route; all public route approval and release gates remain false. `src/data/exhibition.ts` owns a single look and the world/finish configuration. The actual renderer exports and their versioned derivative checksums are in `src/data/preview-media.json`. Unapproved game derivatives stay out of public Git history; the private review snapshot includes the verified local copies.

`npm run test:browser` runs the existing Playwright/Axe dependencies against `QA_ORIGIN` and saves requested desktop/mobile captures in `QA_OUTPUT`. No extra runtime dependency is introduced. Existing check/build/static tests remain primary CI; production still excludes all unapproved routes. See docs/PREMIUM_REVIEW.md before treating the hero as final: the separate text-free purple-lily background has not been delivered.
