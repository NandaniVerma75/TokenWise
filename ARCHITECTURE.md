# Architecture

TokenWise is a single-process TypeScript web application with a vanilla, accessible browser UI built by Vite, a typed Express API, Zod boundary schemas, a pure deterministic engine, and Supabase Postgres for production persistence. A local file adapter makes first-run manual testing possible without credentials.

```mermaid
flowchart TD
 B[Browser: manual form and localStorage] -->|Optional description| I[POST /api/intake]
 I --> L[IP limiter and byte validation]
 L --> D[(Supabase atomic UTC budget)]
 D --> G[Groq GPT-OSS 20B JSON extraction]
 G --> Z[Zod validation]
 Z --> B
 B -->|Reviewed workload lines| E[Pure cost engine]
 B --> R[POST /api/reports]
 R --> E
 E --> P[(Public report storage)]
 P --> S[GET /r/:id and /api/reports/:id]
 S --> O[GET /og/:id.png + OG metadata]
 B -->|Optional consent and email| C[POST /api/leads]
 C --> Q[(Private lead table)]
 C --> M[Resend transactional message]
```

## Flow and responsibility
1. Manual input and optional natural-language summary are separate. Data stays in local storage; the description alone goes to Groq on explicit Extract. User reviews inferred fields.
2. Server validates schema and recomputes costs from a versioned local catalog; no client-provided monetary figure is trusted. The same pure function runs in the browser for availability if report storage is offline.
3. Report UUID is generated server-side and stores only non-PII structured workloads and engine results; a public URL explicitly discloses that numeric data is shareable. The server injects unique OG tags and rasterizes a dynamic SVG to PNG (1200×630). Emails and company data are stored separately under RLS. Neither table has an anonymous database grant.
4. Lead form validates consent, email, honeypot, optional company/role and interest; insert before attempting email. If email fails, state clearly that the report is saved but email not sent. A call request is recorded as an interest, optional BOOKING_URL enables a genuine booking link. Interest alerts are recorded, no automated price-alert jobs are implemented.

## Cost calculation
Standard text list cost = requests × (inputTokens × inputRate + outputTokens × outputRate) / 1,000,000.
- Generate mutually exclusive plans: keep current; switch to a qualified cheaper model; or retain 70% current and route hypothetical 30% easy items to another model (non-frontier simple tasks). Compare each plan after pricing levers, choose minimum cost. Never add the savings of unused plans.
- Cache only eligible prefixes >=4,096 tokens and >=10 requests. Assume 90% hit/10% miss or billed write. No storage fees are assumed because modeling implicit cache reuse only; where explicit writes are priced (Anthropic, OpenAI), the write cost is included. Hit rate is uncertain.
- Batch eligible fraction at official rate. For providers where stacking is not supported or not verified, take min of cache-only and batch-only rate on eligible traffic. Cache savings precede marginal batch savings.
- Commitment separately applies 20% to remaining modeled spend; total contributions reconcile. Annual figures assume monthly demand and snapshot prices remain constant.
- Input max 100k / output max 16k; this simplification avoids long-context thresholds. Compare text, not multimodal or tools. Same average billed tokens across candidate models; actual tokenizer, thinking, and retries vary.

## Why this stack
TypeScript provides compile-time types and schema validation protects runtime boundaries. Vite with vanilla DOM avoids a heavy framework or prebuilt dashboard, reduces bytes and time-to-interactive, and is enough for a single calculator/report flow. Express supplies JSON body-size limit, straightforward HTTP routing and secure response headers. Supabase managed Postgres is durable on a stateless Render service and RPC supports atomic limits. Resend is a small server-only integration; Groq JSON mode is bounded and does not calculate prices. Separate UI/engine/server makes testing cheap. Resvg generates actual PNG preview without headless browser dependency.

## LLM cost and abuse safety
- 3,000 UTF-8 byte description, 8 workloads, strict Zod parsing, fixed GPT-OSS 20B, max 1,800 completion tokens, no tools, no retries, 12s timeout.
- Groq official model card: 131,072 context, $0.17 input / $0.36 output per 1M. Even charging full context plus 1,800 output is <$0.024; reserve $0.05 per attempt conservatively (80/day = $4.00). Supabase function reserves a call atomically before the upstream call, including failed calls; fail closed on DB failure or exhausted budget. A production instance without Supabase never invokes AI. Use a dedicated project/key with provider spend protections and monitor rates; cap applies to visitor-triggered calls through this app, not other uses of that key. UTC daily window. Free plans may have lower quotas.
- 5 requests/IP/hour on intake and leads, 30 report creates/IP/hour, 120 reads or OG/IP/hour, 32KB JSON body limit. Render uses one trusted reverse-proxy hop; verify forwarded IP behavior on deploy. In-memory limiter resets on restart; global AI budget persists in DB. Honeypot, source-independent validation, no public contact access. Production CSP, no client keys. Do not put .env in Git.
- Local JSON adapter is development-only, not horizontally safe; no real data in local demo.

## 10,000 reports/day
Cache the immutable catalog in CDN, persist centrally with indexes/retention and use object storage/CDN for OG PNGs, queue email delivery with idempotency/opt-out and retries; rate limits in shared Redis/DB across replicas. Add per-IP/ASN bot protection and stronger browser proof for signup. Queue non-critical metrics without storing prompt text. Increase AI cap only after budget approval, not automatically with traffic. Instrument p95, conversion, DB errors and budget denials. Enforce separate jobs for pricing checks and versioned reports with explicit re-run consent.
