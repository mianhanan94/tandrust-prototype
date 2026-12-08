# Brief 008: Customization engine (data, rules, price, nutrition)

Goal: one trusted place that decides what a selection costs, whether it is valid, and what it contains. Why: price and health numbers must never disagree between app, server and kitchen.
Context: read docs/research/customization.md and decisions D-017 to D-020. Skills customization-options and db-migration. Do this after brief 002.
Done looks like:
- Migration: option_groups, options, juice_option_groups (with per-juice min/max override), juice_presets, order_item_options (snapshot). RLS as in db-migration skill. Option availability flag.
- Shared pure TypeScript function `priceAndNutrition(juice, size, selections)` in packages/customization, returns total price in whole PKR, nutrition totals (or "incomplete" if any option is unknown), allergens, vegan flag, the plain-English ticket line, and a list of validation errors.
- A Postgres function (RPC) that does the same validation and pricing at checkout and is the only source of the saved total.
- Seed: Banana Milk Shake (see evals/customization-options case) and one fruit juice.
- Per-juice rules on top of the shared groups (Gong Cha lesson): a group can be `locked` to one fixed option (for example fixed ice), and a juice can allow only a subset of a group's options (for example no "No sugar" for a drink that cannot be made that way).
- Dietary flags per selection: dairy-free, vegan, contains nuts, gluten, so the app can filter and swap (Joe & The Juice lesson).
- Table-driven tests: default selection, max banana, below min, above max, unavailable option, size scaling (milk and sugar scale, banana does not), unknown nutrition, same juice with two different selections.
Avoid: floats for money; trusting any price sent from the app; nested groups.
Check your work: the TypeScript tests and the SQL function give the same total and nutrition for 20 random valid selections.

Before you start, ask me up to five questions about anything unclear. Show the table plan and wait for my approval.

## Sugar fields (D-033, added 2026-12-07)
nutrition and nutrition_delta carry both sugar_g (total) and added_sugar_g. Sugar-level options add to both; fruit and milk options add to sugar_g only. The shared preview function and the DB function must return both. Test: Banana Milk Shake with "No sugar" still returns natural sugar above 0 and added_sugar_g = 0; added_sugar_g is never greater than sugar_g.
