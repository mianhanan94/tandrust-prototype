# evals/

An eval is a test for a skill: real cases where we know what great looks like, scored pass or fail.

Layout per skill:
evals/<skill>/grader.md          pass/fail questions for the judge
evals/<skill>/cases/<date>/      input.md, great.md, notes.md
evals/<skill>/results/<date>.md  score tables
evals/<skill>/log.md             what was tried and what happened

Rules
- Aim for about 20 cases per skill, at least a third of them hard (including past mistakes).
- Run each case 3 times and look at the spread. Write down cost and time next to each score.
- The judge must be a different model from the one that did the work. Check the judge against 10 results you graded by hand.
- Keep 5 cases in evals/_heldout/ and never tune against them. Run them every few weeks.
- Agents may edit the skill file. They may never edit cases or graders (those change only by PR).
- When the agent gets something wrong in real work, add that example as a new case.

Start with one skill: juice-data-entry (one case already included). See docs/PROMPTS.md for the run prompt.
