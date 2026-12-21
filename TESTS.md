# Tests

Run `npm ci`, `npm test`, or `npm run check` (lint, typecheck, tests, production build). Node 24 recommended. Tests are offline, no real API bill.

| File | Automated coverage |
|---|---|
| tests/engine.test.ts | Standard input/output cost arithmetic |
| tests/engine.test.ts | Minimum cache prefix, hit and paid write rate |
| tests/engine.test.ts | Batch eligible percentage on cached cost |
| tests/engine.test.ts | Groq cache/batch non-stack |
| tests/engine.test.ts | Sum of lever savings reconciles baseline minus optimized and commitment |
| tests/engine.test.ts | Frontier tier, no routing |
| tests/engine.test.ts | Unsupported batch/cache |
| tests/engine.test.ts | No negative or fabricated savings |
| tests/engine.test.ts | Multiple lines aggregate |
| tests/engine.test.ts | Routing hypothetical split, exclusivity |
| tests/intake.test.ts | Valid intake and inferred metadata |
| tests/intake.test.ts | Invalid model, missing field, out of range |
| tests/intake.test.ts | Malformed JSON, extra fields, empty input, invalid inferred field |
| tests/intake.test.ts | Maximum lines and numeric type |
| tests/intake.test.ts | Lead consent/honeypot |

## Manual acceptance checklist
- [ ] Local UI: sample/manual submit, edit and reload persistence; mobile keyboard and focus order.
- [ ] Configure Groq dedicated key; valid intake with inferred values; submit only after review. Test missing key and invalid/timeout fallback.
- [ ] Run Supabase schema, create report, open public URL/incognito and verify no lead info; GET OG PNG and inspect.
- [ ] Save email with a verified Resend sender; inspect Supabase private lead, receive actual message, open report. Test email failure message.
- [ ] Check fifth request and sixth request rate limit from same IP; use a test Supabase project for budget cap, not real paid load.
- [ ] Deployed Lighthouse mobile: performance >=85, accessibility >=90, best practices >=90. Record actual results, fix issues, add screenshot.
- [ ] GitHub CI green; inspect output in Actions. This package does not claim remote checks have run.
