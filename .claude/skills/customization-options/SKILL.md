---
name: customization-options
description: Define what a customer can customize on a juice or shake (size, banana count, sugar level, milk, ice, add-ins). Use when I say "make it customizable", "add options to X", "sugar level", "extra ingredient", or when seeding a store's menu.
---
1. Take the juice, its default recipe and the store's real options from me. If a store option is missing a price or quantity limit, ask.
2. Build groups in this order (required first): Size, Base or milk, Main ingredient quantity (e.g. Banana 1 to 3), Sweetness, Ice, Add-ins.
3. Pick the type per group: `single` (min 1, max 1), `multi` (min 0, max N), `quantity` (stepper with min, max, default and included_qty).
4. Every required group has a default, so Add to cart works in one tap.
5. Sweetness is added sugar only, kept apart from natural fruit sugar. Default levels: No sugar (0 tsp), Less sweet (1), Regular (2), Extra (3). One tsp is about 4 g sugar and 16 kcal. Show grams in the label. Maximum 4 tsp per serving. Fruit-only juices default to No sugar.
6. Price: `price_delta_pkr` as whole PKR. "Less sweet" and "No sugar" are never charged extra. A quantity option can include some free units (`included_qty`).
7. Nutrition: every option has `nutrition_delta` per unit at the base serving. Use USDA FoodData Central or the store label, record the source. Unknown value = null (never a guess). Set `scales_with_size` true for milk and sugar, false for a whole banana.
8. Add allergens per option (milk, nuts, soy, gluten) and flag honey and milk as not vegan.
9. Add up to 3 presets (e.g. Low sugar, High protein, Classic) as full selections.
   Build-your-own template (D-022): groups Base (single), Fruits (multi, 1 to 3), Vegetables (multi, 0 to 3), Boosters (multi, 0 to 2), Sweetener (single, max one), Size. Every booster needs a disclosed ingredient list and nutrition.
10. Write the plain-English ticket line for the store, e.g. "Banana Shake, Large: 2 bananas, less sweet (1 tsp), low-fat milk, no ice".
11. Output JSON matching option-groups.schema.json (this folder), then a short summary for the nutritionist.

Before you finish:
- Default selection total price and calories are shown in the summary.
- min <= default <= max in every group, no group is impossible to satisfy.
- No medical claims in names or labels.
- Every number has a source and nothing is invented.

Mistakes to avoid (add dated lines here every time I correct you):
- (none yet)

## Sugar (D-033)
Every nutrition_delta has sugar_g (total) and added_sugar_g. Sugar-level options: both equal the grams added. Fruit, milk and other ingredients: added_sugar_g is 0. Honey or syrup add-ins count as added sugar.
