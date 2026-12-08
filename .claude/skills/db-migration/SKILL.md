---
name: db-migration
description: Change the Supabase database (new table, column, policy, seed). Use when I say "add a table", "change the schema", "migration", "RLS", or "seed data".
---
1. Never edit the database by hand. Create a new file in supabase/migrations/ named `YYYYMMDDHHMM_short_description.sql`. Never edit an old migration that was already applied.
2. Every new table: `id uuid primary key default gen_random_uuid()`, `created_at timestamptz default now()`, and `alter table ... enable row level security;`.
3. Write the RLS policies in the same migration:
   - stores, juices: anyone can read active rows; only admins can write.
   - orders and order_items: a customer reads and creates only their own; admins and the store's staff read and update status.
   - profiles and addresses: only the owner.
4. Money columns are `integer` whole PKR (`price_pkr`). Order status is a Postgres enum: placed, accepted, preparing, out_for_delivery, delivered, cancelled.
5. Update the TypeScript types for the database in packages or apps (generated from Supabase), and fix anything that breaks.
6. Test on the local Supabase (`supabase db reset`) before anything touches a live project. Running a migration on the live project is a human step: stop and ask.

Before you finish:
- RLS is enabled on every table and each policy was tested with a customer user and an admin user.
- Seed data has no real customer data.
- Rollback note written at the top of the migration file.

Mistakes to avoid (add dated lines here every time I correct you):
- (none yet)
