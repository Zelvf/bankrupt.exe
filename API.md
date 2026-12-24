# Bankrupt.exe incident API

[View three recent bank incidents](https://bankruptdotexe.xyz/api/v1/incidents?limit=3)

```sh
curl 'https://bankruptdotexe.xyz/api/v1/incidents?country=IN&since=2025-01-01&limit=10'
```

The public endpoint accepts GET requests without a key and allows cross-origin reads. It returns grouped bank incidents from the processed feed. The separate historical archive on the globe is excluded. The feed includes selected older reports. Coverage varies by publisher and country.

| Optional parameter | Meaning |
| --- | --- |
| country | Two-letter country code, case insensitive. A multi-country incident matches any affected country. |
| since | Inclusive first report date in UTC, YYYY-MM-DD. |
| limit | Integer from 1 to 100, default 50. |

The response includes version, snapshot creation time (`created`), the worldwide activity `index`, the matching `total` before the limit and an `incidents` array ordered by first report, newest first. Each incident includes an id, institution, countries, category, first_report, reported_group (null if unknown), source_urls and confidence when available. First report refers to the earliest linked publication available in this dataset. Follow-up articles can change a record. Keep the incident ID when updating your copy and check the original sources before citing claims.

The index covers seven days across the feed regardless of query filters. Its four factors award 4 points per incident (up to 40), 5 per country (up to 25), 5 per disruption, ransomware, theft or destruction incident (up to 20) and 5 per incident with a quantified amount or positive record count (up to 15). The bands are Minimal (0–20), Guarded (21–40), Elevated (41–60), Severe (61–80) and Critical (81–100). This is an editorial measure of reporting activity. Differences in reporting can change the score independently of actual risk.

The service allows 60 reads per IP per minute. Poll once a minute or less often. HTTP 400 indicates an invalid filter, 405 an unsupported method, 429 a rate limit and 503 a missing snapshot. Back off on errors. Original reporting and third-party data remain subject to their respective licenses.
