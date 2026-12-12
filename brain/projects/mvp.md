# Project: MVP (customer app + admin panel)

Goal: customers in one city can order juice on COD from added stores and see health info for each juice.

## Milestones
- M0 Foundation: Expo app boots, Supabase project, schema + seed data (briefs 001-002)
- M1 Browse: store list, store menu, juice detail with health info (003-004)
- M2 Customize and order: customization engine (008), sheet (009), build-your-own (011), cart, checkout (COD), tracking and history (005-006)
- M3 Admin: stores, juices, orders management (007), option library (010)
- M4 Pilot: real stores, real orders, fix what breaks

## Later (v2)
Organ-based goals, "my usual" favorites, online payments, rider app, Urdu language, combo deals (e.g. 3 juices, Boost Juice), free first booster or other promotions (Jamba), store-curated "Popular customizations" (Starbucks secret menu).

## Status (2026-12-06)
Nothing built yet. Brain, skills, evals and briefs are set up. Next: run brief 001.

## Status (2026-12-10)
- apps/mobile runs in Expo Go (SDK 58). Converted from the prototype with sample data only (no Supabase yet, owner's call 2026-12-10): Home, Stores list, Store menu (`/store/[id]`), Juice detail (`/juice/[id]`) with the Customize sheet (sugar, unit stepper, size, add-ons, live price and nutrition, add to a one-store cart kept on the device), Cart (`/cart`: quantity, remove, subtotal + delivery fee, minimum-order check; "View cart" bar on Home, Stores and Store menu), Login (`/login`, sample email + password, opened from Checkout as a guest), Checkout (`/checkout`: address, Pakistani mobile check, COD, "if something is unavailable" choice per D-025 (not in the HTML prototype), note; Place order saves a sample order in app state, clears the cart and opens tracking), Order tracking (`/order/[id]`: status card, progress bar, timeline, order lines, cancel while "placed", demo next-stage button, auto-advance every 6 s up to "Out for delivery" standing in for Realtime, 5-star rating after delivery; cancel marks the order cancelled instead of deleting it like the prototype). Preview math is in src/data/customize.ts (prototype rules, not the brief 008 engine).
- Routes: root Stack in src/app/_layout.tsx, tabs in src/app/(tabs)/. Screens read data through hooks in src/data/stores.ts so Supabase can replace the sample data later.
- Orders tab (2026-12-13): guest prompt, "In progress" cards, full history with status tags (cancelled/delivered/in progress), tap to track, Reorder at current prices (asks before replacing a non-empty cart; says what changed, brief 006).
- Account tab (2026-12-13): guest prompt; profile, Saved addresses (opens location sheet), Contact support (stub until the owners give a number, D-030), About (stub), Log out with confirm (cart kept).
- Build your own (2026-12-13, `/build`): 3 steps Base, Fruits (1 to 3), Boost; live price and kcal; sample template at Green Glass Juices (g1) as in the prototype; blocked with a note if that store does not deliver to the location or is closed. Cart items are now a union: `menu` (juice + selection) or `custom` (blend). Ticket line "Custom juice: ...".
- Location permission (`/location`, first launch: tabs redirect there until a location is chosen; Allow = sample Gulberg III, no expo-location yet), About (`/about`), "Change location?" confirm in the location sheet (clears the cart when its store does not deliver to the new area). 2026-12-13: all 13 prototype screens converted.
- Parity review vs prototype/index.html (2026-12-13): all 13 screens, 4 sheets and 7 toasts present. Fixed in the review: saved addresses (Home, Office) in the location sheet when logged in, an app-wide toast (src/components/tandrust/toast.tsx) with all prototype messages, cart badge pop (skipped with reduced motion), cart secondary button colour. `expo export --platform ios` builds all routes.
- Deliberate differences from the prototype: "About X km" wording, stores sorted by distance, "if unavailable" choice at checkout (D-025), name field on sign up, cancelled orders stay in history, reorder asks before replacing the cart, confirm before log out, Build your own blocked when its store does not deliver, "store uses this pin" (no riders in v1). Added 2026-12-13 after the app review: Customize reopens with the current choices (the prototype reset them), Home search also matches store names, a ticket with honey says "No table sugar", reorder/cart/checkout refuse a store that does not deliver to the address.
- State is in memory only: a reload brings back the first-launch screen and empties cart, login and new orders.
- Brief 001 DONE (2026-12-13): scripts typecheck/lint/test (jest-expo, Jest 30, Testing Library 14; 42 tests on price, nutrition, radius, goals, build-your-own, reorder, data hooks, empty/error states); .env.example; README run steps; theme moved to src/theme; no hard-coded colours outside theme and sample data; Expo template files, images and 6 unused packages removed; app name/slug/scheme "Tandrust"/"tandrust", splash colour #FFF5F6. App icon and splash image are still Expo's placeholders.
- Checks repeated on 2026-12-13 at `5142dba` after SDK package alignment. Expo Doctor passed 20/20, typecheck and lint passed, and all 42 Jest tests passed.

## Recipe and cost clarity (2026-12-13)
Second review done the same day: per-size recipe maths (ticket and numbers agree), size/ml/allergens and delivery + minimum on the juice screen, goal badges on Home cards, Edit choices in the cart. Details and open owner questions: brain/inbox.md ("Second review"). 78 tests.

## App review findings (2026-12-13)
Moved to brain/inbox.md ("App review findings"). Five of six fixed the same day; the minimum-order point is open.

## What we tried that did not work
(none yet)
