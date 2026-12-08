# Brief 004: Store menu and juice detail with health info

Goal: customers pick juices and see how healthy each one is. Why: the health details are what makes this app different from Foodpanda.
Context: use skill new-screen. Health data shape: .claude/skills/juice-data-entry/juice.schema.json. Disclaimer text: brain/facts.md.
Done looks like: a "Customize" button that opens the sheet from brief 009 (add-to-cart without options for juices that have none); store menu grouped by category; juice detail screen with photo, price, size, add-to-cart, a health section (calories and key nutrients, health score, organ benefit chips, sugar note, allergens) and the disclaimer.
Avoid: any medical claim. Showing the health section for a juice that has no health_reviewed_at (D-015). Showing a number that has no source.
Check your work: a juice with null nutrition values still renders without crashing.

Before you start, ask me up to five questions about anything unclear.

## Sugar display (D-033, added 2026-12-07)
Show "Total sugar" and "Added sugar" as separate lines wherever sugar appears (number strip, Nutrition tab, customize summary). Sugar level choices change added sugar only. Label "No sugar" as "No added sugar" in helper text.
