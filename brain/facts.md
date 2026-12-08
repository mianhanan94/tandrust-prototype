# facts.md: true things agents may rely on and say

Last reviewed: 2026-12-06

## Product (2026-12-06)
- A food-delivery style app, like Foodpanda, but only for juice stores.
- Customers browse juice stores, open a store menu, add juices to a cart, check out and track the order.
- Stores are added by us (admins), not by self-signup, in the first version.
- Each juice has health details: calories and nutrition, how healthy it is, and which organs or body areas it generally supports.

## Market and payments (2026-12-06)
- Pakistan. Pilot city: Lahore. Currency PKR. Cash on Delivery only in Phase 1. English only.
- Stores appear only to customers inside the store's delivery radius (set by us, default 5 km), like Foodpanda.
- Team: 2 developers, 1 QA, management. Owners handle customer support for now.
- Phase 1 is everything discussed; the rest is in brain/phase2.md (WhatsApp and SMS store alerts are the top Phase 2 item).

## First version scope (2026-12-06)
- In: customer mobile app (iOS and Android via Expo) and an admin web panel.
- Out for now: separate store app, rider app, online payments, loyalty, coupons.
- Store staff update order status from the admin panel (proposed, see decisions.md D-004).

## Stores and delivery (2026-12-06)
- Stores deliver themselves in v1. Own riders may come later.
- Each store sets its own delivery fee, minimum order, opening hours and a busy toggle.
- Juice health content is reviewed by a nutritionist / dietitian before it is shown (person not yet found).

## Customization (2026-12-06)
- Customers can customize juices and shakes: size, ingredient quantity (e.g. bananas 1 to 3), sugar level, milk type, ice, add-ins.
- Price and nutrition update live. Stores see the choices as plain English on the order.
- Sugar levels (decided 2026-12-06): No sugar, Less sweet (1 tsp, about 4 g), Regular (2 tsp, about 8 g), Extra (3 tsp, about 12 g). These grams are ADDED sugar only.
- Sugar display (D-033): always show Total sugar and Added sugar as two lines. "No sugar" means no added sugar; never write "sugar free" for fruit drinks.
- v1 has simple options on menu items plus a "Build your own" flow (base, fruits, vegetables, boosters, sweetener, size).
- Goal presets in v1: Low sugar, High protein, Low calories (number-based). Organ-based goals come in v2.
- If an ingredient is out of stock, the customer chooses at checkout: substitute, remove the item, or cancel the order.

## Order flow (2026-12-06)
Browse stores -> store menu -> juice detail -> cart (one store only) -> checkout (address, phone, notes, COD) -> order tracking.
Order statuses: placed, accepted, preparing, out_for_delivery, delivered, cancelled.

## Health disclaimer text (use exactly)
"General nutrition information, not medical advice. Values are approximate and vary by recipe and serving size."

## Not yet known
See brain/inbox.md (open questions): brand look (choose from the design options board), login method, map provider, pilot timeline and budget.
