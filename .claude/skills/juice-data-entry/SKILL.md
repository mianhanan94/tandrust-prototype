---
name: juice-data-entry
description: Add or check a juice's nutrition and health info. Use when I say "add this juice", "health details for X juice", "fill nutrition data", or when seeding juices for a store.
---
1. Take the juice name, serving size (ml) and ingredients from the store or my message. If any is missing, ask.
2. Get nutrition values per 100 ml and per serving from USDA FoodData Central, or from the store's label if the recipe is custom. Record the source and the date in `source`.
3. Fill the fields in juice.schema.json (this folder). Never invent a number. If a value is unknown, set it to null and say so.
4. Organ benefits: pick only from this list: heart, liver, kidney, skin, eyes, digestion, immunity, bones, brain, muscles, hydration. Pick at most 3, each with a one-line reason tied to a real nutrient in the data.
5. Wording: "supports", "contains nutrients linked to". Never "treats", "cures", "prevents", "detox", or any disease name.
6. Add the sugar note when sugar is over 10 g per serving ("Naturally occurring sugars; enjoy in moderation").
7. Add allergens and sweetener flags (added sugar, honey, milk) from the ingredients.
8. Add health_score from 1 to 5 with a one-line reason. Rule: more fiber and fewer added sugars score higher.
9. If the juice is customizable (size, quantity, sugar, milk, ice, add-ins), the base data here is the default recipe only. Options go through the customization-options skill, and totals are computed by the shared engine (brief 008).
10. Output valid JSON that matches the schema, then a short plain-English summary for the content reviewer.

Before you finish:
- Every number has a source.
- Calories are roughly consistent with carbs, protein and fat (4/4/9 rule). Flag it if not.
- No medical claims anywhere.
- The disclaimer field equals the text in brain/facts.md.

Mistakes to avoid (add dated lines here every time I correct you):
- (none yet)

## Sugar (D-033)
sugar_g is TOTAL sugar (natural + added). added_sugar_g is only sugar, honey or syrup put in. For a plain pressed juice added_sugar_g is 0, even though sugar_g is high. Never call a fruit drink "sugar free".
