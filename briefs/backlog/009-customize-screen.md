# Brief 009: Customize sheet on the juice detail screen

Goal: customers shape their drink in a few taps and see price and nutrition change live. Why: this is the feature that makes Tandrust better than a plain menu.
Context: use skill new-screen. Engine from brief 008. Reference screenshots in brain/inspiration/ (Starbucks, Foodpanda, a boba app).
Done looks like:
- Bottom sheet or screen opened from juice detail. Order: Size, then required groups, then optional groups.
- Single choice as chips or radio, quantity as a stepper (Bananas: minus, 1, plus, with the limit shown), multi as checkboxes. Sweetness shows grams.
- Defaults pre-selected, so "Add to cart" works instantly. If the button is disabled it says why ("Choose milk").
- Presets as one-tap chips at the top (store presets like Extra banana) plus number-based goal chips: Low sugar, High protein, Low calories. A goal chip only picks options that satisfy the nutritionist's thresholds (from config) and says when no combination can. Organ-based goals are v2 (D-024).
- Live total price and a small nutrition strip (calories, sugar, protein) marked "approx", health meter updates, allergen and "contains milk" labels update, "nutrition incomplete" when needed.
- The default is always visible in words ("Default: Regular sweet"), so customers know what they get if they change nothing (Kung Fu Tea lesson). Locked groups show as "Fixed: regular ice" and cannot be changed.
- Dietary toggles at the top: Dairy-free, Vegan. Turning one on swaps milk to the dairy-free option when the store has one, and says so; if no valid combination exists it explains why.
- A "Reset to default" action. Large text and screen readers work.
Avoid: hiding the price change. A nutrition total without the disclaimer.
Check your work: with 0, 1 and 8 option groups; slow network (options load with skeleton); results match the brief 008 function.

Before you start, ask me up to five questions about anything unclear.

## Sugar display (D-033, added 2026-12-07)
Show "Total sugar" and "Added sugar" as separate lines wherever sugar appears (number strip, Nutrition tab, customize summary). Sugar level choices change added sugar only. Label "No sugar" as "No added sugar" in helper text.
