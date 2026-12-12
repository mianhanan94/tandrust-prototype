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

