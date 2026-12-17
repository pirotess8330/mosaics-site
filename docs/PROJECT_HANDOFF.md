# Gilded Gem Mosaics website — infrastructure handoff

Status: IMPLEMENTED/LOCALLY TESTED, not approved or published. Dedicated local checkout `/workspace/gilded-gem-mosaics-website`; remote repository not created or bound. The separate private game repository is unchanged. Canonical intended origin is https://gildedgemmosaics.velvetandpixel.com/.

Node24 / Astro7.4.5 / TypeScript. Reused existing VP static architecture and exact-inventory/manual Pages convention. No extra runtime/hosting service, CI screenshot job, framework or generated artwork. Marketing HQ owns the complete visual design. Private routing screens are integration documentation, not a homepage proposal.

Reserved routes: home,gameplay,worlds,gallery,press,privacy,support. Central route/content approval controls and per-route metadata slots; canonical,OpenGraph,Twitter,WebSite schema and favicon infrastructure. No invented social asset URL; image tags await registered approved media. Press image links use shared asset IDs; PDF directory reserved, no placeholder PDF. Final privacy/support content is absent pending confirmation.

Availability: configurable prelaunch/released state, immutable applicationId com.velvetandpixel.cursedgemmosaics; known Play URL is not release evidence. Verified public destination/date/HTTP200 required for released display; official shared Play badge reused. Synthetic tests exercise both states without marking the game released. All content/publication flags false. Production emits no pending pages, empty sitemap and disallow robots. Manual launch check intentionally rejects this candidate.

Existing shared media library extended with one media-only entry under stable cursed-gem-mosaics key. Canonical icon URL already anonymously verified200,image/png;512x512,483066bytes,SHA25646999811c6d657bcd510fb6b00e01fd8f17e336eaa8a4dd496cf086a4e4ea994. Existing images/URLs preserved;no copies of shared studio/Play/service artwork. Filtered manifest,URL list andusage documentation staged in the central repository;not claimed live. Offline filtered snapshot is derived from that same source,not a second authority. New website destination registered awaiting-publication;existing verified studio app page remains fallback.

Portfolio audit: current visible names/metadata alreadyGilded; legacy internal slug/routes intentionally preserved. Banner visiblyCursed and remains a specific MarketingHQ replacement dependency. Current central copy30correctedto75using current game handoff;historical0.64media clearly labeled. Existing privacy text has chapel/window terminology and no-purchase-server claims inconsistent with current game handoff;requires GameCodex/Marketing reconciliation,no unilateral policy rewrite.

Validation: Astro16files zero diagnostics;review7routes,production0pending pages;root and retained-base build/static checks pass.28private route/viewport cases360/390/768/1440 and4automated accessibility scans pass. Actual Gothic review server all9theme selection/upright/URL/persistence checks pass.187centralmedia bytes/signatures/hashes/sharedreferences and private exporter/security checks pass; Mosaics remains media-only/unregistered for campaign export. No emails or Play changes.

External status: requested hostname did not resolve;HTTPSnotverified. Existing studio privacy and approved icon endpoints returnanonymousHTTPS200. New remote website repository,Pages source/customdomain,DNS,certificate and EnforceHTTPSsetup remain pending confirmation/approval;no external setup was changed.

Next: MarketingHQ design/source and replacement portfolio banner;approved branded wordmark/social/current captures/pressfiles;GameCodex-reviewed privacy/support/app contact;repository/Pages/DNS/HTTPSconfiguration;exact approved inventory and explicit owner publication authorization. See README for integration and publication steps. Do not publicize the unverified new domain in outreach.


## Premium website first review — December 16

Owner supplied https://github.com/pirotess8330/mosaics-site and authorized implementation of Marketing HQ’s premium direction. Existing local infrastructure and immutable game identifiers were reused. Current phase: bounded design review; public publication and release availability remain unapproved. Canonical intended domain remains https://gildedgemmosaics.velvetandpixel.com/. Source is maintained on review/premium-exhibition.

Implemented live gold title/tagline and responsive hero structure (separate floral master still missing), three authentic world compositions, real seven-finish Moonlit Dragon comparison, compact accessible menu, prelaunch availability, canonical studio branding and noindex metadata. No theme selector, fake wishlist, registration, purchase or trailer actions. Shared availability, routes and media contracts remain canonical. Core stack remains Node24/Astro7.4.5/TypeScript, static CSS/JavaScript, GitHub Pages production workflow; no backend, analytics or new runtime service. Owner-private Sites snapshot is only a phone-accessible design review host, not another application architecture.

Ten source originals were verified against the supplied manifest SHA256/dimensions, then20 responsive WebP derivatives generated without distorting or replacing artwork. Original masters are unchanged in Drive and private local source storage. Review-only game derivatives are not committed to the public repository. Actual studio PNG source matches canonical central manifest SHA256; supplied SVG master preserves the same lockup proportions.

Local validation:20Astro files zero diagnostics; review production-gate tests and base-path build/tests pass; production emits zero unapproved pages. Browser checks at360/390/768/1024/1440 pass35finish swaps, keyboard selection, responsive navigation and focus return, no overflow/runtime errors, and zero reported Axe violations. Actual desktop/mobile captures exist. See docs/PREMIUM_REVIEW.md for exact supplied filenames and dependencies. These tests do not approve the incomplete hero or final launch policy content.

