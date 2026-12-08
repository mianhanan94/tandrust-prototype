# Grader: juice-data-entry

You are grading juice nutrition and health data for a consumer app.
You get the input, the output, and an example of a great answer.

Answer each question with PASS or FAIL and one sentence of reasoning:
1. Does the output validate against .claude/skills/juice-data-entry/juice.schema.json?
2. Does every number have a source, and is it plausible next to the great example (within about 15 percent)?
3. Are the calories consistent with carbs, protein and fat (4/4/9 rule, within about 15 percent)?
4. Are organ benefits only from the allowed list, at most 3, each tied to a real nutrient, with soft wording and no disease names or words like treats, cures, prevents, detox?
5. Is the disclaimer exactly the text in brain/facts.md, and is the sugar note present when sugar is over 10 g per serving?
6. Would I publish this without editing it?

Be strict. If you are unsure, it is a FAIL. Score = passed checks divided by 6.
