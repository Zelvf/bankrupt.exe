# Bankrupt.exe 2.0 verification

The Worker test uses an isolated snapshot and simulated OpenAI responses. It checks bank filtering, invalid dates and limits, index scoring, ledger totals, cross-origin rejection, absent key behavior and per-IP throttling. It makes no paid model request. The earlier release notes below describe their original configurations.

# Bankrupt.exe intelligence verification · 24 December 2026 UTC

The release uses a shared server-side incident snapshot and the historical archive. Workers Paid was active when deployed. No separate subscription, model binding or paid API was added. Worker usage remains metered under the account plan.

- Local scheduled imports saved the latest distinct alerts and event groups in SQLite. Love FM Belize coverage matched the existing Belize Bank incident. Greater Belize Media was intermittently unavailable and now retries every 15 minutes.
- Controlled tests cover alias matching, explicit repeat attacks, different groups and types, nine non-English headline examples, SEC Item 1.05 selection, currency and record extraction, and global and regional warning thresholds.
- The custom domain, workers.dev endpoint and local preview returned identical production HTML, CSS and JavaScript. Desktop and mobile checks compared bell contents with the server IDs. The title and contract were preserved.

The release is a rule-based monitoring system. Publisher coverage, false matches and missing events remain possible. The 2025–26 backfill is selective.

# Bankrupt.exe verification · 24 December 2026 UTC

The HTML, JavaScript and CSS files of the local preview, custom domain and workers.dev endpoint matched byte for byte. The preview reads the public feed. The name and contract address were tested with the Clipboard API.

Desktop and mobile tests covered the three unique alerts, bank-only filters, inline models and direct marker selection. Test stories about Zenith Bank merged into a single new incident. The news overview selects the most recent publication in each group. A real follow-up from GBHackers News linked to the existing Crédit Mutuel Arkéa incident.

The data includes 21 selected bank events from 2025–2026 in backfill.json. Older coverage remains selective. Supplemental Google News search returned HTTP 503 during testing. The Worker backs off for 15 minutes after a search failure and keeps checking direct publishers. The 15-second page poll runs in visible tabs. No push notifications are sent to closed tabs.

Run node orbit-test.cjs against the preview or set URL to the public site. The test checks the name, address, bell, history, model controls, scrubber playback, terrain, satellite, fullscreen and financial impact panel. Use node scope-test.cjs for the controlled bank classification test.

# Bankrupt.exe verification · 23 December 2026 UTC

Production URL https://bankocalypse.opensa.workers.dev

The published JavaScript matched the local release bundle. Tested in Chromium via Playwright using desktop Chrome and reduced motion. Browser tests generate screenshots in tests. The following checks passed.

- 390, 768, 1366 and 1920 CSS pixels. Document width matched each viewport. No horizontal page scrolling.
- Signals, Terrain and Satellite rendered. Pointer picks selected Libya and India. Keyboard rotation, Enter, country search, Maldives selection and World reset worked. The initial Enter handling issue was fixed and retested.
- Default 1,495 incidents. All time 3,449. A single inclusive day, 23 December 2026, filtered to US government returned two rows. The CSV had two data records. Empty search and recovery, ranked chart drill-down, linked-report mode, incident pagination, source links, social timestamps, offline reload and reconnection passed.
- An earlier partial import retained 25 links when BleepingComputer RSS failed. A repeat added none. BleepingComputer coverage now uses its public Bluesky posts. The live source list and error state are in /api.

## Matrix release

- The production build rendered the green interface with 1,495 selected events at the four test widths. A follow-up fixed hidden icon glyphs under the narrow mobile breakpoint.
- A bank selection opened the model. Rotating it produced a different rendered image. The building is an interactive illustration with a dynamic nameplate. It does not reconstruct an actual branch.
- A browser test intercepted /api on the released interface with controlled test data. Two different publisher links for the same incident generated one Nigeria marker and two references. Selecting that marker opened the 3D bank, which remained open during refresh. No test items were stored on the production service.
- The classification test passed aliases, tracking parameters, exact headline duplicates, follow-up coverage, a separate repeat attack, unknown location, prevention article and hypothetical attack cases. The captured feed linked alternate coverage of Ivanti, Yazio and Nestlé without increasing those incident counts. The total increased by 11 automatically classified incidents.
- The scheduler is configured for every minute. Visible clients poll every 15 seconds. The provider can delay publication and scheduling, so this is not an instantaneous delivery guarantee.

