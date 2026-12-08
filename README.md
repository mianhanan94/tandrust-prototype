# Tandrust

Juice-only delivery app for Pakistan, Foodpanda style, with health details for every juice. React Native (Expo) + Supabase. Customer app first, admin web panel for stores and orders.

## Start here
1. Read docs/GUIDE.md (Roman Urdu): day-1 steps, daily loop, team rules.
2. Open this folder in Claude Code. It reads CLAUDE.md, which points to brain/AGENTS.md.
3. Fill the brain with the Interview prompt in docs/PROMPTS.md.
4. Run briefs/today/001-bootstrap-expo.md.

## Folders
- brain/        memory: rules, facts, decisions, taste, inbox, projects, people
- briefs/       work orders: template, today, backlog (001-007)
- .claude/      shared Claude Code settings and skills (new-screen, juice-data-entry, db-migration)
- evals/        tests for skills (juice-data-entry has the first case)
- docs/         GUIDE.md and PROMPTS.md
- apps/mobile   Expo app (created by brief 001)
- apps/admin    admin web panel (brief 007)
- supabase/     migrations and seed (brief 002)

## Prototype
`prototype/index.html` is the clickable UI prototype (no backend, sample data). Live: https://tandrust-clickable-prototype.vercel.app
