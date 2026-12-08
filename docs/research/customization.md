# Research: ingredient customization (2026-12-06)

Question: what do other apps let customers customize (banana count, sugar level, milk, ice...), and how should Tandrust do it?
Method: 6 web searches over vendor docs and chain sites. Not user-tested. I did not see the Foodpanda Pakistan app screens directly, only that it lists many juice stores.

## What others do

| Who | What customers can change | What to copy |
|---|---|---|
| Toast, Deliverect, DoorDash, Wix, StoreKit (restaurant menu systems behind Foodpanda-style apps) | "Modifier groups": required or optional, min/max picks, price per option; DoorDash also limits quantity per option and total quantity per group | Group + option model with min/max and per-option quantity limit (needed for "bananas: 1 to 3") |
| Square | Nested groups, max 3 levels | Skip nesting in v1 |
| StoreHub | Notes that min/max rules do not apply to online orders in their setup | Enforce all rules on the server, never only in the app |
| Starbucks | Sweetness by syrup pumps (0 to 12, default depends on size), milk swaps (non-dairy no extra charge since 2024), flat syrup price whatever the pump count, in-app "secret menu" presets (2025), ingredients and nutrition shown in app | Stepper for sweetness, one-tap presets, free healthier swaps |
| Bubble tea shops (Kung Fu Tea, Sharetea, many others) | Sugar 0/30/50/70/100% (some 25/50/75/100, some up to 120%), ice none/less/regular/extra; default is 100% if not chosen; some drinks (slush, yogurt) take no ice option; ticket prints the level in plain English | Named levels with % or grams, option availability per drink, plain-English kitchen ticket |
| Jamba, Smoothie King | Boosts and add-ins, swaps (Jamba menu lists unsweetened almond milk 25 cal vs soy milk 150 cal), first boost free, size changes; Smoothie King totals update live as add-ins and size change | Show calories of each swap right on the option, live totals, size scales nutrition |
| Consumer Reports (about chain smoothies) | Warns that "boosts" often are not disclosed in detail | Disclose nutrition and allergens for every option |
| Healthline | Customizing can remove added sugar and add fiber (nut butters, seeds) | Health meter must react to customization |

## App scan, round 2: 10 apps (2026-12-06)
Method: public menu pages and App Store listings. I could not install or tap through the apps, so in-app screens may show more than the pages do.

| # | App | What the customer can change | Lesson for Tandrust |
|---|---|---|---|
| 1 | Foodpanda Pakistan, juice and shake stores (Mr Juice, Juice Max, Kababjees, Qureshi, others) | Public pages show size-like "from" prices, flavors as separate products (Banana, Dates and Oreo Banana shakes are different items), no sugar, ice or milk choices visible on the two pages I could read | Big gap in Pakistan: almost no ingredient control. This is Tandrust's opening |
| 2 | Careem Food Pakistan | Lists many juice bars; I could not see its option screens | Not verified |
| 3 | Starbucks | Sweetness by pump count, milk swaps, toppings, in-app popular presets, ingredients and nutrition in app | Stepper, presets, show nutrition |
| 4 | Jamba | Swaps, boosts, free first boost, size, nutrition per swap | Show calories on each swap, one free upgrade is a nice hook |
| 5 | Smoothie King | 40+ ingredients, about a dozen enhancers, size, live nutrition totals, "Fuel Finder" to pick a blend by goal | Live totals, goal-based finder |
| 6 | Boost Juice | "Build your own juice": pick a base, then add ingredients; boosters (collagen, creatine, fibre); bowls: base plus up to 4 toppings; combos like 3 juices; calories on every item. A user review complains the new app pictures hide the ingredients | Build-your-own flow, show ingredients at a glance |
| 7 | Joe & The Juice | Customize for diet (gluten free, bowl without granola), add protein or collagen, allergens, nutrition and calories per product, reorder in two taps; reviews complain about delivery bugs and support | Dietary swaps, fast reorder, working delivery and support matter |
| 8 | Gong Cha | 5 sweetness levels, ice level, toppings, "600+ combinations"; some drinks have fixed ice and a minimum sugar level; dairy alternative (oat) on some | Per-drink limits, fixed options, dairy alternative |
| 9 | Chatime | Ice, sugar level, mix-ins in the app, order ahead | Same pattern as Gong Cha |
| 10 | Kung Fu Tea | Sugar 0/30/50/75/100, ice, toppings, default 100% | Default must be explicit and visible |
| 11 | Juice Press and Pressed Juicery | Build-your-own: "1 to 3 fruits, as many vegetables, nuts, seeds as you like, and one sweetener"; choice of sweetener and plant milk; free boosters; cleanse bundles where you pick any 6 juices; a Pressed user review complains an out-of-stock juice was replaced without asking | Rules like "one sweetener" and "up to 3 fruits"; ask for a substitution choice |

