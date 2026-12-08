# Brief 002: Supabase schema and seed data

Goal: database for stores, juices, health info, carts, orders. Why: every screen reads this.
Context: use skills db-migration and juice-data-entry. Read brain/facts.md for the order flow and statuses.
Done looks like: migrations for profiles, addresses, stores (with delivery_fee_pkr, min_order_pkr, weekly opening hours, is_busy, a PostGIS location point and delivery_radius_km default 5, see brief 012; seed stores are in Lahore), juices, juice_health (JSON matching juice.schema.json or columns, plus health_reviewed_at and health_reviewed_by), orders (with nullable rider_id and delivered_by), order_items; RLS policies (decisions D-013 to D-016); seed with 3 stores and 10 juices with sourced health info; generated TypeScript types.
Avoid: real customer data. Running anything on a live project.
Check your work: `supabase db reset` works locally; test a customer user cannot read another user's orders.

Before you start, ask me up to five questions about anything unclear. Show the table plan and wait for my approval.
