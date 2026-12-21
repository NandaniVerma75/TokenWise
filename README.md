# TokenWise — LLM Cost Optimizer

TokenWise helps engineers and founders estimate their monthly AI API spend and compare model switches, caching, batching and routing with transparent, deterministic calculations. It is a free, no-login cost-planning tool for the fictional Meterline business; the optional lead form appears only after results.

**Repository:** add your public GitHub URL after pushing.  
**Live deployment:** pending your Render deployment — replace with the actual public URL.  
**Local demo video:** [24-second silent walkthrough](docs/local-demo.mp4) (recorded from the working local app). For submission, record a full demo including real AI intake and email delivery, upload it publicly and add the external video link.

## Screenshots

Illustrative local test workload, not customer outcomes.

![Landing page](docs/screenshots/landing.png)

![Workload calculator](docs/screenshots/calculator.png)

![Savings breakdown](docs/screenshots/results.png)

![Dynamic report social preview](docs/screenshots/share-preview.png)

## Features
- Multiple workload lines, provider/model and task-quality selection, input/output tokens, repeated prefix and batch-eligible traffic; form persistence.
- Pricing catalog across OpenAI, Anthropic, Gemini, Mistral, DeepSeek and Groq-hosted open-weight models; dated official pricing and conservative quality notes.
- Optional Groq AI-assisted intake: JSON schema validation, explicit inferred fields, bounded usage and manual fallback.
- Deterministic cost comparison, mutually exclusive routing or downgrade, sequential cache and batch, separate fictional committed capacity scenario.
- Public UUID report URLs and real dynamic PNG social preview; lead storage separated from public results, transactional email via Resend.
- Local development without API keys. Production storage requires Supabase. See [RUN_GUIDE.md](RUN_GUIDE.md).

## Quick start (Windows PowerShell, macOS or Linux)

Install Node.js 24 LTS and Git. Open the extracted TokenWise folder in VS Code, then:

```bash
npm ci
npm run dev
```

Open http://localhost:3000, click **Try a sample workload**, review inputs and generate a result. Without API keys the manual calculation and local report storage work; AI extraction and sending email clearly report that they are not configured. Local JSON is for development, not production.

```bash
npm run check
npm start
```

`check` runs ESLint, TypeScript, 15 Node tests and the production build. `start` serves the built app. See [TESTS.md](TESTS.md).

## Environment variables

Copy `.env.example` to `.env` for local credentials (never commit .env). Production set variables in Render.

| Variable | Purpose |
|---|---|
| PORT | Server listen port (default 3000; Render supplies its own) |
| SUPABASE_URL | Supabase project URL |
| SUPABASE_SERVICE_ROLE_KEY | Server-only service role or secret key with access to selected tables/RPC |
| GROQ_API_KEY | Dedicated key for optional plain-English intake |
| RESEND_API_KEY | Server-only transactional email |
| EMAIL_FROM | Verified sender, e.g. TokenWise <reports@your-verified-domain.com> |
| PUBLIC_BASE_URL | Actual deployment URL; no trailing slash for report/email/OG links |
| BOOKING_URL | Optional real HTTPS booking link; otherwise record call interest |
| NODE_ENV | production on deployed server, requires Supabase for saves and AI |

Run [server/schema.sql](server/schema.sql) once in Supabase SQL Editor. Configure a verified Resend sender and dedicated Groq key. Do not expose any keys in browser code or GitHub.

## Deploy
1. Create a **public** GitHub repo; push the project, including the root Markdown docs and `.github/workflows/ci.yml`.
2. In Render create a Node Web Service from the repo. Build command: `npm ci && npm run build`; start command: `npm start`; health endpoint `/health`; Node 24. A Render Blueprint is included.
3. Set `NODE_ENV=production`, Supabase, Groq and Resend variables in Render. Once service has a URL, set `PUBLIC_BASE_URL` to that HTTPS address and redeploy.
4. Test in an incognito window: manual report, AI intake, public share link, dynamic OG PNG, lead storage and actual email. Free services may cold start.
5. Run Lighthouse mobile against the actual deployed URL, record actual scores and screenshots, check GitHub Actions, then replace pending links above.

## Decisions (five trade-offs)
1. **Vanilla TypeScript + Vite instead of a framework.** Smaller bundle and few dependencies; DOM event handling is manual, so UI state and render paths need care.
2. **Pure cost engine instead of LLM reasoning.** Deterministic, testable results and explicit assumptions; cannot establish quality equivalence without customer evals.
3. **Immutable pricing snapshot instead of live scraping.** Reproducible reports and no runtime price API failures; must recheck changing rates before submission and label annual estimates.
4. **Supabase with local development adapter instead of requiring cloud credentials at first launch.** Easy offline manual demo and durable deployed records; production intentionally refuses lead/AI storage operations when absent.
5. **Unlisted public share links instead of login.** Frictionless sharing and no email in report JSON; workload figures can be sensitive so the app warns before calculation. Contact information is consented and stored separately.

## Evidence and known limits
- [PRICING_SOURCES.md](PRICING_SOURCES.md), [MODEL_TIERS.md](MODEL_TIERS.md), [ARCHITECTURE.md](ARCHITECTURE.md), [PROMPTS.md](PROMPTS.md).
- Official direct DeepSeek pricing lists two model IDs; hosted revisions are offered as additional choices, not falsely described as a third direct API tier. Groq has two standard production generative models here and Qwen preview, excluded from recommendations.
- Current baseline assumes uncached list usage. Actual tokenizer, reasoning, taxes, cache misses, storage, and usage variability can differ. Never assert real savings before evaluation. At most 100k input and 16k output tokens per request.
- AI and Resend live credentials, Supabase production integration, real customer interviews, deployed Lighthouse, public Git and demo video **must be completed by the candidate**. No fictitious build days or user testimonials.
- AI-assisted implementation and truthful candidate reflection belong in [RETRO.md](RETRO.md), with actual efforts in [BUILD_LOG.md](BUILD_LOG.md).
