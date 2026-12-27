# Bankrupt.exe

[Open Bankrupt.exe](https://bankruptdotexe.xyz) · [Release history](https://github.com/Zelvf/bankrupt.exe/releases)

An interactive globe of publicly reported attacks targeting banks. The Three.js frontend, Cloudflare Worker, SQLite-backed Durable Object and source adapters live in this repository.

## Telegram draft delivery

The scheduled job sends new editorial drafts to the paired private Telegram chat and, when paired, the Bankrupt group. Manual submissions to X require confirmation. Scheduled publishing uses the separate owner switch described below. Any current member of the paired Bankrupt group can submit text or a photo with `/tweet` and approve a group preview, including their own. Private previews require the owner. Previews expire within ten minutes. X posting uses account credits. The bot accepts no commands that change the recipient and exposes no webhook. Other users starting the bot cannot subscribe.

The TELEGRAM_DRAFTS Worker secret holds the bot credential, bot username, verified positive private chat ID and pairing timestamp in milliseconds. Pair using a random one-time message from the intended chat, verify the bot identity and match the sender to the chat. Keep the secret outside Git. Delete this secret to stop deliveries. Revoke the credential through BotFather if compromised.

To pair Bankrupt, the private chat owner must add the bot to the group. Run the authenticated owner command node x-owner.mjs pair-bankrupt within an hour. The Worker checks the invitation, exact bot and group, four-member count and send permissions. Only one group can be bound. Its ID is held in the Durable Object, never in public settings. Removing the bot from the group stops group delivery.

Automatic X posts do not send link notifications to either paired Telegram chat. The original activation timestamp keeps legacy alerts and drafts from replaying. Telegram commands, manual posting confirmations and editorial deliveries remain independent.

Delivery IDs are claimed before sending. Only explicit rate limits and rejected button formats permit a retry. An ambiguous response is marked for manual inspection. The authenticated owner preview shows the latest delivery status. Paid broadcasts are disabled.

### Verified incidents on the globe and Telegram

The Worker runs every minute. It staggers regional feeds, bank press rooms, financial authorities, exchange notices and SEC checks. Individual sources run at different intervals. The direct document reader accepts HTTPS only from listed publishers, rejects redirects and bounds download size. It extracts relevant text from selected PDFs using the Workers AI binding. Scanned documents, missing dates, a blocked publisher or a short RSS window can still limit coverage.

Every five minutes the Desk compares recently edited institution names and public coverage with mapped cases and aliases. A follow-up search can use a scheduled GNews slot every half hour. A second slot is available when other investigations are clear. Searches rotate through unmatched names with a six-hour cooldown. Only the institution name and search terms go to GNews. The authenticated owner status shows the last check under `coverage.gaps` and the past day of targeted searches under `gnews.gaps`. A search hint never verifies an incident.

A rotating English query includes insurers, payments, brokerages, investment firms and exchanges. Newly identified non-bank cases require two screened direct articles from distinct publishers, evidence of the same sector, country and incident category, and the usual time and title checks. These cases are included in the financial map and excluded from bank-only views. The map update itself does not trigger a second X post.

GNews uses 960 scheduled slots and a hard application ceiling of 1,000 requests per UTC day. Bootstrap checks and urgent backup searches use spare capacity. A rotating search looks back 24 hours every 15 minutes. Each six-hour cycle also runs the multilingual seven-day searches. Four overlapping blocks sweep the older part of the last 30 days over each UTC day. Remaining investigation slots look for additional reporting on individual banks or fetch more pages. Large result sets, indexing delays and API throttling can leave gaps. Google News RSS is a fallback for deployments without a GNews key.

The live queue processes up to four articles per tick, freshest first. GPT-5.4 mini extracts and translates source evidence, then a separate pass checks the assessment, draft, attribution and whether the report contains a new disclosure. These reviews use the same OpenAI account as video planning. Cloudflare still converts PDFs to text. Recovery results retain their original publication dates. Validated, recent single-source reports may generate a private **EARLY SIGNAL** in both paired Telegram destinations. These notes have no publishing button, stay off the globe and are suppressed after confirmation. A fresh verified alert includes a copyable draft, sources, a case link and an image when available. A first disclosure can be fresh even when the attack predates it. Old discoveries stay off the alert queue.

The normal public threshold is two distinct publishers with different headlines, the same category, institution and country, compatible dates and reports within 72 hours. Known wire credits count together. A directly monitored bank website can qualify alone when its domain and bank match the allowlist and the report explicitly describes an incident at that bank. A sector-wide event needs two reports identifying the regulator and the affected country. The system keeps these reports together without inventing bank names. The site can still misclassify complex events or syndicated reporting.

The daily audit compares unmatched evidence against published sources, aliases, dates and countries. It retains counts and records held or rejected outcomes without storing full source text in diagnostics. Each minute the normal matcher checks for fresh corroboration. After repeated failures the source monitor backs off, schedules alternate searches and sends one warning per outage to each paired destination. A failed direct route stays marked unhealthy even when an alternate search works. A failure of the entire Worker would need an external uptime monitor. The owner status includes coverage, latest route checks and delivery states. Run `node coverage-test.mjs` for isolated verification of both alert levels, retries, age limits and evidence handling.

An active read-only X monitor can also supply a direct bank disclosure via the private ResearchRelay binding. The sender uses x-evidence.mjs with a dedicated author filter, an original post, a positive AI classification and explicit language about an attack against the bank. Neither an arbitrary X post nor a service precaution can pass alone. Other matching X leads may appear as a clearly labeled private source button. The sender forwards only the validated disclosure category, monitored handle, timestamp, existing editorial metadata and post ID. The public event links to the original statement without republishing its text. No X access is started, extended or funded by the website.

The SQLite transaction reconciles evidence and writes the public snapshot and one delivery record per new verified incident. A 14-day match window groups compatible follow-ups. Separate explicit attack dates prevent merging. Entity aliases, shared reporting, differing categories and very similar incidents can still produce classification errors. Existing bank history is retained with its original assessments. The delivery ledger prevents old cases and previously sent alerts from being replayed. New verified incidents use the same stable ID in the globe, public API, notifications and paired Telegram chats. Copy draft includes only the English post. The other buttons open evidence and the incident. Run node verification-test.mjs to exercise this flow without external services.

## Private X monitoring · approval required

[Owner inbox](https://bankruptdotexe.xyz/api/x/preview) · [Operation and cost controls](X-MONITOR.md)

Kratos runs as a separate read-only monitor. It screens new X leads over the private service binding to the main Worker and sends selected alerts to the paired Telegram chats. Its X read allowance and X credentials are independent of the publisher. Model usage shares the video account.

Kratos retains explicit country codes for screened financial reports before discarding the original post. Reports without a named institution appear as amber markers for 24 hours. A single report can appear in several affected countries and still has one source link. These markers do not create confirmed cases, loss amounts, office locations or national threat alerts. Older entries can use the country mentioned in the edited summary.

After three consecutive iThome RSS failures the collector probes the feed every 15 minutes until it recovers. Chinese banking and payment searches can run through the existing GNews backup quota. Only a successful RSS check clears the feed warning.

## X drafts, reporting and insights

The general editorial outbox stays in preview mode. The existing minute importer compares bank-only snapshots, suppresses old stories and duplicate coverage, and prepares text drafts for first reports and material changes. It also prepares daily reporting figures, available forecasts, volume alerts and package-version updates. Opening a draft never calls X. Source links and incident links are for review and are separate from the proposed text. Graphics can be downloaded from the associated incident in the globe.

The owner connects the project's OAuth 2.0 confidential web app using PKCE. The registered callback is `https://bankruptdotexe.xyz/api/x/callback`. Supply `X_CLIENT_ID`, `X_CLIENT_SECRET` and a unique 32-byte random hex `X_OWNER_KEY` as Cloudflare Worker secrets. Keep all credentials outside Git. The owner CLI reads a private file named by `X_OWNER_KEY_FILE`. Run `node x-owner.mjs connect` to start a one-use loopback authorization page, or `node x-owner.mjs status` to inspect the queue. Confirm the correct X identity before authorizing. Rotate the secret and reconnect if access is compromised. Changing the owner key invalidates browser previews.

The authorized browser can view `/api/x/preview` for 30 days. This is a read-only view with no publishing routes. Unsent drafts expire after 30 days. No existing incident archive is queued on first run. The private OAuth grant is encrypted in Durable Object storage. Billable API reads are unnecessary for the preview. The application does not request email or DM permissions.

The scheduled publisher checks each minute. It starts disabled on a new installation. After confirming the account and authorization, use the authenticated owner CLI with `node x-owner.mjs verified-on` to enable all automatic channels or `node x-owner.mjs verified-off` to pause them. The original activation time and accounting survive deployments. Opening a preview cannot send anything.

- Verified incidents have priority. An early story from an approved outlet can run with attribution after screening. The globe retains its separate verification criteria. Updates require a specific change such as a wider disclosure or service restoration.
- Fresh publisher articles can run as 🚨 EARLY REPORT with a country flag and a direct article URL. The existing multilingual review can identify a developing security incident or an actual transfer or digital banking restriction. A separate publication-only result never counts as a verified case. The public reading list alone cannot trigger a post.
- Fresh, reviewed original incident and service reports from the trusted X list, matched banks and authenticated business or government sources trigger immediate video preparation. The first-hour route bypasses posting intervals, score thresholds, homepage rank and ordinary film quotas. The publisher waits for the attached video, protects against duplicate and withdrawn reports and honors the owner switch. See [cloud video production](film/README.md).
- In the regular queue, when an article and a social lead for the same bank are waiting, the publisher prefers the article for the initial report. It checks the prior 14 days of topic and submission records across both sources, including videos. This conservative rule can suppress a second incident at the same institution. Confirmed service restorations and changes in scope are evaluated separately. The owner status includes cumulative early article attempts and confirmed sends, including videos.
- The 30-minute publisher combines screened Kratos X reports with scored articles. Eligible Kratos items normally enter at 70. Fresh original reporting from trusted outlets, matched bank accounts and X business or government authors starts at 80, with severity tiers of 85, 90 and 95. Source identity alone cannot confirm an incident. Held claims about named institutions are listed separately in the private monitor for 24 hours. Each additional reviewed original post on the same development in that half hour adds 3 points to its ordering rating. Edits and retries count once. The rating can exceed 100 and never establishes confirmation, urgent delivery or major recap eligibility. Matching web coverage can supply the article link without creating an extra vote or a second post.
- Kratos can supply an original summary with an identifiable bank statement, national cyber alert or established publisher citation. Anonymous, disputed and unsupported leads stay private for review. The publisher never automates quote posts, replies or mentions.
- Production sets `X_DISCUSSIONS` to `daily-plus-quiet`. The publisher schedules one native poll at 09:15 Lagos time with ten minutes for retries. It also posts a poll after every pair of consecutive empty news checks. There is no daily poll cap. Each poll lasts five days. Polls have their own receipts and do not use report or film capacity. The owner switch covers all automatic posts. Automatic discussion prompts and engagement questions in news are disabled.
- Each half-hour boundary has one report slot. Each slot takes the first eligible score tier from 70 down to 1. The first empty slot stays silent and available for late evidence. Only a poll runs after the second consecutive empty check. A late story from the poll window can run at the next boundary if it is still within the one-hour freshness limit. Any intervening publication or uncertain submission resets the pair. Missed checks and paused periods never count. A scheduled daily recap can fill one report slot. Weekly recaps and alerts are extra. The reservation time determines the slot even if a video finishes later. Run `node x-day-test.mjs` to simulate a full Monday and an extended quiet period without sending anything. Set `DAY_REPORT` to a local JSON file to save its timeline.
- The editor checks new polls against prior topics and wording. A failed draft or review can use an unused editorial poll. Slot reservations survive restarts. Check `automatic.discussions` in owner status.
- Publication checks source links, incident IDs, the institution and development, wording, and Telegram preview fingerprints. Results with an uncertain delivery consume a reservation and are never automatically replayed. Other posts written outside the system are invisible to these checks. The owner inbox shows the last check and the most recent submission. Authentication or client rejection pauses publishing. Without the ongoing authorization, the original 100-attempt allowance still applies to news. There is no automatic recharge.

When the NSE India, Nasdaq Company News or Resona Bank feed is blocked, the disclosure search uses two existing English search slots per half hour. It supplements direct retries, RBI, SEC and TDnet coverage. Check `gnews.replacements` separately from direct feed health. A successful search can return zero results and cannot guarantee complete coverage. Tests use simulated API responses in `npm run check` and `npm run test:monitor`.

## Intelligence workspace · Version 3.0

Open [Workspace](https://bankruptdotexe.xyz/?view=Workspace) using the second navigation icon or press **D**. The existing globe remains the landing view.

- **My desk** saves selection filters on this browser. Watchlist matching uses saved bank, country and group labels. The catch-up panel compares the last visit with current incident IDs, confidence and source links. Clearing site storage also clears these preferences and the visit history.
- **Daily brief** captures the previous UTC day's public banking coverage on the first eligible import after midnight. SQLite holds one edition per day. Multiple publications about one incident count as one first report or one follow-up. Later coverage can change live records. TextRank selects up to three representative headlines and keeps their source numbers.
- **Network** connects named groups to historical bank reports. Open a node to investigate its source. These are reported associations, and attribution can be disputed.
- **Compare** shows first reports on a shared scale and separates losses by currency. Multi-country incidents count once in each affected country. Coverage and disclosure practices vary. Missing amounts and record counts remain unknown.
- **Reports** makes PDFs in the browser using pdf-lib. Filter by bank, country, category, watchlist and UTC date range. Totals cover the selection. The source appendix covers up to 40 recent incidents and the optional TextRank summary selects from these entries.

Select a bank marker on the globe for its exposure history, source-linked incident timeline, downloadable 1200 × 630 PNG and direct incident link. Stages reflect published wording. New bank reports highlight the affected markers for 45 seconds. Reduced-motion settings suppress count-up animations.

### Optional language model summaries

By default, the daily edition and PDF summarizer use TextRank without external inference. The existing chat configuration is independent. With a Worker secret named `VIDEO_ASTRA`, separate opt-in variables `BRIEFING_AI=on` and `REPORT_AI=on` enable billable OpenAI requests. Set only the features you intend to fund. The daily job claims its edition before a model call and keeps the local summary on failure. On-demand generation accepts up to eight distinct bank incident IDs, retrieves records server-side and shares the chat rate limit, with an additional two reports per minute per IP. Rate limits do not cap overall spend.

Run `npm run check`, `npm run test:workspace` and `npm run test:terminal` for release checks. Use `TEXT_ONLY=1 npm run test:workspace` to exercise TextRank exports. Browser tests use intercepted model requests. Build both browser bundles with `npm run build`.

## Globe and forecast models · Version 2.2

The main globe shows the provisional worldwide daily and seven-day forecasts. Click the forecast to see the data behind it. Other tabs keep the globe visible but inactive. The opening Atlantic camera pullback plays once on a normal page load and respects the device’s reduced-motion setting. Run `node intro-test.cjs` and `npm run test:terminal` for motion and interface checks.

## Daily forecasts

Open [Outlook](https://bankruptdotexe.xyz/?view=Outlook) or choose **Daily forecast** in the chat bubble. The worldwide estimate covers distinct banking incidents first reported in the feed. It cannot identify future victims or predict the time of an attack.

- The Worker uses the previous seven complete UTC days. It groups by bank incident ID and assigns each group to its earliest available publication. The baseline daily estimate divides the count by seven. The baseline seven-day projection repeats the prior weekly total, starting today.
- The Worker compares daily and weekly methods independently, using earlier publication dates to simulate forecasts on the current snapshot. Both horizons test a recent-weighted average over 14 days (three-day half-life). Daily forecasts can blend the baseline equally with four matching weekdays. Weekly forecasts can use a two-week average.
- Each comparison uses the same eligible targets and mean absolute error. Changing methods requires at least a 10% improvement over the baseline across at least 14 daily targets or four non-overlapping weekly targets. We test up to 35 days or eight weeks. The estimates are rounded separately and may differ from seven times the displayed daily value. Retrospective scores guide selection and are subject to late reports and selection bias. See the saved daily history for actual performance.
- A current snapshot, at least three distinct incidents and feed articles on at least five days are required. Publication dates are a proxy for coverage. They do not prove that every source was continuously monitored. Empty days contribute zero. Selective or delayed reporting can bias these estimates.
- Sensitivity checks separately remove the busiest and quietest days, then scale the remaining six days to seven. These scenarios carry no probability. Weekly historical comparisons use the current snapshot, so later additions and corrections may affect them. Typical error appears only with four or more eligible comparisons.
- The first eligible calculation each UTC day is saved in SQLite by the scheduled Worker or a read. A new date starts at midnight UTC. History compares the last seven saved calendar days with updated first-report counts when feed coverage exists. Historical forecasts are never backfilled.
- Forecast calculations make no model requests. Choosing **Explain forecast**, selecting the forecast prompt or asking for a forecast can trigger a metered OpenAI explanation using only aggregate figures. The server calculates the estimate itself. The existing chat rate limit applies.

Run `node forecast-test.mjs` to test the estimator, snapshot persistence and rollover using an in-memory database.

## Version 2.0

Press **A** for incident questions, **W** for the rotating War Room, **T** for recent processing runs and **Cmd/Ctrl + K** to find a bank or tool. Select a bank marker to explore a 3D model, follow the institution or ask about its reports. Watchlists are stored in the browser. The notification center shows three distinct recent banking incidents worldwide.

The globe supports signals, terrain, satellite, wireframe, heat and night views, plus historical playback. Locations are approximate and buildings are illustrative. Lines connect related places in selected records without asserting where an attacker operated. The night texture is a historical composite. Period comparisons, reported groups and financial amounts depend on coverage. Amounts use their original currencies. The return of funds in the Maharashtra case is based on [Indian Express reporting](https://indianexpress.com/article/cities/pune/bank-of-maharashtra-cyberattack-17-crore-frozen-recovered-bcci-11013732/).

See the [public API and activity index](API.md) for fields, scoring and limitations. Run `npm run check` for pipeline and Worker tests and `npm run test:terminal` for Chrome checks with simulated chat replies.

### Incident analyst

Video planning uses GPT-6.3 Astra with maximum reasoning. Kratos sends each eligible, deduplicated X post to GPT-5.4 mini for initial screening and GPT-6.2 Sol with low reasoning effort for an independent assessment. Other non-video tasks use GPT-5.4 mini with reasoning disabled. All three models use the Responses API with storage disabled. Only the video credential is used. The Worker enables inference when the Cloudflare secret `VIDEO_ASTRA` is present. Set it interactively with `npx wrangler secret put VIDEO_ASTRA`. Never include it in public assets or Git. Removing the secret disables model requests and leaves source lookup available. The scheduled importer works independently of chat.

Each model request sends the question, optional previous question and up to six server-selected records for the requested IDs to OpenAI with `store: false`. Avoid sensitive information and check answers against the linked sources. The Worker allows four requests per IP per minute. These in-memory counters reset on restart. **There is no monthly application spending cap.** Public use can incur API charges across many addresses. Provider billing and limits are managed separately.

### Visual credits

Night imagery comes from [NASA Earth Observatory, Black Marble 2016](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/). Capital coordinates are derived from [Natural Earth](https://www.naturalearthdata.com/). Selected site icons and source URLs are listed in [marks.json](marks.json). Marks belong to their respective owners. Space Grotesk and IBM Plex Mono are distributed with their licenses in the licenses directory.

## Quick start

Use Node.js 24 and npm.

```sh
git clone https://github.com/Zelvf/bankrupt.exe.git
cd bankrupt.exe
npm ci
npm run build
npm run preview
```

Open http://localhost:8832. For a development Worker with isolated storage, run `npm run dev -- --test-scheduled` and trigger the local `/__scheduled` endpoint.

## Version changes

Work on a branch and run `npm run check` before merging. Edit the root source files and rebuild the committed browser bundle in `public/app.js`. The initial public release is `v1.0.0`. Use `npm version patch` on a clean main branch for a patch release, then push the branch and tag. A Git push does not deploy Cloudflare. Production releases use an explicit `npm run deploy` from the intended revision. Restoring a code version leaves live database contents unchanged.

## Intelligence release · 24 December 2026 UTC

Cloudflare runs the importer every minute. Three additional international feeds rotate each minute. The nine regional feeds cover French, German, Spanish, Portuguese, Hindi, Arabic, Russian, Japanese and Chinese. The classifier matches a limited bank dictionary against local event terms and returns English categories with the source title intact. It has no paid model binding. SEC EDGAR rotates through six US issuers at five-minute intervals. Item 1.05 reports and amendments are listed in News. They do not independently prove that a bank was attacked.

The scheduled job builds the processed feed and stores it in the Durable Object's SQLite database. The snapshot covers the latest 5,000 retrieved links plus selected historical items. A visible tab checks for changes every 30 seconds. Its X-Intel header identifies the last snapshot, so unchanged checks can return just the update flag, chat availability and recent runs. The local preview shares production data. Offline or older feeds fall back to the browser classifier.

Comparisons use distinct first reports and historic start dates over rolling 7, 30 and 365 day periods. Coverage varies. The global alert requires at least four incidents in 48 hours and double the preceding 28-day rate, with a baseline of at least one per 48 hours. Alerts describe observed reporting volumes. They are not forecasts. The money summary includes provisional amounts by currency and excludes broad economic impact bands. Only specific record counts contribute to record totals.

Use node intelligence-test.mjs for controlled data tests and node dashboard-test.cjs for the local and live UI checks. When changing the pipeline schema, invalidate the cached snapshot and update both the client and Worker. The cron rebuilds on source changes.

## Local preview

Run `npm run preview` and open http://localhost:8832. The preview serves this build and reads the Cloudflare public feed through a local endpoint. It requires Node 24 and uses no credentials. It does not write to production. Stop it with Ctrl+C. Use `npm run dev` for a separate development database.

The header bell shows the latest three distinct bank incidents worldwide, using clearly labeled archive dates when there are fewer than three recent reports. The contract address in the top bar copies to the clipboard when clicked.

## Explore the green observatory

Hover or keyboard-focus the icons for labels. Click a bank symbol on the [main globe](https://bankocalypse.opensa.workers.dev/) to open the newest matching bank report and its 3D model. Use the Bank reports selector below the building for additional matches. Overview always shows bank attacks. The bank icon in its toolbar opens the 3D bank list. Other tabs retain cross-industry coverage and have an optional bank filter. The three building styles and monograms are illustrative. Playback visits dated bank incidents in sequence. Scrub to a date and select the event name to open its model. The report panel shows the newest article per incident, including updates. Use the bell for the three latest distinct events. Its history and sound controls expose earlier events and an optional chime for newly received reports in this tab. Drag to orbit, pinch or scroll to zoom, or use the controls below the building. Arrow keys, +, − and Home also work. Reduced motion stops the code rain.

## Bank targets

The globe, overview charts and notification center share bank-targets.mjs. The static archive uses an explicit list of bank-targeted IDs and corrections for multi-target incidents. On archive updates, check new bank targets and their country codes before inclusion. New live incidents are checked automatically against institution names and exclusion rules. This is conservative and can miss banks with unfamiliar names or an ambiguous target. The public feed remains multi-industry so the other views can still use it.

## Automatic incident mapping

The Worker persists incoming source links. The Worker groups events and the browser links them to the local archive. The dashboard uses distinct incidents by default. News keeps each article. Mint outlines indicate recent initial feed reports. Locations come from a named country or organization directory, never an arbitrary point. Use the location picker to find unlocated reports.

The importer normalizes tracking URLs, collapses repeated titles, checks aliases and groups target matches within 90 days. Explicit repeat language can start a separate event. Some legal follow-ups are linked to prior incidents. Named targets and event wording are required for automatic classification. The rules are English-language heuristics. They can miss events, combine different attacks on one target or fail to link coverage of a shared breach with different target names. Review incident.mjs when adding new organization aliases and maintain tests with node auto-test.mjs. The automated labels do not imply confirmation.

## Run

Use Node 24, npm and a current Chrome installation. From the extracted folder run `npm ci`, `npm run build` and `npm run dev`. Open the localhost URL Wrangler prints. All display assets are local. The offline snapshot loads without source credentials. Local scheduling can be exercised with `npx wrangler dev --test-scheduled` and the local /__scheduled endpoint.

For a repeatable frontend check, run `python3 -m http.server 8832 -d public` in a separate terminal. Run `npm test`, `node check.cjs`, `node replay.cjs`, `node bank-test.cjs`, `node update-test.cjs` and `node auto-test.mjs`. The tests use tests/feed.json as a captured response. Set URL to the production origin when running qa.cjs or check.cjs to exercise real endpoints. Counts in the regression checks reflect the release snapshot.

## Publish

Copy wrangler.example.jsonc to wrangler.jsonc for a separate deployment and change the Worker name. Use `npx wrangler login` for an account with Workers and SQLite Durable Objects enabled. Run `npm run deploy`. No paid subscription or external data API key is configured. Check account quotas and current usage pricing before scaling. Preserve the Desk binding, migration history and object name when updating the existing service. The once-per-minute UTC trigger runs without an open browser. Check /api for successful imports and upstream failures. Avoid redeploying on an HTTP 429 until Retry-After elapses.

## Maintenance

- worker.js reads The Record, SecurityWeek and DataBreaches RSS and BleepingComputer’s public Bluesky posts. RSS requests retry once. Social failures retain the previous snapshot and retry on the next scheduled check. Publisher titles, canonical URLs, timestamps and earlier versions are kept in SQLite. The endpoint returns up to 5,000 recently retrieved links, 24 runs and a rolling post window. Review storage growth periodically. The browser polls every 30 seconds while visible. Additional bank coverage comes from Banking Dive, Finextra, FinTech Futures, GBHackers News, Greater Belize Media, Cyber Security News, Infosecurity Magazine and The Hacker News. Google News search is supplementary and can be unavailable. Selected historical reports in backfill.json include 2025 and 2026 and link to the publisher or Google News article. Publisher availability, indexing delay and headline specificity limit coverage.
- Keep public/seed.json in its original order. stories.js uses its positions to connect references with editorial IDs. For an additional reviewed story, append its exact URL, title, ISO date, retrieval time and source to the seed, then update labels or attach the URL index to an existing group. Review secondary sources and distinguish claims from confirmed disclosures. Rebuild and retest. New targets matching incident.mjs are included automatically. The curated rows only override the default classifier.
- Correct changed classifications in stories.js. Add confirmed retractions to the withdrawn set in worker.js, remove any affected offline seed text while preserving index positions, then republish. Deleted posts roll out on the next successful social fetch. Rolling off RSS does not prove withdrawal. Remove superseded public content from local cache when necessary. Source revisions are private to the database.
- To rebuild the historical extract, download eurepoc_global_dataset_1_3.csv from https://zenodo.org/records/14965395 and run `python3 prepare.py /path/to/file.csv`. Review column order before changing versions. Check IDs for overlaps and adjust date coverage disclosures. Blank starts appear only on All time. The archive does not infer explicit AI use.
- Free text is escaped and references are limited to HTTPS. The public endpoint exposes feed data only. No visitor accounts, victim addresses or private source credentials are needed.

## Sources and rights

The adapted [EuRepoC Global Dataset of Cyber Incidents](https://zenodo.org/records/14965395) by Kerstin Zettl-Schabath and colleagues is licensed [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Only noncommercial use is covered. The extract selects fields, abbreviates descriptions, normalizes names and dates, groups sectors and preserves up to four HTTPS references. Additional material comes from the FBI, Marks & Spencer and attributed news sources. Check publisher permissions before redistribution.

Country metadata is derived from [world-countries](https://github.com/mledoze/countries) under [ODbL](https://opendatacommons.org/licenses/odbl/1-0/). The derived data is public/countries.json under the same terms. Map geometry is Natural Earth via world-atlas. [Earth image](https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg) and [relief map](https://github.com/turban/webgl-earth/blob/master/images/elev_bump_4k.jpg) are visual references with exaggerated shading. They do not show real-time conditions. Check texture rights before commercial use.


### Latest reports and early posts

The All and X posts tabs list compact headlines, labels, source links and timestamps. Selecting an X headline opens its original post and other sources on demand. In the detail view a Verified source label identifies MarioNawfal, NBCNews and WatcherGuru using an exact stream author rule or matching public oEmbed author and post URLs. This never establishes an attack or increments the incident count.

The scheduled publisher uses the existing owner switch. The Bankruptexe production deployment has ongoing billing enabled through X_PUBLICATION_ONGOING. With that setting absent, the cumulative 100-attempt stop applies. Keep deployment variables when updating Cloudflare. Billing settings on X are separate. A new Kratos summary needs a reliable byline, original editorial wording and a source time within six hours. The live Desk publishes before Telegram delivery. Screened external news includes an HTTPS article link. Both chats receive only the resulting Bankruptexe URL after X confirms a numeric post ID. Per-chat claims prevent retries after uncertain delivery. Operational alerts, long-form articles and interactive commands remain separate. Missing or unsafe drafts stay private. One source ID and one group can be claimed once across both chats. Author identity stays available for verification and website links. The publisher keeps X source IDs internally for provenance and duplicate checks. Named market-risk surveys from monitored news feeds with a specific ranking or respondent share use Market Watch. Survey findings never supply attack evidence. The renderer makes one 1600 × 640 graphic. Ordinary image upload failure allows a text-only attempt. An ambiguous post response stays locked. Do not blindly retry it.

Run `npm run check`, `npm run test:monitor` and `EMBED=1 node latest-test.cjs` before deployment. The browser check reads the public site and X frames. The publishing tests use mocked services.

### Reported incident counts

Kratos can send a screened financial attack to the website even when the report names no institution or country. The website counts the incident once, labels it Reported and links to the original source. A country mentioned as an affected market can receive an amber report marker. Unknown locations stay off the globe. An unnamed institution does not increase the target count.

The website stores these reports separately from verified cases. It groups matching evidence, applies source edits and defers to a matching case in the reviewed dataset. The website-only record cannot trigger an X post, verify a community submission or add a loss amount. Use `node reported-cases-test.mjs` and `node monitor/site-observation-test.mjs` to exercise the flow with local data.

### Repeated reporting
The automatic X publisher and Telegram /tweet previews share a 14-day check for recognizable institution and event combinations. A change in author, a new link, or an update label does not by itself turn a suspension into new information. Recovery, correction and revised scope can have separate keys. Exact source and content checks still apply. The monitor continues to collect independent evidence. Live reports group matching sources under the same story without promoting social claims to verified incidents. Posts made outside the app are not automatically imported into this history.


## Satellite globe and loss explorer

Open `/#satellite` for satellite imagery on the globe. Esri supplies the imagery and road tiles, and search queries go to Photon. Bank details use credited building photos where available and a labeled 3D illustration otherwise. Explore map opens street-scale satellite imagery. Bank cards also offer nearby Google Street View imagery when a point is known. If only a published address is available, Explore map opens an address search in Google Maps. Unlocated records offer a general area view. Coordinates in `bank-sites.json` are sourced office or building locations, including © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). A report-specific office takes priority over the parent bank, and photo positions are labeled as approximate. No street position establishes an incident location.

Open `/#finance` to group gross amounts by country or date. Amounts stay in their original currencies. Estimates are striped and itemized separately. The chart counts a case once and replaces its estimate when a documented amount becomes available. The country is the institution’s location. Report dates are labeled where the event date is unknown.

## Nari development site

Run `npm run deploy` to build once and publish the same assets to production and the Nari development URL. Use `npm run deploy:nari` to preview a change on Nari alone. Both commands run from this checkout.

The preview reads the production public feed through a private service binding. The analyst and PDF requests use the existing public handlers. Preview community requests use a separate SQLite Durable Object, a separate moderation credential and an origin-bound browser cookie. The preview has no production database or publishing credentials. The public website, alerts, incident totals and X publisher do not consume preview submissions.

## Community

Open Community beside the contract address for reports, chats, alerts and a browser profile. Report an incident opens the form directly. Individual bank popups have bank chat and report shortcuts. Incident pages use a separate discussion per incident. A viewer is a browser session with at least one visible tab seen within the last 50 seconds. One browser can be present in more than one room or bank. Presence is approximate and resets if the community object restarts. Public names are pseudonyms. Clearing the cookie loses control of your previous profile and submissions.

Blue country markers show structured community reports for 24 hours. Each browser can contribute once per bank, country and issue during the group window. Select Profile → My reports to edit or delete a contribution. Changing the institution, country or issue moves only that visitor’s contribution. A group with other contributors remains. Notes and submitted links are private and are cleared after seven days. A verified contribution awards the group's originating reporter ten reputation points. Follows create in-app alerts for new discussion messages, changes to reports and new coverage. Visitors can flag messages or remove their own messages.

A second browser can raise the report count. Only matching trusted sources can verify the issue. Automatic verification requires an exact link to a recent, independently verified data breach with the same institution and country. News and Kratos matches may appear as related coverage while an issue is under review. The reviewer can approve a matching published disclosure, corroborated story or authenticated first-party bank post in the feed. The server never visits a submitted URL. A bounded alarm rechecks pending submissions for up to 24 hours and clears private data after the review period.

Run `npm run test:community` for the local storage, access and moderation tests. Use `URL=https://bankrupt-nari-map-preview.opensa.workers.dev node community-browser.cjs` for a read-only preview check. Interactive fixtures write only on the local test instance at port 8942.

### Community moderation

Production and preview use separate SQLite objects, cookies and moderation keys. Production reads the public incident snapshot and news updates from Desk. Community submissions stay outside the incident totals and publisher.

Set `COMMUNITY_SITE=production` to manage the live site. The default is `preview`. Set `COMMUNITY_KEY_FILE` to the private JSON file containing that site's `COMMUNITY_ADMIN` secret. Keep this file outside the checkout and outside the public assets directory. Review submissions privately with `node community-owner.mjs queue`. Its output can contain private notes. Use `node community-owner.mjs verify REPORT_ID SOURCE_URL`, `node community-owner.mjs reject REPORT_ID` or `node community-owner.mjs remove MESSAGE_ID` for individual decisions. The moderator secret is never included in the browser bundle.
