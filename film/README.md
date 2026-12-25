# Cloud video production

The existing minute cron runs selection through the news publisher and advances pending work independently. Each candidate must pass the existing source, freshness, activation, owner and story checks. Only a report in the first five grouped home-page stories can claim a video slot. When a slot is due, candidates are ordered by the grouped home-page feed, newest first. Verified reporting takes priority over an X lead on the same row. One claim per rolling hour. A quiet interval never creates a backlog. Social captions and illustrations keep the early-report or market label and omit the account credit. Source IDs remain in the publication ledger and the site retains the original source links. Article captions keep the article URL. A slot replaces the normal image or text post.

The video planner uses only VIDEO_ASTRA and receives the country code, a fixed topic, the early-report flag and three fixed scene descriptions. It returns camera settings. The approved summary and country are inserted directly into the film. No model-supplied code, external resources or URLs run in the container.

The Worker chooses three different 3D models per video. The opening favors the subject of the report. The previous selection is excluded and the one before it is deprioritized. The film_scenes table persists the rotation across Worker restarts. Upgrade the studio before deploying a new shot type to the publisher.

The studio is a private service binding. It handles a single render with external networking disabled. It receives no publisher credentials. The 19-second 1080 × 1350 H.264 file is returned directly to the publishing Worker. The renderer exits after retrieval or an inactivity timeout. Do not commit audio, private test data or any secrets.

## Instrumental music

Each render composes its own electronic score inside the offline studio. The edit selects a tempo, key, progression, melodic pattern and rhythm. Retries of the same edit reproduce the same arrangement. The studio synthesizes drums, bass, pads and plucked notes in stereo at 48 kHz. Accents follow the scene changes and the hourly waveform uses levels measured from that mix. No external music service or private audio assets are required. Run node film/score-test.mjs to check both formats without publishing.

## Release

Use Node 22+ and the repository lockfile. Run npm ci, npm run check and node film/build.cjs with an empty external staging directory as the argument. Copy film/package.json and film/package-lock.json into staging and run npm ci --omit=dev --ignore-scripts on Linux x64 there. Build on the AWS Lambda Node 22 Linux x64 base with AWS_EXECUTION_ENV=AWS_Lambda_nodejs22.x, working directory /app, entrypoint /var/lang/bin/node and command /app/render.mjs. Push to the private Cloudflare registry and use the digest in the studio config. The deploy template requires the account ID and digest, which stay outside the repository. Deploy studio before the main Worker, preserving existing variables and secrets.

## Operations

The authenticated owner status endpoint exposes automatic.movies. Look for queued, planning, rendering, uploading and sent. Video preparation failures can use the text fallback. A submission of unknown outcome stays locked for manual inspection. Pausing automatic posting cancels pending video submissions. A successful X post uses the existing two Telegram receipt queues.

## Daily recap

The owner status includes automatic.daily. The ongoing Bankruptexe publisher checks at 00:02 Africa/Lagos (UTC+1) and can wait for the hourly studio until 02:00. The first edition is for the day of activation. It includes only successfully published automatic news and social reports from the preceding Lagos calendar day. The first day also uses retained, edited social summaries that were published earlier that day. It excludes private drafts, unsent items, surveys, previous recaps and discussion prompts. An empty day is skipped.

One date-keyed job reserves one long post. The caption lists financial institutions and their updates by country with up to six plain source names. It uses reviewed case summaries and attributable statements. Additional claims are grouped under the source type, which is also shown on the corresponding video cards. Run the authenticated owner command `node x-owner.mjs recap-preview` for the last completed day or append `current` for the day in progress. Neither command reserves a job. The video omits time zone labels. A 72-second 1080 × 1350 video shows a rotating globe and six cards, favoring different countries. Short days include clearly labeled context. A continuous instrumental follows the opening, six cards and closing screen without narration. The daily animation is deterministic and makes no extra planner request. It uses the same single studio as the hourly clips without using up an hourly slot. Failed renders cannot publish a text-only recap. Unknown X submission results stay closed. A successful recap uses both existing Telegram link queues.

After confirming that the owner deleted the prior day's post, use the private owner CLI with `recap-replacement POST_ID` to preview its corrected caption and cards. Passing the preview digest as the next argument queues one replacement with a newly rendered video. The original receipt remains locked. An uncertain result cannot be replayed.
