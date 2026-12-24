# Telegram artwork

The three 1600 × 640 layouts use the original 3D scene from bank.js (the generic BANK sign is illustrative), Natural Earth geography through world-atlas and case-level source metadata. The bank render is embedded as a transparent PNG data URI. type.json contains metrics and renamed Latin font subsets from the Space Grotesk and IBM Plex Mono fontsource packages. Their licenses are included here.

Wrangler bundles the precompiled resvg WebAssembly module. The worker renders in memory with no remote images, no public URLs for drafts and no paid image service. The worker renders one layout per draft and sends one photo to each intended chat. It uses the figures layout for coverage and comparisons, the globe for service watch and other multi-country items, and the bank illustration otherwise. Replying to a bot photo with `/image` rotates through the three designs. Each variant keeps the original headline, evidence, tweet text and expiry in the same chat. Telegram can recompress the photo.

Run npm run check before deploying. The offline tests use a compiled copy of the identical WebAssembly module and mocked Telegram responses.
