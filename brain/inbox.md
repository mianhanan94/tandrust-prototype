# inbox.md: loose thoughts and open questions

Sort new lines into the right file at the end of each day, then leave a dated note here.

## Open questions (2026-12-06)
- App name: DECIDED 2026-12-06 "Tandrust" (D-012). Brand colors: proposed orange + leaf green + cream; owner to confirm.
- Name checks still to do by a human: domain, Play Store / App Store name, trademark.
- Languages: DECIDED 2026-12-06 English only (D-009).
- Login: ASSUMED 2026-12-06 email + password for v1 (owner did not answer). See D-010.
- Launch city: DECIDED 2026-12-06 Lahore (D-026). Delivery area: radius per store (D-027).
- Team: 2 devs, 1 QA, management (2026-12-06). Dev machines: iPhone and Mac.
- Store alerts: simple in Phase 1, WhatsApp/SMS in Phase 2 (HIGH). See brain/phase2.md.
- Support: owners for now (D-030).
- Pilot timeline and budget: NOT GIVEN. Owner said Phase 1 is everything discussed. Ask for a target date and budget before planning milestones.
- Pilot stores in Lahore: how many, who (not answered yet)? Who provides menus and photos?
- Map provider for the radius feature (brief 012): Google Maps or Mapbox? Needs owner decision on cost.
- Android test phones for QA (D-031)?
- Delivery: ANSWERED 2026-12-06 stores deliver first, own riders later (D-013).
- Delivery fee and minimum order: ANSWERED 2026-12-06 set per store (D-014).
- Who checks health content: ANSWERED 2026-12-06 a nutritionist / dietitian (D-015). Still to find: who that person is.
- Store hours: ANSWERED 2026-12-06 opening hours + manual busy toggle (D-016).
- Reference apps you love (put screenshots in brain/inspiration/)?

- ANSWERED: brand look chosen (D-032). Motion still open (defaults used).

## App review findings (2026-12-13)
Someone ran the React Native app's sample COD flow in Expo Web at phone widths (360 x 740) and wrote these in brain/projects/mvp.md under the wrong heading "Prototype review"; moved here the same day. All six were checked against the code and are true. Findings 1 to 5 also exist in the HTML prototype, so the earlier parity review (same day) did not catch them: it checked "same as the prototype", not "meets the briefs".

| # | Finding | Severity | Status |
|---|---|---|---|
| 1 | After changing the address to Raiwind Road, Reorder from history still placed a Green Glass order there. Nothing checked serviceability on reorder, cart or checkout (brief 012). | High | FIXED 2026-12-13: `deliversTo()` in src/data/stores.ts; reorder refuses, cart and checkout show a notice and block. The server must check again once Supabase exists. |
| 2 | "No sugar" plus honey showed about 6 g added sugar but the store ticket still said "No sugar" (D-033). | Medium-high | FIXED 2026-12-13: ticket says "No table sugar, ... with honey (1 tsp)"; the sheet explains that honey is still added sugar. |
| 3 | Reopening Customize after picking Large showed Rs. 350 while the detail button showed Rs. 450. | Medium | FIXED 2026-12-13: the sheet opens with the current choices; a Reset button returns to the default (brief 009). |
| 4 | Home search for "Green Glass" found nothing; it only matched juice names although the box says "juices or stores" (brief 003). | Medium | FIXED 2026-12-13: `getHomeJuices()` matches juice or store name. |
| 5 | In Customize the price stays visible but the nutrition summary sits below the fold, so choices change calories and sugar out of sight (brief 009). | Medium | FIXED 2026-12-13: kcal, total sugar, added sugar and protein strip above Add to cart. Seen only in Expo Web; check on iPhone and a small Android. |
| 6 | In Gulberg, only 2 of 8 drinks from open or busy stores meet their store's minimum order alone at the default size (Mango Shake, Date and Almond Shake). | Low (sample data) | OPEN: check against the pilot menus; consider showing the minimum on the store and juice screens. Product decision. |

### Retest at `5f1a128` (2026-12-13)

Expo Web at 360 × 740 returned three Green Glass drinks for the store search. Large stayed at Rs 450 on reopen and Reset restored Rs 350. The nutrition strip was visible above Add to cart and the honey ticket said “No table sugar”. Typecheck, lint, 53 Jest tests and all 20 Expo Doctor checks passed.

- Checkout checks the selected area. With Gulberg selected, entering “House 5, Raiwind Road, Lahore” in the address field still placed a sample order. Link the delivery address to the confirmed pin and recheck at submission (brief 012).
- Selecting Raiwind itself correctly blocked Green Glass reorder and left the cart empty. Expo Web showed no reason or Change location action because its `Alert.alert` implementation is empty. Give the browser demo visible feedback.
- With zero table sugar and the same “Honey (1 tsp)” on the ticket, Medium showed about 6 g added sugar and Large showed about 8 g. Align the ticket quantity with the recipe's size-scaling rule (brief 008).

## Second review: recipe and cost clarity (2026-12-13)
An outside review (pasted in chat) rated prototype 8/10, design 7.5/10, pilot readiness 3/10 (no rubric given; Claude's view: pilot readiness is closer to 1-2/10 because there is no backend, login, admin panel or store alert yet). Checked against the code; done the same day:
- FIXED (High): size scaled everything by the same factor, so Large with "honey (1 tsp)" showed 7.8 g honey sugar and "2 bananas" got 1.3x banana nutrition, while the ticket said 1 tsp and 2 bananas. Now: liquid base and table sugar scale with size; sugar is shown and ticketed in teaspoons per size (half-teaspoon steps, max 4 tsp, D-023); add-ons never scale; countable units are a whole number per size (`Juice.unitsBySize`) shown on the ticket. Tests check that added sugar always equals ticketed teaspoons x 4 g.
- FIXED: juice screen shows size and ml, "Contains ..." allergen tags, and "Delivery Rs. X · Minimum order Rs. Y" before the button, with how much more is needed if one drink is below the minimum.
- FIXED: Home cards show sugar grams on "Low sugar" and protein grams on "High protein" (kcal otherwise).
- FIXED: cart lines for menu juices have "Edit choices" (brief 005); quantity is kept. Build-your-own blends are not editable from the cart yet.
- NEEDS OWNER / STORE: cup sizes (sample 280 / 350 / 450 ml), units per size (sample, e.g. banana shake 2 / 2 / 3 bananas), and whether sugar should scale with size at all (D-019 says yes and is PROPOSED). D-019 should be updated through a PR once confirmed.
- OPEN from the review: address text is not tied to a map pin (brief 012, map provider decision); cart not saved on the phone; duplicate-order protection (needs the server); nutrition review and source per value (D-015, backend); one-store pilot scope vs D-029 "Phase 1 is everything" (owner decision).
- Not in the review but needed for a pilot: login method and COD fake-order risk (phone OTP), how pilot customers install the app (EAS build, TestFlight / Play internal testing), store alert reliability (brief 013).

