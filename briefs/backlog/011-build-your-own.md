# Brief 011: "Build your own" juice or shake

Goal: customers make their own blend from a store's ingredients, with live price and nutrition. Why: Pakistani juice stores on Foodpanda show almost no ingredient control, and Boost Juice and Juice Press prove people like it.
Context: decisions D-022 and D-023, docs/research/customization.md (app scan), engine from brief 008 and the sheet from brief 009. Skill customization-options.
Done looks like:
- A store can offer one or more build-your-own templates with groups: Base (single), Fruits (multi, 1 to 3), Vegetables (multi, 0 to 3), Boosters (multi, 0 to 2), Sweetener (single, max one), Size.
- Customer flow: step by step with a progress hint, each ingredient shows price, calories and allergens; live totals and health meter; ingredients shown visually at a glance (a Boost Juice user complained the new app hid them).
- Soft warnings (high sugar, empty blend) never block unless a rule says min/max is not met.
- Blend gets a name ("My blend") shown on the order and ticket line. Save as favorite is a stretch goal.
- Same engine, same server validation, same order snapshot as brief 008.
Avoid: a separate pricing code path. Boosters without a disclosed ingredient list (Consumer Reports warning).
Check your work: 3 templates tested (min fruits not met, max boosters exceeded, two sweeteners selected), totals match the server RPC.

Before you start, ask me up to five questions about anything unclear. Show a plan and wait for my approval.