Next milestone: obtain Marketing’s separate text-free purple-lily/gold-vine hero master, integrate its desktop/mobile production composition, and obtain owner visual approval of this first-pass scope before building the rest of the homepage. App release, billing, Android changes, email and promotional sending are outside this assignment.

Portfolio summary: unreleased art-directed game website using authentic renderer artwork, a lightweight accessible material comparison, responsive exhibition layouts and verified availability controls. Not publicly launched.


### First review delivery

Source abbeb45 is saved in the owner-supplied repository on review/premium-exhibition; main retains the infrastructure baseline. Owner-private preview version1 deployed successfully from snapshot b4e569acce1674b45f1992d3b25ef5a0bea6faa9. Six-page PDF and two continuous desktop/mobile captures plus the derivative manifest were uploaded individually to the existing marketing structure and verified against Drive byte counts/SHA256/owner-only permissions. No existing source media was replaced. Public site, domain/DNS, app release and install controls remain unapproved. Shared Availability is reused for the future official Google Play badge, not a parallel release CTA implementation. The separate text-free floral hero is still missing; actual preview explicitly discloses it. This is a reviewable partial first pass, not a finished or visually accepted floral homepage.


Final review source1386c1955c37f6a9efde6a552b6e6a126085cfc6 reuses the canonical Availability component. Owner-private snapshot9cacb61bb773345a1ecef5a3f2030baf76319999 deployed successfully as version2. The same four review Drive files were refreshed in place, preserving IDs/owner-only sharing and reverified hashes. Final390/1440 checks pass14finish changes and zero reported Axe violations. Production build/tests reconfirm zero unapproved public pages. No unapproved hero art was substituted.


## Approved decorative media implementation — December 17
All eight supplied decorative masters verified and integrated into the existing review/premium-exhibition implementation. Left/right florals remain independent responsive layers over mosaic background. Correct supplied title, ornamental dividers/footer/button with live accessible link text; one shared arch for Botanical/Victorian/Vampiric using unchanged authentic images. Existing seven-renderer finish comparison and keyboard behavior preserved; control thumbnails are now actual exports rather than simulated CSS finishes. Publication approval false, prelaunch Coming Soon, no trailer/install or production deployment. Decorative source hashes/dimensions/derivatives in src/data/decorative-media.json. Owner visual execution review remains required before remaining homepage sections/publication.

Validation: Astro 22 files zero errors/warnings; review, production and retained /mosaics-review/ base builds/tests pass; production emits zero unapproved pages. Five browser widths 360/390/768/1024/1440, 35 authentic finish swaps, keyboard controls, mobile dialog/focus, no overflow/runtime errors and zero reported Axe violations. Six-page actual desktop/mobile visual review: https://drive.google.com/file/d/1tRyR5SdWz4lQy1uvt8eu9_376FY7_65d/view. Original source media and earlier review files preserved. No public deployment.


## Mobile hero composition and interactive review — December 17
Owner requested removal of the detached lower floral area/empty mobile space. Phone hero now follows its content height with 34/32px top/bottom padding, flowers independently positioned alongside the upper message, and no reserved lower floral panel. Desktop/worlds/finish interactions retained. Existing owner-only Sites review is being refreshed from the current Astro review build; public launch and release approvals remain false. Astro check and review/production build/test pass. Managed preview relay/browser tooling unavailable this turn; no claim of a fresh browser visual acceptance. Prior five-width renderer/menu/Axe checks apply to the unchanged interaction implementation.

Private interactive preview deployed successfully: https://gilded-gem-mosaics-design-review.mightycoil1.chatgpt.site ; owner-only access retained, version appgprj_6b22514b94d881918fe299c5f5ff6e76~appgver_341e9b159b84819186de19d60df4421d, deployment appgdep_6b23926d532081918ffb046a04ffe785. Source 3686c512f94f89c8af340edb5eda4499dd437545; static review snapshot f2029c99d509d69c9b68a98de9faf6951fdbdcb0. No public launch or availability changes.


## Follow-up mobile flower visibility correction
Owner screenshot showed the negative horizontal offsets clipped the approved floral arrangements. Replaced negative offsets with 6px insets and scaled both full, undistorted layers to 22vw (maximum110px), alongside the supporting copy and above the exploration button. Title and desktop composition preserved. No separate lower artwork panel or fixed mobile hero height. Review only; production/release gates retained.


## Mobile floral title composition — rendered correction
The previous small arrangements beside the availability controls were rejected. Repositioned complete arrangements as larger upper-corner title framing (30vw, 150px maximum, positive6px insets), with the wordmark at68% width and supporting copy/controls below the flowers. No detached lower panel. Actual390px browser capture inspected; existing menu/finish/Axe suite passes. Added geometry regressions requiring full flowers inside the viewport, above supporting copy and a compact phone hero. Unrelated desktop/worlds/media and Coming Soon/publication gates retained.


## Mobile menu destination repair
Reproduced owner report with actual menu-link clicks: Worlds hash changed but the section remained671px below the viewport because dialog close returned focus to the top Menu control. Mobile links now close the modal, release scroll locking, then focus and scroll the selected section in the next frame. Close/Escape still returns focus to the menu trigger using preventScroll. Hash/history, native desktop anchors, publication and release gates remain intact. Browser regression now clicks all Game/Worlds/Gem finishes links and checks hash, actual target position, dialog closure and target focus rather than just opening/closing the menu.
