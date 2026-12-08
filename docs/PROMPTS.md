# PROMPTS.md: copy-paste prompts

## Interview (brain bharne ke liye)
Interview me so you can fill in brain/me.md, brain/voice.md and brain/facts.md.
Ask one question at a time and wait for my answer.
Start with what the product does and who it is for, then how I make decisions, then what I never want said about us.
Stop after 25 questions and write the files. Do not overwrite existing facts; add new ones with today's date.

## Update the brain (har task ke end par)
Before you finish, update the brain. What did you learn about me, this project or this person that you would want to know next time? Add it to the right file with today's date. If something in there is now wrong, fix it and say what changed.

## Handoff (naye session se pehle)
We are going to continue this in a new session. Write briefs/handoff.md with:
- what we decided, and why
- what is finished and what is left
- the files that matter
- what we tried that did not work
Keep it under one page.

## Weekly cleanup
Read every file in brain/. List anything that looks out of date, anything two files disagree about, and anything written down twice.
Ask me about each one before you change it.

## Session se skill banao
Turn what we just did into a skill. Include: when to use it, the steps in order, the checks to run before calling it finished, and every mistake I corrected you on today.
Keep it to one page and save it as .claude/skills/[name]/SKILL.md.

## Eval chalao
Run the [name] skill on every case in evals/[name]/cases.
Grade each result with evals/[name]/grader.md, using a different model.
Write a table of scores to evals/[name]/results/[today].md.
List the three worst cases and explain why each one failed.
Then suggest one change to the skill that would fix the most failures.

## Skill improve loop (jab eval par bharosa ho)
Your job is to improve .claude/skills/[name]/SKILL.md. That is the only file you may edit. Never touch the cases or the grader.
Repeat up to 20 times: run the eval and record the pass rate; read the failures and pick the most common one; make one small change to the skill; run the eval again; keep the change if the pass rate went up, otherwise undo it; add a line to evals/[name]/log.md.
Stop early at 95 percent, then run the held-back cases once and report.

## Taste review (reviewer agent)
You are my editor. Read brain/taste.md first.
Review this work against it and give me a verdict: ship, fix, or start over.
For each thing that misses the bar, quote the line and name the rule it breaks.
Do not rewrite anything.

## Parallel agents (hafta 4+)
Read brain/AGENTS.md and the briefs in briefs/today/.
Start one agent per brief, each in its own git worktree.
When an agent finishes, run the matching eval and the taste review.
Send me one summary: what shipped, what failed, what needs my decision.
Do not ask me anything until all are finished or stuck.

## Morning briefing (hafta 4+, sirf draft)
Every weekday at 8:00, read my inbox and calendar. Send me a briefing: the three emails that need a reply (with drafts), today's meetings with one line of prep each, anything still open from yesterday. Draft only. Do not send anything.

## Nightly review (hafta 4+)
Every night at 11, read today's sessions. List every correction I made, anything I had to ask for twice, and any job I did more than once. For each, propose an exact change to a memory file or a skill. Put proposals in brain/proposed/[date].md. Do not change the real files.
