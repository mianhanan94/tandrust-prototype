# AGENTS.md: rules for every agent and every person working in this repo

Project: juice delivery app for Pakistan, named Tandrust (decided 2026-12-06). What it is: brain/facts.md.

## Before any task
1. Read brain/me.md, brain/voice.md, brain/facts.md and brain/taste.md.
2. If the task names a project or a person, read their page in brain/projects/ or brain/people/.
3. If a skill in .claude/skills/ matches the job, use it.
4. If the brief is unclear, ask up to 5 questions first. For anything big, show a plan and wait for approval.

## Memory rules
- Never delete anything in brain/. Add new facts with today's date (YYYY-MM-DD).
- If two files disagree, say so and ask which is right. If you are unsure something is true, ask. Do not guess.
- Keep each file to about one page. Split a file when it grows past that.
- Before you finish a task: update the brain. Add what you learned to the right file with the date. Fix anything now wrong and say what changed.
- Changes to AGENTS.md, facts.md and decisions.md go through a pull request with one reviewer.

## Stack (details and reasons: brain/decisions.md)
- Mobile: Expo (React Native) + TypeScript + Expo Router, in apps/mobile.
- Backend: Supabase (Postgres, Auth, Storage, Realtime), migrations in supabase/migrations.
- Admin panel: web app in apps/admin (store staff and admins manage stores, juices, orders).

## Code rules
- TypeScript strict. No `any` without a comment saying why.
- Every screen handles loading, empty and error states.
- Money is an integer number of whole PKR (`price_pkr`). Never floats.
- No secrets in code. Use .env files, never commit them. Only the Supabase anon key may be in the mobile app; the service role key never.
- Every table has Row Level Security on. Schema changes only through supabase/migrations.
- A cart holds items from one store only.
- Price and nutrition of a customized item come from one shared function (packages/customization) and are re-validated and priced by the database at checkout. Never trust a price sent from the app.
- Done means: typecheck, lint and tests pass, and you tell me exactly how you checked it.

## Health content rules (important)
- Juice health info is general nutrition information, not medical advice. Never claim a juice treats, cures or prevents a disease.
- Nutrition numbers need a source (USDA FoodData Central or the store's own label). Record the source.
- Organ benefit lines use soft wording ("supports", "contains nutrients linked to") and the allowed organ list in .claude/skills/juice-data-entry/SKILL.md.
- Every juice detail screen shows the short disclaimer from facts.md.

## What agents may decide alone
Easy to undo: file layout inside a feature, naming, small refactors, tests, copy drafts, new branches.

## What always goes to a human
Spending money, adding paid services, changing the database on a live project, deploying or publishing to the app stores, deleting data, sending anything to real customers, adding a big new dependency, changing health wording rules.
