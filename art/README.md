# Post artwork

## X map cards

Single and grouped X posts use the wide version 4 card with a 1600 × 800 Natural Earth map. The map and middle line describe the same lead story. Each additional story remains in the grouped caption. A single clear amount takes the largest type and keeps its qualifier. When figures conflict, the event takes its place. Each recognized country or territory for the lead gets a teardrop pin with a circular flag and a caption. A leader connects a displaced pin to its location. Dense groups use shorter labels and smaller pins. The map skips unknown codes and merges duplicates.

The renderer uses local vector paths from [HatScripts circle-flags](https://github.com/HatScripts/circle-flags) under the MIT license in `Flag-MIT.txt`. The checked-in `flags.json` covers all codes in `public/countries.json`. Rendering works offline. To regenerate the atlas after changing country coverage, run these commands from the repository root. The builder verifies the pinned archive before extracting the flag artwork.

```sh
npm pack --ignore-scripts --pack-destination /tmp circle-flags@2.8.3
node art/build-flags.mjs /tmp/circle-flags-2.8.3.tgz
```

Run the offline checks to verify flag colors, pin placement, collision handling and rendering with the Worker’s WebAssembly engine.

```sh
node art/flags-test.mjs
node art/pins-test.mjs
```

## Telegram artwork

The three 1600 × 640 layouts use the original 3D scene from bank.js (the generic BANK sign is illustrative), Natural Earth geography through world-atlas and case-level source metadata. The bank render is embedded as a transparent PNG data URI. type.json contains metrics and renamed Latin font subsets from the Space Grotesk and IBM Plex Mono fontsource packages. Their licenses are included here.

Wrangler bundles the precompiled resvg WebAssembly module. The worker renders in memory with no remote images, no public URLs for drafts and no paid image service. The worker renders one layout per draft and sends one photo to each intended chat. It uses the figures layout for coverage and comparisons, the globe for service watch and other multi-country items, and the bank illustration otherwise. Replying to a bot photo with `/image` rotates through the three designs. Each variant keeps the original headline, evidence, tweet text and expiry in the same chat. Telegram can recompress the photo.

Run npm run check before deploying. The offline tests use a compiled copy of the identical WebAssembly module and mocked Telegram responses.