## Options to decide (asked in chat 2026-12-06)
A. Depth of customization in v1: simple (size, sugar, ice, milk) / build-your-own (add and swap ingredients, boosters) / both.
B. Sugar measure: percent / named levels with teaspoons / named levels with grams only.
C. Goal presets: number-based (low sugar, high protein, low calories) / organ-based / none for now.
D. Out of stock: customer picks a substitute / remove the item / cancel the order.

Answers (owner, 2026-12-06): A both. B named levels with teaspoons. C number-based goals in v1, organ-based in v2. D customer chooses at checkout. Recorded as D-022 to D-025.

## Design implications (feed decisions D-017 to D-021)
1. Model: option groups (single choice, multi choice, quantity stepper) with min/max, defaults, price and nutrition per option.
2. Every required group has a default, so "Add to cart" works in one tap.
3. Sugar as named levels with grams visible (No sugar, Less sweet, Regular, Extra), kept separate from natural fruit sugar.
4. Live price and live calories/sugar while choosing, marked approximate.
5. One-tap presets ("Low sugar", "High protein") like Starbucks' secret menu.
6. Server validates and prices every selection. The app only previews.
7. Snapshot selections into the order so later menu edits never change history.
8. Kitchen ticket in plain English.

## Sources
- Toast required/optional modifiers: https://support.toasttab.com/en/article/Required-Optional-Modifiers
- StoreKit modifiers: https://storekit.com/docs/guides/menu/modifiers.md
- Deliverect modifier groups: https://developers.deliverect.com/v3.0-ordering-experience/docs/how-to-handle-modifer-groups
- DoorDash menu configuration: https://developer.doordash.com/docs/marketplace/explainers/menu_configuration_reference
- Square nested modifiers: https://squareup.com/help/us/en/article/5696-customize-modifiers-for-order-entry
- StoreHub modifiers: https://care.storehub.com/en/articles/6243111-product-modifiers
- Starbucks customization: https://about.starbucks.com/?p=262665 and https://about.starbucks.com/?p=262153 and https://about.starbucks.com/?p=261993
- Starbucks syrup pumps: https://www.tastingtable.com/2043738/starbucks-ordering-tweaks-healthier
- Kung Fu Tea FAQ: https://www.kungfutea.com/faq/
- Bubble tea POS ticket example: https://andromedapos.com/cuisines/bubble-tea-shop.html
- Jamba customization and nutrition: https://www.healthline.com/nutrition/is-jamba-juice-healthy and https://in.nau.edu/wp-content/uploads/sites/200/2025_Jamba_Menu_Nutrition.pdf
- Consumer Reports on smoothie boosts: https://www.consumerreports.org/nutrition-healthy-eating/healthier-smoothie-options-a4326790426
- Smoothie King nutrition pages: https://www.smoothieking.com/nutrition/

## Still unknown
- What Foodpanda Pakistan and Careem show inside the app after tapping a juice (public pages show no options). Owner found hands-on checking difficult (2026-12-06), so rely on the web scan above and ask pilot stores how they take sugar requests today.
- Which sugar measure Pakistani juice stores use (teaspoon, percent, "kam/normal/zyada")?
