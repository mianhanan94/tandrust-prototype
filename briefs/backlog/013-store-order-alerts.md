# Brief 013: Simple new-order alerts for stores (Phase 1)

Goal: a store never misses a new order. Why: no WhatsApp or SMS in Phase 1 (they are P2-1, HIGH priority in brain/phase2.md).
Context: decision D-028. Store staff use the admin panel on a phone, tablet or laptop.
Done looks like:
- Admin panel is an installable web app (PWA) with realtime updates (Supabase Realtime).
- New order: loud sound that repeats until the order is accepted, a large visual banner, and a browser notification where supported. Works with the screen on; clear instructions for keeping the panel open.
- Unaccepted order after N minutes (default 3) highlights red and notifies the owners; after M minutes (default 10) the customer is offered to cancel.
- Store staff can mute with a warning; "test alert" button.
- Notes the iPhone limit: web push on iPhone needs the panel added to the Home Screen; say so in the setup guide for stores.
Avoid: building WhatsApp or SMS now. Silent failure when the connection drops: show a red "offline" bar.
Check your work: place 3 test orders; close the tab; reopen; check alerts on Android Chrome and iPhone Safari (home screen app).

Before you start, ask me up to five questions about anything unclear.
