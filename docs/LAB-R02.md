# Laboratory R02

Redesign of /lab and /en/lab. Professional routes remain unchanged.
- No generic station selector: clear project stories, previewed working demonstrations, familiar action labels and a read-only PC Health script as featured utility. The design uses dark navy and blue, with a Gamer Zone for the original pixel art game (title not yet announced).
- All UI examples are fictional/illustrative. Project descriptions use high-level publicly appropriate scopes, no client names, customer details, repository URLs, or internal credentials.
- PC Health 0.1 is a one-shot Python 3.10+ utility, Windows and Linux only. CPU deltas, used physical memory and used system-volume percentage. It never sends data, enumerates processes, touches user files or installs background services.
- Optional JSON stdout contains schema + three percentages. Browser import reads the selected file locally, memory-only, with 8 KB limit and bounded numeric fields. No storage or requests. Additional fields are discarded.
- Demo game is an independent web puzzle, not an APK or copy of the private game. Assistant routes rules only, no actual AI or connectors. Intranet requests are fictional and client-side, not production authentication.
- Suggested manual Windows smoke test before publishing: inspect script, run `py -3 pc-health.py`, then `py -3 pc-health.py --json | Set-Content -Encoding utf8 report.json`, import report in web preview, verify three resource metrics. No admin and no network required. Linux smoke test and Windows routing unit test do not substitute for native Windows validation.
- The portfolio repository is public. Only publish public-safe source and content; independent demos do not expose the private game or other project repositories.

## Assistant exhibit R03
The public concept describes the independent modular assistant MVP (29 automated core tests) without naming or linking its repository. Four fictional scenarios simulate routine/calendar, a Slack request into a work plan, external-query permission and text dictation. No assistant model, actual Slack/calendar integration, microphone, paid API, external request or storage is active in this web demo. Real integrations are pending configuration.
