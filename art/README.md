# Telegram artwork

The three 1600 × 640 layouts use the original 3D scene from bank.js (the generic BANK sign is illustrative), Natural Earth geography through world-atlas and case-level source metadata. The bank render is embedded as a transparent PNG data URI. type.json contains metrics and renamed Latin font subsets from the Space Grotesk and IBM Plex Mono fontsource packages. Their licenses are included here.

Wrangler bundles the precompiled resvg WebAssembly module. The worker renders in memory with no remote images, no public URLs for drafts and no paid image service. Telegram receives three photos in one album and can recompress them.

Run npm run check before deploying. The offline tests use a compiled copy of the identical WebAssembly module and mocked Telegram responses.