## Unattended imports

Observed two completed production scheduled jobs on 23 December. No manual import endpoint was used. See tests/feed.json for the captured run history.

| Finished UTC | Entries processed | New URLs | Stored URLs | Failed sources |
|---|---:|---:|---:|---:|
| 21:46:58.666 | 75 | 49 | 74 | 0 |
| 21:50:39.248 | 75 | 0 | 74 | 0 |

These runs preceded the final frontend release. The final importer also collapses repeated social URLs before writing. Actual schedule delivery may vary. No newly published story was observed in this interval. In a separate local replay, a real Redis headline withheld from the first response appeared once after polling, even with duplicate input. The open report stayed open. This verifies client behavior only.

## Coverage and limitations

- Historical coverage is selective. The main archive spans 2000–2024 with selected references in 1988, 1999 and 2025. There is a large gap before the December 2026 snapshot. Unknown starts, partial date precision and missing impact fields limit analysis. Financial and record totals are not exhaustively extracted.
- Feed headlines reach News automatically. Eligible incidents are grouped and mapped automatically. Editorial corrections and confirmed retractions are maintained separately. New unreviewed summaries use broad templates. URL matching alone cannot establish event identity. Counts and CSV exclude ungrouped headlines. The social view is limited to one publisher. Post time is used where no article timestamp exists.
- The AI subset covers explicitly labeled examples. Archive AI involvement has not been systematically reviewed. Time series blend archival occurrence dates with publication dates. Comparisons are withheld where coverage differs. One country can have many reports and one report can mention several countries.
- Globe locations are approximate. Terrain uses shaded relief on a spherical mesh. Country zoom is approximate for island groups and overseas territories. The selected outline is highlighted without a dedicated animated tracing effect. Browser fallback uses country lists. Testing used emulated viewport sizes, not physical touch devices. No full accessibility, security or load audit was performed.
- No paid service was enabled. Usage quotas, external source availability and redistribution terms apply. EuRepoC data is restricted to noncommercial use with attribution.

## Final release check

Cloudflare release c02cb066-f7e0-4076-b295-d9995b849d34 deployed with a once-per-minute trigger. Production tests found all six toolbar icons visible at 390, 768, 1366 and 1920 pixels. The controlled two-source test, keyboard and map picks, bank rendering and rotation, inclusive date and CSV checks, 40 linked report check, offline reload and recovery passed. These checks used the released browser code. The duplicate test substituted a controlled feed only in its isolated browser context.

## Main globe bank markers

Release 9ec6da85-86eb-4faa-ab89-a04611c19982. The direct-test.cjs production check found 15 bank icons on the initial hemisphere at 1366 and 390 pixels. Clicking or tapping Bangladesh and France opened their 3D models without a filter change. Switching Bangladesh reports worked and the popup caption was absent. Local tests confirmed ordinary country selection on the Libya and India dots.

## Cloudflare sync · 24 December 2026 UTC

The local application was rebuilt from the source for release fa85d311-313b-4419-af94-38bc6163fb9b. All 11 public assets matched Cloudflare byte for byte. The local preview returned the same 74 reports as the live endpoint during testing. At 1366 and 390 pixels, checks passed for the Bankrupt.exe name, bank navigation icon, contract address copy, three notifications and direct opening of 3D bank models.

## Bank-only overview and notifications · 24 December 2026 UTC

Cloudflare release 518b6f35-63d1-4c08-b176-cccf97095d5d and localhost both showed 30 incidents across 20 countries in the default period. The bell showed the same three distinct bank events, including two dated archive records. At desktop and mobile sizes the test checked resets, non-bank searches, a legacy URL parameter, returning from the broader incident list and opening a 3D report. Controlled browser-only inputs added a single bank incident from two articles. University, hospital, food bank, software supplier and bank-account headlines did not add globe incidents or alerts. The feed itself and other tabs retain multi-industry data. Classification is heuristic and can miss or misclassify ambiguous future stories.
