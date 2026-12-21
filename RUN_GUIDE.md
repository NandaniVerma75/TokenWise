# TokenWise — Run, deploy and submit (Hinglish)

## 1. Pehle assignment samjho
Round 1 ka goal: AI API use karne wali company apna monthly bill enter kare aur realistic estimates dekhe ki sasta model, caching, batch ya routing use karke kitna save kar sakti hai. LLM sirf plain-English text ko structured input banata hai; calculation deterministic code hai.

Complete project ke andar 14 required root Markdown files, code, SQL schema, 15 tests, CI, deployment config, screenshots hain. BUILD_LOG, RETRO and customer interview notes ko actual work ke saath fill karna hai.

## 2. Windows par install/run
1. ZIP extract karo. Extracted folder **TokenWise** open karo in VS Code.
2. Install Node.js v24 (LTS) from https://nodejs.org/ if absent. Restart terminal.
3. VS Code Terminal > New Terminal, PowerShell me:
```powershell
node --version
npm --version
npm ci
npm run dev
```
If PowerShell blocks npm.ps1, use Command Prompt terminal or `npm.cmd ci` and `npm.cmd run dev`.
4. Browser mein http://localhost:3000 open karo. **Try a sample workload** then **Generate savings report**.
5. Public report open/copy (local URL); local email save works but actual email will not send until Resend configured. AI intake fails gracefully when key absent (manual form works).
6. Terminal mein Ctrl+C se stop. Test:
```powershell
npm run check
npm start
```
If 3000 is in use, PowerShell `$env:PORT="3001"` then `npm run dev`.

## 3. Supabase setup — compulsory for deployed report and email
1. https://supabase.com/ par sign in, New Project create.
2. SQL Editor → New query. Open project file `server/schema.sql`; entire SQL paste and Run. Tables `reports`, `leads`, `intake_budget` and `reserve_intake()` RPC created.
3. Project Settings -> API/Data API keys. Copy Project URL and server-only service_role key (or appropriate current service secret key).
4. VS Code terminal: `Copy-Item .env.example .env` (Windows) or `cp .env.example .env` (bash).
5. Fill these values privately:
```dotenv
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=YOUR_PRIVATE_SERVICE_ROLE_KEY
GROQ_API_KEY=YOUR_PRIVATE_GROQ_KEY
RESEND_API_KEY=YOUR_PRIVATE_RESEND_KEY
EMAIL_FROM=TokenWise <reports@YOUR_VERIFIED_DOMAIN>
PUBLIC_BASE_URL=http://localhost:3000
```
Do not share or paste secret keys into GitHub, chat or screenshots.

## 4. Groq AI key & intake
Groq console https://console.groq.com/keys: create a dedicated project/API key. Put it in your private .env. No external tool calls from the browser. Restart dev server. Example description:
"We have 40,000 monthly support chats on GPT-6.3 Astra, average 2,000 input and 400 output tokens, safe to use good-enough models, 25% repeated prefix. We also classify 200,000 tickets/month on Claude Sonnet 5.5, 600 input, 50 output, all can wait 24 hours."
Click Extract Fields, review inferred markers, correct fields, generate result. Try invalid input, verify fallback. Use provider spending controls for your dedicated key. App has 80 attempts/day, 5 per IP/hour, fixed model and output bound; no retries.

## 5. Resend actual email
1. https://resend.com/ sign up. Create API key.
2. Verify a domain you control in Resend and use that verified domain as EMAIL_FROM. Resend's test sender may only allow mail to your own verified account; do not mistake test sender for public delivery. Use a verified sender for public deployment.
3. After restart, create a report, enter your own email and consent. Confirm message and Supabase leads row. Verify public share page has no email/company. Do not use someone else's address for tests.

## 6. Public GitHub (IMPORTANT)
Create a new PUBLIC repo at https://github.com/new named tokenwise-llm-cost-optimizer, do not initialize it with GitHub README. In the TokenWise directory:
```powershell
git init
git status
git add .
git commit -m "feat: implement initial TokenWise calculator"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/tokenwise-llm-cost-optimizer.git
git push -u origin main
```
Check git status before commit: .env, node_modules, dist, data must NOT be tracked. Do NOT use `git add -f .env`. GitHub Actions should run automatically.
 
