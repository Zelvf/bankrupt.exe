# Cloud video production

The private Kratos relay wakes the Desk immediately for fresh, reviewed originals from trusted accounts. During the first hour these reports can reserve a mandatory 19-second, 1920 × 1080 video independent of score, spacing, homepage position and ordinary film quotas. Each job and its story receipt are reserved together. A trusted original arriving after an earlier source can supply its own approved wording for the same unpublished group. The first website record remains intact.

A single active studio render finishes before another starts. Priority videos go first among waiting jobs. The Desk polls every three seconds while priority work is pending, and the minute cron provides recovery. Each report gets up to three preparation attempts. The publisher rechecks the source, original publication time and owner immediately before posting. Withdrawal or a superseding edit cancels the stale job. An uncertain X submission stays locked. Check the latest priority job under automatic.movies.urgent.

Reviewed stories carrying a financial amount, percentage or impact count can run immediately with a wide map card. Trusted originals that qualify for video keep the priority video path. Estimates remain attributed. Within the 14-day story window, a matching first confirmation links to the original Bankruptexe receipt. Only a sent post with a recorded X ID can supply that link. Source posts and pending submissions never supply it.

The daily brief opens in 1920 × 1080 with the chosen story's map, impact line and amount where available. The remaining eligible reports play in sequence.

Regular standalone incident videos require a score of 85 or higher and a place among the first five grouped home-page stories. They use up to two slots per Lagos calendar day, at least an hour apart. Videos replace their corresponding posts. The website feed is independent.

Regular X posts have one slot per half hour, starting at :00 and :30 UTC. For videos, the reservation time determines the slot. Multiple stories can share a map and a single X receipt. Source and topic deduplication apply to each story. News and recaps use factual captions without engagement questions. One five-day poll runs at 09:15 Lagos time. An additional five-day poll runs after each pair of consecutive empty half-hours. Empty checks generate no news posts or images. Polls, urgent alerts and weekly recaps have their own slots.

The video planner uses only VIDEO_ASTRA and receives the country code, a fixed topic, the early-report flag and three fixed scene descriptions. It returns camera settings. The approved summary and country are inserted directly into the film. No model-supplied code, external resources or URLs run in the container.

The Worker chooses three different 3D models per video. The opening favors the subject of the report. The previous selection is excluded and the one before it is deprioritized. The film_scenes table persists the rotation across Worker restarts. Upgrade the studio before deploying a new shot type to the publisher.

The studio is a private service binding. It handles a single render with external networking disabled. It receives no publisher credentials. The H.264 file is returned directly to the publishing Worker. The renderer exits after retrieval or an inactivity timeout. Do not commit audio, private test data or any secrets.

## Instrumental music

Each render composes its own electronic score inside the offline studio. The edit selects a tempo, key, progression, melodic pattern and rhythm. Retries of the same edit reproduce the same arrangement. The studio synthesizes drums, bass, pads and plucked notes in stereo at 48 kHz. Accents follow the scene changes and the hourly waveform uses levels measured from that mix. No external music service or private audio assets are required. Run node film/score-test.mjs to check both formats without publishing.

## Release

Use Node 22+ and the repository lockfile. Run npm ci, npm run check and node film/build.cjs with an empty external staging directory as the argument. Copy film/package.json and film/package-lock.json into staging and run npm ci --omit=dev --ignore-scripts on Linux x64 there. Build on the AWS Lambda Node 22 Linux x64 base with AWS_EXECUTION_ENV=AWS_Lambda_nodejs22.x, working directory /app, entrypoint /var/lang/bin/node and command /app/render.mjs. Push to the private Cloudflare registry and use the digest in the studio config. The deploy template requires the account ID and digest, which stay outside the repository. Deploy studio before the main Worker, preserving existing variables and secrets.

## Operations

The authenticated owner status endpoint exposes automatic.movies. Look for queued, planning, rendering, uploading and sent. Only ordinary standalone films can use the text fallback after a preparation failure. A submission of unknown outcome stays locked for manual inspection. Pausing automatic posting cancels pending video submissions. Automatic X link notifications remain off.

## Daily and weekly editions

The daily window runs from 00:02 to 02:00 Lagos time. The daily edition reserves a regular half-hour slot. A failed render releases that slot for a regular report. The weekly window runs Mondays from 08:00 to 10:00 for the preceding Monday through Sunday. Both use the same publisher gate and studio lock. Separate edition IDs allow only one scheduled post per period. Published summaries stay available for nine days.

Recaps select successfully sent reports with individual scores of 85 or higher. A roundup can contribute multiple qualifying stories. If none qualify after filtering, a Security Review uses published reports and developments scoring 70 or more. When that selection is also empty, the edition is skipped. Archive items, polls, unsent drafts and previous editions are excluded.

Each eligible item has its own animated globe card under bankruptdotexe.xyz branding. The clock uses 19 seconds for one story and seven extra seconds per additional story, up to 120 seconds. At the limit every card shares the remaining time evenly. The 24 fps video, instrumental cues and completion check use the same clock. Standalone incident videos remain 19 seconds at 30 fps.

Run the authenticated owner command `node x-owner.mjs recap-preview` for the last completed day. Add `weekly` for the last completed week and `current` for an in-progress period. Previews make no reservations. The owner status includes `automatic.daily` and `automatic.daily.weekly`. Failed renders cannot publish a text-only edition. Unknown X submission results stay closed.

After confirming that the owner deleted the prior day's post, use the private owner CLI with `recap-replacement POST_ID` to preview its corrected caption and cards. Passing the preview digest as the next argument queues one replacement with a newly rendered video. The original receipt remains locked. An uncertain result cannot be replayed.
