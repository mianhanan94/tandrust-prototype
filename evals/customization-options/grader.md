# Grader: customization-options

You are grading the customization setup for a juice or shake in a delivery app.
You get the input, the output, and an example of a great answer.

Answer each question with PASS or FAIL and one sentence of reasoning:
1. Does the output validate against .claude/skills/customization-options/option-groups.schema.json?
2. Is every group satisfiable by the defaults (min <= default <= max, every required group has a default)?
3. Are sugar levels named, with grams shown, never charged extra for less sugar, capped at 4 tsp, and kept separate from natural fruit sugar?
4. Does every option have a source, nutrition within about 15 percent of the great example (or null when unknown), and correct allergens (milk flagged for milk options)?
5. Is `scales_with_size` right (true for milk and sugar, false for whole fruit pieces) and is the ticket line plain English and complete?
6. Would a nutritionist and a store owner accept this without edits?

Be strict. If you are unsure, it is a FAIL. Score = passed checks divided by 6.
