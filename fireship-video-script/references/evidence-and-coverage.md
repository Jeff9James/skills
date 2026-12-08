# Evidence and coverage

Written 2026-12-08. What was and was not reviewed when this skill was built.

**Channel size at the time (from yt-dlp listing of youtube.com/@Fireship):** 823 videos on the Videos tab, 48 on the Shorts tab as listed. The listing for Shorts is probably incomplete.

**Actually read in full (transcripts):** 44 long videos and 13 Shorts, 57 in total. That is about 7% of the long videos and about 27% of the listed Shorts. The long videos were taken as every 14th item from the channel listing (newest first), the Shorts as every 3rd, so the sample spans 2017 to Dec 2026 and all main formats (Angular/Firebase tutorials, "in 100 Seconds", Code Report news videos). 18 more items were attempted and returned no transcript or timed out; they are not counted.

**Not done:** the other ~780 long videos and ~35 Shorts were not read. Visuals were checked only through two live screenshots of one video player page, not by watching frames across videos, so notes on visuals come mostly from transcript references and are low confidence. No audio delivery (pacing in seconds, tone, music) was analyzed beyond word counts.

**Method note:** YouTube blocked direct subtitle download from the server, so transcripts were read from the public transcript panel in a browser. Transcripts are auto-generated, so names and words can be wrong.

**Testing done (skill-creator):** drafted, wrote 3 test prompts each (`evals/evals.json`), ran one test prompt inline per skill (`*-workspace/iteration-1/`). Not done: with-skill vs baseline subagent runs, graded assertions, the review viewer, and the description-optimizer loop (they need subagents and the `claude` CLI, which were not available). The skills are untested against a real user's review.

**Judgment calls:** the skills tell the writer to avoid jokes that punch down at vulnerable groups. The sampled transcripts include a few that do, so this is a deliberate departure from the source style, easy to remove.
