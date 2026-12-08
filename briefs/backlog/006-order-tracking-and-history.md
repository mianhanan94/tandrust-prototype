# Brief 006: Order tracking and history

Goal: customer sees live order status and past orders. Why: reduces "where is my order" calls.
Context: statuses in brain/facts.md. Supabase Realtime for live updates.
Done looks like: each order line shows its selections as plain English (the ticket line from brief 008); reorder restores the same selections when options are still available and says what changed if not; order tracking screen with the status timeline updating live; order history list; reorder button (respecting one-store cart).
Avoid: map tracking (no riders in v1).
Check your work: changing status in the database updates the open screen without refresh.

Before you start, ask me up to five questions about anything unclear.
