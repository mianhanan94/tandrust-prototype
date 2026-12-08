---
name: new-screen
description: Build a new mobile screen in apps/mobile. Use when I ask for "a new screen", "build the X screen", "add a page for X" in the juice app.
---
1. Read the brief and brain/taste.md. If the screen has no design reference, ask me for one (screenshot) before building.
2. Create the route file in apps/mobile/app/ (Expo Router) and any components in apps/mobile/src/components/.
3. Fetch data through a hook in apps/mobile/src/data/, never directly inside the component, so it can be tested and reused.
4. Handle all four states: loading (skeleton), empty, error (with retry), and success.
5. Use theme tokens from apps/mobile/src/theme. No hard-coded colors or font sizes, because the brand is still changing.
6. Add accessibility labels on buttons and images, and keep tap targets at least 44px.
7. Prices render as "Rs 450". Juice photos use a placeholder when missing.
8. Add at least one test for the hook and one for the empty and error states.

Before you finish:
- typecheck, lint and tests pass.
- The screen works with 0 items, 1 item and 50 items.
- Nothing slow on a cheap Android phone: lists use FlatList, images are sized.
- Update brain/projects/mvp.md status.

Mistakes to avoid (add dated lines here every time I correct you):
- (none yet)
