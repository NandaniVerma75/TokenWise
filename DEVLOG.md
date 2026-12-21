# Development log

## Initial implementation notes (AI-assisted starter)
- Catalog: six provider families, 22 entries. DeepSeek direct has two models on the official catalog; two additional hosted variants is clearly marked. Groq preview entry is selectable for analysis but excluded from recommended migrations.
- Cost engine compares mutually exclusive plans and reconciles marginal levers. Google future cache-price changes are not extrapolated.
- Built separate strict schemas, local mock-free manual calculator, server-only Groq and Resend, Supabase SQL migration, dynamic PNG preview and CI.
- Local setup does not claim a live LLM or email transaction without actual keys.
- Design choice: lightweight vanilla TypeScript, original responsive interface.
- Initial compilation found Express 5 route parameters typed as string or string array; narrowing fixed it. Local sandbox tsx CLI IPC was denied; Node --import tsx avoids that dependency on IPC.

## Local validation completed by AI assistant
- 15 automated tests passed, lint and typecheck clean, production build succeeded.
- Browser confirmed sample, localStorage reload, no-key intake message, report creation and a separate public session. Mobile horizontal overflow discovered and fixed; 390px result screenshot rechecked.
- Local report/lead API smoke test, email-disabled response, public PII exclusion and dynamic PNG verified.
- Dependency audit found an outdated Zod release; upgraded to 4.6.7; 15 tests still pass and production dependency audit reports zero known vulnerabilities. Local silent 24-second video included.
- No deployed Lighthouse or live external API integration claims without credentials.

## Development milestones to complete over the real six-day window
1. Initialize Git and personally inspect cost model, then correct any price/model evidence gaps.
2. Run Supabase migration, validate report privacy and persistent daily budget.
3. Configure Groq and test natural-language edge cases; compare prompt outputs.
4. Run Resend recipient test, mobile and keyboard usability; have three real user interviews and implement one concrete improvement from each where practical.
5. Deploy, test incognito/share/OG, run Lighthouse mobile; fix genuine failures and verify CI.
6. Record demo video, fill remaining documentation, verify public GitHub and deployment, submit.

Record actual dates, commits and discoveries in BUILD_LOG.md. These are planned, NOT claimed completed.
