# decisions.md: what was decided, when, and why

Status: DECIDED = chosen by the project owner. PROPOSED = suggested by Claude, needs a human yes.

## D-001 (2026-12-06) DECIDED: Expo for React Native
Why: simplest setup, standard for teams, easy builds and updates. Switch to bare React Native only if we hit a native-module wall.

## D-002 (2026-12-06) DECIDED: Supabase backend
Why: Postgres + login + storage + realtime order status without running our own server. Needed for a small team.

## D-003 (2026-12-06) DECIDED: Cash on Delivery only in v1
Why: fastest launch. Online payments (JazzCash, Easypaisa, cards) come later and need provider approval.

## D-004 (2026-12-06) PROPOSED: no store or rider app in v1
Store staff and admins use the admin web panel to accept orders and change status. Why: one less app to build and test. Revisit when stores ask for phone notifications.

## D-005 (2026-12-06) PROPOSED: monorepo layout
apps/mobile (Expo), apps/admin (web), supabase/ (migrations, seed). Why: one repo, one PR flow, shared types.

## D-006 (2026-12-06) PROPOSED: money as whole PKR integers
Why: no float rounding bugs. Paisa is not used for juice prices.

## D-007 (2026-12-06) PROPOSED: one-store cart
Same as Foodpanda: adding a juice from another store asks to clear the cart first.

## D-008 (2026-12-06) PROPOSED: health content rules
General nutrition info only, sourced, soft wording, disclaimer on every juice screen. Why: avoid medical claims and wrong numbers.

## D-009 (2026-12-06) DECIDED (owner confirmed): English only in v1
Why: fastest launch; no right-to-left layout work. Urdu can be added later if the text is kept in translation files from day one.

## D-010 (2026-12-06) PROPOSED (assumed, owner did not answer): email + password login in v1
Why: free and simple. Phone OTP costs SMS money; revisit before launch because customers in Pakistan expect phone login.

## D-012 (2026-12-06) DECIDED: app name "Tandrust"
Why: Urdu word for "healthy", matches the health-info angle. "Juice Panda" was rejected (too close to Foodpanda) and "JuiceWala" dropped (already a store name on Foodpanda). Still to check by a human: domain, Play Store / App Store name, trademark.
Brand colors (PROPOSED): orange (citrus) as main, leaf green as secondary, light cream background, charcoal text.

## D-013 (2026-12-06) DECIDED: stores deliver first, own riders later
Why: no rider app in v1. Keep the data model rider-ready: orders get a nullable `rider_id` and a `delivered_by` field (store or platform) from the start, so adding riders later needs no rewrite.

## D-014 (2026-12-06) DECIDED: delivery fee and minimum order are set per store
Stored on the store (`delivery_fee_pkr`, `min_order_pkr`), edited in the admin panel, shown at checkout before the customer orders.

## D-015 (2026-12-06) DECIDED: a nutritionist / dietitian reviews health content before it goes live
Juices have a `health_reviewed_at` and `health_reviewed_by`. Unreviewed juices may exist in the database but the app shows their health section only after review (or hides the juice). Owner still needs to find the nutritionist.

## D-016 (2026-12-06) DECIDED: opening hours plus a manual busy toggle
Stores have weekly opening hours and `is_busy`. Store staff flip busy from the admin panel. Closed or busy stores cannot take new orders and show a clear label.

## D-017 (2026-12-06) DECIDED (feature) / PROPOSED (design): customizable ingredients
Owner asked for it (example: milk shake, choose banana count and sugar). Design: option groups of three types (single choice, multi choice, quantity stepper) with min/max, defaults, per-option price (whole PKR) and per-option nutrition. Research: docs/research/customization.md.

## D-018 (2026-12-06) PROPOSED: server is the authority on price and rules
The app previews price and nutrition with a shared pure function; the database validates the selection and computes the real total at checkout. Why: others enforce min/max only in some channels (StoreHub note); never trust client prices.

## D-019 (2026-12-06) PROPOSED: live nutrition on the screen, marked approximate
Total = base + sum of (option nutrition x quantity). Options flagged `scales_with_size` (milk, sugar) scale with serving size; others (a banana) do not. If any selected option has unknown nutrition, show "nutrition incomplete" instead of a total. Option nutrition needs a source and nutritionist review (extends D-015).

## D-020 (2026-12-06) PROPOSED: snapshot selections in the order
order_item_options stores name, quantity, price and nutrition at order time. Store gets a plain-English ticket line. Cart lines with different selections are separate lines.

## D-022 (2026-12-06) DECIDED: v1 has both simple options and build-your-own
Simple options on menu items (size, sugar, ice, milk, quantity) and a separate "Build your own" flow. Same engine for both: a build-your-own is a store template with groups such as Base (single), Fruits (multi, 1 to 3), Vegetables (multi, 0 to 3), Boosters (multi, 0 to 2), Sweetener (single, max one), Size. Soft warnings (for example high sugar) never block an order.

