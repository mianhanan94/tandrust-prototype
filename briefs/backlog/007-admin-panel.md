# Brief 007: Admin web panel

Goal: we can add stores and juices, and store staff can handle orders. Why: stores are added by us, not self-signup.
Context: apps/admin, Supabase Auth with an admin role; RLS from brief 002. Health data entry uses the juice-data-entry schema.
Done looks like: admin login; CRUD for stores and juices (including the health fields, with a "source" required); per-store map pin and delivery radius (circle shown on the map), delivery fee, minimum order, opening hours and a busy toggle; new-order alerts (brief 013); a "health reviewed" step that only a reviewer role can complete; order list with status buttons and the customer's "if unavailable" choice shown clearly on each order; simple role split between admin and store staff.
Avoid: a fancy design. Letting store staff see other stores' orders.
Check your work: a store staff user only sees their own store's orders.

Before you start, ask me up to five questions. Show a plan and wait for my approval.
