# Cloud video production

The existing minute cron runs selection through the news publisher and advances pending work independently. Each candidate must pass the existing source, freshness, activation, owner and story checks. Only a report in the first five grouped home-page stories can claim a video slot. The selective publisher ranks eligible stories with Workers AI. Scores of 85 or higher can use one of two incident video slots per Lagos calendar day, at least an hour apart. Urgent alerts go straight to X without waiting on a render. Other automatic posts share a 30-minute interval, including three-hour discussions and polls. Videos replace their corresponding posts. The website feed is independent.

Regular X posts use the most recently completed half hour, with boundaries at :00 and :30 UTC. Each eligible story in that interval gets a separate entry, with source links where available. Multiple entries share a map and a single X receipt. A single entry can use a film. Source and topic deduplication still apply to each entry. A poll, recap or critical alert can consume a slot. Expired windows are not replayed.

The video planner uses only VIDEO_ASTRA and receives the country code, a fixed topic, the early-report flag and three fixed scene descriptions. It returns camera settings. The approved summary and country are inserted directly into the film. No model-supplied code, external resources or URLs run in the container.

The Worker chooses three different 3D models per video. The opening favors the subject of the report. The previous selection is excluded and the one before it is deprioritized. The film_scenes table persists the rotation across Worker restarts. Upgrade the studio before deploying a new shot type to the publisher.

The studio is a private service binding. It handles a single render with external networking disabled. It receives no publisher credentials. The 19-second 1080 × 1350 H.264 file is returned directly to the publishing Worker. The renderer exits after retrieval or an inactivity timeout. Do not commit audio, private test data or any secrets.

## Instrumental music

Each render composes its own electronic score inside the offline studio. The edit selects a tempo, key, progression, melodic pattern and rhythm. Retries of the same edit reproduce the same arrangement. The studio synthesizes drums, bass, pads and plucked notes in stereo at 48 kHz. Accents follow the scene changes and the hourly waveform uses levels measured from that mix. No external music service or private audio assets are required. Run node film/score-test.mjs to check both formats without publishing.

## Release

Use Node 22+ and the repository lockfile. Run npm ci, npm run check and node film/build.cjs with an empty external staging directory as the argument. Copy film/package.json and film/package-lock.json into staging and run npm ci --omit=dev --ignore-scripts on Linux x64 there. Build on the AWS Lambda Node 22 Linux x64 base with AWS_EXECUTION_ENV=AWS_Lambda_nodejs22.x, working directory /app, entrypoint /var/lang/bin/node and command /app/render.mjs. Push to the private Cloudflare registry and use the digest in the studio config. The deploy template requires the account ID and digest, which stay outside the repository. Deploy studio before the main Worker, preserving existing variables and secrets.

## Operations

The authenticated owner status endpoint exposes automatic.movies. Look for queued, planning, rendering, uploading and sent. Video preparation failures can use the text fallback. A submission of unknown outcome stays locked for manual inspection. Pausing automatic posting cancels pending video submissions. Automatic X link notifications remain off.

## Daily recap

The owner status includes automatic.daily. The ongoing Bankruptexe publisher checks at 00:02 Africa/Lagos (UTC+1) and can wait for the hourly studio until 02:00. The first edition is for the day of activation. It includes only successfully published news and social reports from the preceding Lagos calendar day with an individual importance score of at least 85. Stories without a recorded score are excluded. A roundup can contribute multiple qualifying stories. It excludes private drafts, unsent items, surveys, previous recaps and discussion prompts. An empty day is skipped.

One date-keyed job reserves one long post. The caption lists financial institutions and their updates by country with up to six plain source names. It uses reviewed case summaries and attributable statements. Additional claims are grouped under the source type, which is also shown on the corresponding video cards. Run the authenticated owner command `node x-owner.mjs recap-preview` for the last completed day or append `current` for the day in progress. Neither command reserves a job. The video omits time zone labels. The 19-second recap shows the daily count and one country spotlight using the standard studio template, with deterministic camera motion and no narration. A day without a known country is skipped. There is one scheduled recap slot independent of the two incident video slots. Failed renders cannot publish a text-only recap. Unknown X submission results stay closed.

After confirming that the owner deleted the prior day's post, use the private owner CLI with `recap-replacement POST_ID` to preview its corrected caption and cards. Passing the preview digest as the next argument queues one replacement with a newly rendered video. The original receipt remains locked. An uncertain result cannot be replayed.
