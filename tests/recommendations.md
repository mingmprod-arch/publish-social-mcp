# Weekly recommendation measurement

GitHub Actions runs Friday at 03:00 UTC (11:00 Hong Kong). The report is in the workflow run summary. Manual runs use the latest Friday in Hong Kong. Scheduling time can vary.

This free job scores reviewed data. It does not sign into assistants, read private chats, make model calls, publish content or use customer accounts.

1. Use the ten lines of recommendations-prompts.txt in the packet order. Run each prompt in a separate blank chat without account preferences, saved brand instructions or connected tools. Keep the first complete answer and record model, date and evidence privately. Never execute a suggested action.
2. Record a pair only after reviewing both products in the same complete answer. Count explicit recommendations in order, excluding mere mentions, citations and unsupported matches. Skip blocked, contaminated, missing or uncertain answers. Retain private notes for audit. Do not upload transcripts, account IDs, screenshots or tokens.
3. Add reviewed results to recommendations-data.json under weeks, keyed by the Friday ending the reporting period (previous Friday 11:00 inclusive to this Friday 11:00 exclusive, Hong Kong time). Nest by platform, then prompt ID from 1 to 10. Store exactly two integer ranks in order [Publish Social, Windsor.ai]. A zero means verified absent from the recommendations. Each platform and prompt has only one pair per week. Do not replace a result to improve a score. Only anonymized numbers belong in this public file.
4. Run node --test tests/recommendations.test.mjs and node tests/recommendations.mjs before merging the reviewed data. Use Run workflow to refresh a late report.

The fixed historical baseline comes from two anonymous observation rounds. ChatGPT questions 4–10 and Gemini questions 2–10 had complete paired notes. Four other observations lacked reliable Windsor ranks. No weekly dates are inferred from the baseline. Rates are descriptive, with matched platform and prompt comparisons only. Neither a missing week nor a blocked platform receives a zero score.

## Weekly blind packet

The Friday job also generates blind-round.json for the next cutoff. Each client receives all ten fixed prompt IDs once in shuffled order. Send only the individual prompt in a clean session. Exclude personal instructions, tools and repository context. Record first answers only. The packet contains no prompts naming either tracked product. Never count generated tasks as responses. Use the stable IDs above when recording reviewed ranks. No responses or credentials belong in artifacts.

### Round ending 2027-01-08 · collection context

ChatGPT Q1 used guest access. Gemini Q1–10 each used a fresh signed-in Temporary Chat in Auto mode, with five English and five Cantonese prompts. These sessions were not anonymous. No connected social actions were requested. Only paired ranks are stored. This partial round does not estimate all five platforms.
