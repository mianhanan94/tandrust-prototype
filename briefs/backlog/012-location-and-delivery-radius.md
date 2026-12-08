# Brief 012: Customer location and store delivery radius (Foodpanda style)

Goal: a customer only sees stores that deliver to their location. Why: owner requirement for the Lahore pilot (D-027).
Context: decisions D-026, D-027. Each store has a map location and a delivery radius that WE set in the admin panel (default 5 km). Supabase has PostGIS available.
Done looks like:
- Stores table has a geography point and `delivery_radius_km`; an index; a database function `stores_near(lat, lng)` that returns only stores where the distance from the store to the customer is within that store's own radius, plus the distance.
- Customer app: ask location permission with a clear reason; fall back to a map pin or typed address if denied; "Deliver to" bar on the home screen to change the location; remembers the last location.
- Saved addresses with a pin on the map; checkout re-checks the address is inside the radius and blocks it with a clear message if not.
- Store list (brief 003) uses stores_near. Empty state when nothing delivers there: "No juice stores deliver here yet" with a way to leave an email or WhatsApp number for later.
- Admin (brief 007): set store pin on a map and the radius with a visible circle.
Avoid: straight-line distance shown as delivery distance without saying "about". Hard-coding Lahore. Storing the customer's live location on the server.
Check your work: test with points 4.9 km, 5.1 km and 0 km from a store; two stores with different radii; location denied.

Open question for the owner: which map provider (Google Maps costs money after a free tier; Mapbox has a free tier too). Ask before choosing.
Before you start, ask me up to five questions. Show a plan and wait for my approval.