**Timing requirement:** Git history must have meaningful commits on at least 5 distinct actual calendar days during 6-day window, and each BUILD_LOG entry needs actual date/hours/learning. Do not fake dates, interviews or testing. Sample schedule:
- Day 1: review starter locally; initialize repository; record actual hours.
- Day 2: Supabase storage setup, validate SQL/RLS and public privacy, make a genuine improvement, commit.
- Day 3: AI prompt experiments and validation, commit.
- Day 4: interview actual paying API users; improve UI/lead capture; commit.
- Day 5: deploy, test email, Lighthouse and share previews; commit fixes.
- Day 6: complete docs, real demo video, retest CI, verify GitHub and deployed URLs.
```powershell
git log --pretty=format:"%ad" --date=short
```
In Git Bash, assignment's exact distinct-date check:
```bash
git log --pretty=format:"%ad" --date=short | sort -u | wc -l
```
If form received on Dec 21, check actual deadline in the form; it may differ based on receipt date/time.

## 7. Deploy to Render
1. Go to https://dashboard.render.com/ → New → Web Service. Connect GitHub public repo.
2. Runtime Node. Select free plan if available. Build: `npm ci && npm run build`; Start: `npm start`; Health check: `/health`.
3. Environment variables as above. Add `NODE_ENV=production`, `NODE_VERSION=24.0.0`. Do not force local port or put secrets in repo.
4. After first deploy copy service HTTPS URL. Set PUBLIC_BASE_URL to actual Render HTTPS address, redeploy.
5. Open base URL and `/health` (storage should be supabase; AI/email true if configured). Create a report; open share URL in incognito. Add report ID to `/og/REPORT_ID.png` and confirm real PNG. Test email. Free service can take time to wake up; check before submission.
6. Chrome incognito → Developer Tools → Lighthouse → Navigation, Mobile → Analyze page. Record real scores. Performance >=85, Accessibility >=90, Best Practices >=90 are required.
7. Record a 2–3 minute screen capture: landing, sample, manual input, AI intake with real key, results, share, consented email, and code structure. Upload as publicly viewable video link. Put URL in README. Replace public GitHub and deployed URLs there also.

## 8. Mandatory files in repo root
README.md, ARCHITECTURE.md, DEVLOG.md, BUILD_LOG.md, RETRO.md, TESTS.md, PRICING_SOURCES.md, MODEL_TIERS.md, PROMPTS.md, GTM.md, UNIT_ECONOMICS.md, CUSTOMER_CONVERSATIONS.md, LANDING_COPY.md, METRICS.md.

**CUSTOMER_CONVERSATIONS.md** is not completed by AI; three real 10–15 minute conversations required. Use the included outreach and interview questions; 150–300 words actual notes per conversation, 3 quotes each.
**RETRO.md** has draft observed notes and prompts; write 150–400 words for each required response about your actual work and how you used ChatGPT.
**BUILD_LOG.md** is the most important file; candidate fills real hours and shipped changes each day.
**README.md** contains four real local screenshots and a 24-second local demo. Add the actual deployed URL and a public demo link showing the configured integrations.

## 9. Before submitting
- [ ] Repo PUBLIC and accessible incognito; all 14 root docs and CI workflow present.
- [ ] Deploy reachable incognito: complete every use case with real connections.
- [ ] Actual 5-day Git history and 6-day build log; no placeholder fields.
- [ ] Three actual conversations filled with consented quotes and real product changes.
- [ ] All retrospective answers meet required lengths.
- [ ] Actual Lighthouse scores, CI green, 15+ tests passing.
- [ ] README contains deployed URL, public GitHub URL, screenshots, demo video URL.
- [ ] Price catalog rechecked on submission week; update dates for prices verified.
- [ ] Submit before six-day deadline, only once final.
