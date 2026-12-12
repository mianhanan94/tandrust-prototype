# Brief 001: Bootstrap the Expo app

Status: DONE 2026-12-13. typecheck, lint and test pass (42 tests). Notes: theme lives in src/theme/index.ts; env vars are EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY because Expo only passes EXPO_PUBLIC_ variables into the app. The home screen follows D-032 (Watermelon Mint), which replaced the orange/green colours written below.

Goal: a running Expo app with TypeScript so every later screen has a solid base. Why: all other briefs depend on this.
Context: read brain/AGENTS.md and brain/decisions.md (D-001, D-005). Repo is a monorepo: apps/mobile, apps/admin, supabase/.
Done looks like: apps/mobile created with Expo + TypeScript (strict) + Expo Router; folders app/, src/components/, src/data/, src/theme/; a theme file with placeholder brand tokens; scripts `typecheck`, `lint`, `test` in package.json; a home screen that says "Tandrust" in the theme (brand colors: orange main, leaf green secondary, cream background, charcoal text); `.env.example` with SUPABASE_URL and SUPABASE_ANON_KEY (no real values); README steps to run it.
Avoid: extra libraries I did not ask for. Hard-coded colors. Committing any .env file.
Check your work: `npm run typecheck`, `npm run lint`, `npm test` pass. Tell me the exact command to start the app and open it in Expo Go on my phone.

Before you start, ask me up to five questions about anything unclear.

## Theme tokens (D-032)
primary #D6335A, onPrimary #FFFFFF, accent #087A5A, bg #FFF5F6, surface #FFFFFF, ink #2A1218, muted #6E4A52. Fonts: Poppins (headings), Nunito (body) via expo-font. Icons: thin outline (1.5 stroke).
