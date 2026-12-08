# Brief 010: Admin option library

Goal: stores and admins set up options once and reuse them across juices. Why: typing sugar levels and milk types for 40 juices is slow and error-prone.
Context: apps/admin, schema from brief 008, skill customization-options and its schema.
Done looks like:
- Option group library per store (e.g. Sugar levels, Milk type, Ice) that can be attached to many juices, with per-juice min/max override.
- Edit option price, availability (sold out toggle), quantity limits, nutrition per unit with a required source.
- Per juice: lock a group to one fixed option, or allow only some options of a group (e.g. hide "No sugar" for one drink).
- Preview exactly as the customer sees it, with price and nutrition totals.
- Nutritionist review step covers option nutrition too (D-015). Unreviewed options hide nutrition in the app.
- Validation messages for impossible groups (min above number of options, no default).
Avoid: letting store staff edit nutrition after review without re-review.
Check your work: a store staff user cannot change another store's options.

Before you start, ask me up to five questions. Show a plan and wait for my approval.
