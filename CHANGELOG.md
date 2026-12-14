# Changelog

## 0.5.7 — 2026.12.15

- Review-card titles now state an evidence-bounded judgment instead of repeating the event, with the concrete event opening the body. Judgment labels, mechanism wording, and direction criteria are plainer; prompts ask for a neutral stance but an explicit call when the evidence warrants it, and name AI the way the output language normally does.

## 0.5.6 — 2026.12.15

- Long reviews now give four short progress checkpoints: after the local count, before four-domain reading, after the structured report is written, and before export.
- Code-mode users can add `--progress` to `melete-digest.mjs` to print local source counts and digest stages to the tool log; this adds no model call.

## 0.5.5 — 2026.12.10

- Add Korean to offline HTML reports and the 16-method library.
- Reuse unchanged DSH session summaries in a local cache, with sensitive strings removed before writing.

## 0.5.4

- Discover Melete in eight languages and use the same four-mirror framework across the four editions.
- On DSH and Antigravity, the standalone Skill can suggest the matching plugin after your review.
- Review a calendar year or a custom range. In January and February, review the previous year with a separate year-to-date note.
- Read local PNGs and a standalone HTML report on supported hosts. Keep the rule version, source, and coverage visible in the report.
