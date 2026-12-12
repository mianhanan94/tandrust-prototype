# Tandrust customer app (Expo)

Juice delivery app for Pakistan. Expo SDK 58, React Native, TypeScript (strict), Expo Router.
For now every screen uses the sample data in `src/data/`; Supabase comes with brief 002.

## Run it

```bash
cd apps/mobile
npm install
npx expo start
```

- **Phone:** install Expo Go (it must support SDK 58), connect the phone to the same Wi-Fi as the Mac, and scan the QR code in the terminal.
- **iOS Simulator:** press `i` in the terminal (needs Xcode; `xcode-select -p` should point to Xcode.app).
- **Android emulator:** press `a`.
- Press `r` to reload and `Ctrl + C` to stop.

## Checks

| Command | What it does |
|---|---|
| `npm run typecheck` | TypeScript, no emit |
| `npm run lint` | ESLint (Expo config) |
| `npm test` | Jest with `jest-expo`; `npm run test:watch` while working |

Run all three before you commit.

## Environment

Copy `.env.example` to `.env` and fill in the values when Supabase exists. Only `EXPO_PUBLIC_` variables reach the app.
`.env` is git-ignored; never commit it.

## Layout

```
src/
  app/          routes (Expo Router). (tabs)/ = Home, Stores, Orders, Account
  components/   shared UI (tandrust/)
  data/         sample data, data hooks and pure logic (price, nutrition, delivery radius)
  state/        app state on the device (location, cart, login, orders)
  theme/        brand tokens: colours (C) and fonts (F). No hard-coded colours elsewhere.
```

Tests live next to the code in `__tests__/` folders.
Rules for agents and people: `brain/AGENTS.md`. Screen checklist: `.claude/skills/new-screen/SKILL.md`.
