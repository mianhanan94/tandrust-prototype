# Project ko kaise chalana hai (Greg ke 7 practices ke saath)

Yeh guide aap aur team ke liye hai. Agents ke liye rules `brain/AGENTS.md` mein hain.

## Pehle din (1-2 ghante)

1. **Tools install karo:** Node.js (LTS), Git, VS Code, Claude Code, aur phone par Expo Go app.
2. **Repo banao:** `git init`, GitHub par push karo, team ko invite karo. `main` branch par seedha push na ho, sab kuch PR se jaye.
3. **Brain bharo (20 minute):** `docs/PROMPTS.md` ka "Interview" prompt chalao aur bol kar jawab do. Isse `me.md`, `voice.md`, `facts.md` bhar jayengi.
4. **Taste bharo:** 5 apps ke screenshots jo pasand hain `brain/inspiration/` mein dalo (Foodpanda waghera), aur har ek par ek line likho ke kya acha hai.
5. **Brief 001 chalao:** `briefs/today/001-bootstrap-expo.md` Claude Code ko do. Plan approve karo, phir kaam karne do. Phone par Expo Go mein app khol kar khud dekho.

## Har din ka loop

1. `briefs/backlog/` se agla brief `briefs/today/` mein le aao.
2. **Naya session** kholo (har task ke liye ek session).
3. Brief do. Agent 5 sawal puchega, jawab do. Bare kaam ka plan approve karo.
4. Kaam ke baad check karo: typecheck, lint, tests, aur app phone par khud dekho.
5. Agent se kaho: "Update the brain" (prompt `docs/PROMPTS.md` mein).
6. PR banao, ek teammate review kare, merge karo.
7. Agar result kharab aaya to output haath se theek mat karo. **Brief theek karo** aur dobara chalao.

## 7 practices is project mein kahan hain

| Practice | Is project mein | Team rule |
|---|---|---|
| 1. Brief | `briefs/template.md`, `briefs/today`, `briefs/backlog` | Har kaam ek brief se shuru ho |
| 2. Memory | `brain/` folder, `CLAUDE.md` | brain ke shared files PR se badlen, har file ek page |
| 3. Skills | `.claude/skills/` (new-screen, juice-data-entry, db-migration) | Har skill ka ek owner, galti sudharne par skill mein line add ho |
| 4. Evals | `evals/` (shuru mein sirf juice-data-entry) | Skill badalne se pehle eval chalao |
| 5. Taste aur agency | `brain/taste.md`, `brain/inbox.md` | Har reject par ek line likho |
| 6. Multiple agents | worktrees, briefs ka backlog | Pehle 2-3 agents, alag folders mein |
| 7. Tools aur schedule | `.claude/settings.json`, connectors | Pehle read-only aur draft mode |

## Ek ek karke lagao (sab ek saath nahi)

- **Hafta 1:** practices 1, 2, 3. Brain bharo, brief 001 aur 002 chalao.
- **Hafta 2-3:** practice 4 aur 5. `juice-data-entry` ke 20 cases banao, taste.md bharo.
- **Hafta 4+:** practice 6 aur 7. Do ya teen agents parallel, phir morning briefing aur nightly review (sirf draft).

## Abhi ki team (2 dev, 1 QA, management) aur baad mein 6-7 log

- **Abhi ka split:** Dev 1 mobile app, Dev 2 backend aur admin panel, QA har brief ka "Check your work" aur real devices par testing, management brain/facts.md, decisions.md, stores, nutritionist aur support. Detail: `brain/people/team.md`.
- **Phase 2 list:** `brain/phase2.md`. Nayi cheez Phase 1 mein mat daalo, wahan likho.
- **Android phones:** dev iPhone par hogi, lekin QA ke liye kam az kam 2 Android phones lo.

## Jab team 6-7 log aur multiple teams ho jaye

- **Teams ka split (suggestion):** Mobile team (`apps/mobile`), Admin/Backend team (`apps/admin`, `supabase/`), Content team (juice ka health data aur review).
- **Owners:** `brain/AGENTS.md` aur `facts.md` ka ek owner, har skill ka ek owner. Bari teams mein owner rotate karo.
- **Apne folder mein kaam:** koi team doosri team ke folder mein brief ke baghair change na kare. Zarurat ho to doosri team ko brief do.
- **Schema (supabase/)** ka change sirf Admin/Backend team ke PR se. Live database par migration insaan chalaye.
- **Har team** chahe to apne folder mein chhota `CLAUDE.md` rakhe, jo sirf us folder ke rules batae.
- **Personal files** (`CLAUDE.local.md`, `settings.local.json`) git mein nahi jatin.

## Khaas ehtiyaat

- **Health info:** sirf general nutrition info, har number ka source, koi medical claim nahi. Live karne se pehle koi insaan (behtar hai nutritionist) review kare.
- **Secrets:** `.env` kabhi commit nahi. Mobile app mein sirf Supabase anon key, service role key kabhi nahi.
- **Paise, deploy, delete, live database:** hamesha insaan ki manzoori se.

## Abhi ke open sawal

`brain/inbox.md` dekho: app ka naam, language (English/Urdu), login (phone OTP ya email), launch city, delivery fee, aur health content kaun review karega.
