# Independent research listener

The read-only Worker runs separately from the website. Its deployment uses the existing private Cloudflare bindings, application grant and single cumulative meter. No X posting credentials are needed here. Use this directory's worker.mjs as the entry point with the existing private configuration. Run npm run test:monitor from the repository root to test against fixtures.

Live subscriptions and recent search use the same exclusions. A second guard checks the publishing account ID from the private service binding. Recovery searches the preceding four hours after a filter change and up to six hours after disconnects. It waits for search indexing and pages through split rules. Overlapping post IDs go through review only once. Reads count against the original ceiling, with a maximum recovery allocation of 100, a smaller first pass and priority for the live stream. Uncertain network results retain their reservation. The app meter can differ from provider billing.

The owner dashboard shows search state, queue size, skipped deliveries, and review totals. Related reports share one notification while distinct organizations, corrections, material updates and bank disclosures remain separate. This is best-effort coverage. Filtered out, unindexed, deleted or private posts and long or high-volume outages can leave gaps.