## D-023 (2026-12-06) DECIDED: sugar as named levels with teaspoons and grams
No sugar, Less sweet (1 tsp, about 4 g), Regular (2 tsp, about 8 g), Extra (3 tsp, about 12 g). Less sugar is never charged extra. Maximum 4 tsp per serving.

## D-024 (2026-12-06) DECIDED: goal presets are number-based in v1, organ-based in v2
v1 goals: Low sugar, High protein, Low calories. Thresholds are set and signed off by the nutritionist and stored in config. Organ-based goals ("for heart", "for skin") come in v2 after nutritionist review and legal check of wording.

## D-025 (2026-12-06) DECIDED: customer chooses what happens if something is out of stock
At checkout, per order: substitute (store picks the closest), remove the item, or cancel the order. Saved as `unavailable_policy` on the order and shown to the store. Why: Pressed Juicery users complained about silent substitutions.

## D-021 (2026-12-06) DECIDED (updated by D-022): v1 customization scope
In: size, single/multi/quantity groups, sugar levels, presets, live price and nutrition, admin option library. Later: nested groups, "my usual" favorites, conditional rules (no ice for hot drinks beyond a simple per-option availability), allergen profile per customer.

## D-026 (2026-12-06) DECIDED: pilot city is Lahore
Replaces the Karachi assumption (D-011). Seed data, stores and areas are Lahore.

## D-027 (2026-12-06) DECIDED: stores are visible only inside their delivery radius
We (admins) set each store's map pin and delivery radius (default 5 km). A customer sees only stores whose radius covers their chosen location, like Foodpanda. Shape is a circle (PROPOSED; polygons are P2-11). Brief 012.

## D-028 (2026-12-06) DECIDED: Phase 1 store alerts are simple; WhatsApp and SMS are Phase 2 HIGH priority
Implementation (PROPOSED): admin panel as an installable web app with a repeating sound, banner and browser notification (brief 013). Tracked as P2-1 in brain/phase2.md.

## D-029 (2026-12-06) DECIDED: Phase 1 and Phase 2
Phase 1 is everything discussed so far. Everything else goes into brain/phase2.md, with priorities. The word "v2" in older notes means Phase 2.

## D-030 (2026-12-06) DECIDED: the owners handle customer support for now
A support hire comes in Phase 2 (P2-4). PROPOSED for Phase 1: a "Need help?" button that opens a call or WhatsApp chat link to the owners' number (a plain link, not the WhatsApp API).

## D-031 (2026-12-06) PROPOSED: test devices
Developers use iPhone and Mac. Add at least 2 Android phones (one low-end) for QA, since many customers are likely on Android.

## D-011 (2026-12-06) SUPERSEDED by D-026: Karachi was only an assumption
Why: largest delivery market. Only affects seed data and area list; easy to change.

## D-032 Starting look (DECIDED 2026-12-06, change on need basis)
- Colors: "Watermelon Mint". primary #D6335A (text on it white), accent mint-green #087A5A (darkened from #0B8F6A on 2026-12-07 so white text passes 4.5:1), background #FFF5F6, cards #FFFFFF, text #2A1218, muted #6E4A52.
- Icons: outline, thin line (1.5 stroke), 24px grid.
- Type: Poppins (headings, prices) + Nunito (body).
- Home layout: Juice first (grid of juices from nearby stores). Optional slider on top (promo or goal chips). Store list stays one tap away.
- Customize layout: bottom sheet over the juice photo. Build-your-own may still use steps later.
- Health info layout: tabs (Nutrition, Ingredients, Allergens) with the number strip kept visible.
- Motion: not chosen yet. Default: check-pop add to cart, skeleton loading, rider-moves tracker.
- Design board: https://claude.ai/artifact/CBy5uAE43rCZT99Wd2CjHG

## D-033 (2026-12-07) DECIDED: show total sugar and added sugar separately
Every juice and every customization shows two numbers: "Total sugar" (natural sugar from fruit and milk plus anything added) and "Added sugar" (table sugar, honey, syrup). The sugar level options (No sugar / Less / Regular / Extra) change only added sugar. "No sugar" means no added sugar, never "sugar free", because fruit still has natural sugar. Data field: added_sugar_g next to sugar_g (sugar_g = total). Reason: a banana shake with "No sugar" can still have 40 g of sugar; one number would mislead customers and risks the Competition Commission's rules on misleading claims.

## D-034 (2026-12-07) DECIDED: login only at checkout (supersedes the "login first" part of D-010)
Customers open the app straight to Home, choose a location and browse, customize and fill the cart as guests. Login or sign-up is asked only when they tap Checkout; the cart is kept through login. Orders and Account tabs show a "Log in" prompt for guests. Login method is still email + password (D-010, assumed, not confirmed by the owner); phone OTP is P2-7.
