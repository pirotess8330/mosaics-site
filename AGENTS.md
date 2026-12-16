# Gilded Gem Mosaics website boundaries

Work only on the standalone website infrastructure unless the owner authorizes adjacent changes. Marketing HQ owns the public homepage and full visual design. Do not create a competing homepage, generic promotional graphics, new game art or speculative gameplay copy.

Use the existing VP Astro/Node24 static-site and manual GitHub Pages conventions. Keep stable product key cursed-gem-mosaics and Android package com.velvetandpixel.cursedgemmosaics. Never change the private game, purchase IDs or signing. The canonical intended origin is https://gildedgemmosaics.velvetandpixel.com/; it is not live merely because configured here.

Public marketing media is authoritative in the main VP email-media manifest. Refresh the filtered metadata snapshot using scripts/sync-media.mjs and retain all historical public paths. Do not duplicate shared artwork or expose Drive links/private source inventories. Promote only approved media; create no replacement banner while Marketing supplies it.

Keep publication approval false until explicitly authorized. Pending pages have no production output; no public policy placeholders. Do not infer app release from a known package URL. Released presentation requires explicit verified public Play evidence. Never invent prices, ratings, support email, release dates or privacy/compliance claims.

Maintain docs/PROJECT_HANDOFF.md and docs/RELEASE_ROADMAP.md. Run npm run check, review build/test and production build/test locally; check retained base-path support. Batch changes and use existing check/manual-deploy patterns without unnecessary CI or dependencies. No outreach or automatic sends.
