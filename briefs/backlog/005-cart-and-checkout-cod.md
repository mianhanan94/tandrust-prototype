# Brief 005: Cart and checkout (Cash on Delivery)

Goal: customer can place an order. Why: this is the money flow.
Context: facts.md (one-store cart, COD, statuses). Skills new-screen and db-migration if the schema needs a change.
Done looks like: cart lines carry the customer's selections (brief 008), the same juice with different selections is a separate line, a line can be edited from the cart, the order total comes from the server RPC and is saved with an order_item_options snapshot; cart with quantity change and total; switching store asks to clear the cart; checkout with address, phone, notes and a clear COD label; creates orders and order_items; confirmation screen.
Also: checkout asks "If something is unavailable": substitute / remove the item / cancel the order, saved as orders.unavailable_policy (D-025) and shown to the store.
Avoid: online payment code. Hidden fees. Floats for money.
Check your work: total shown equals total saved in the database; offline and error cases are handled.

Before you start, ask me up to five questions. Show a plan and wait for my approval.


## Login at checkout (D-034, added 2026-12-07)
Cart works for guests (keep it on the device). Tapping Checkout as a guest opens login or sign-up, then returns to checkout with the cart unchanged. RLS: orders need a signed-in user; the guest cart never goes to the database.
