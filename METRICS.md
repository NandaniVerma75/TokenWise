# Metrics

## North Star
Monthly **qualified, consented optimization opportunities**: unique report owners with modeled monthly savings over $1,000 who voluntarily request a follow-up or call. This is closer to the value of a lead-generation utility than daily active users. Deduplicate email/report combinations in private analytics and treat a modeled estimate as eligibility, not realized savings. A report that honestly concludes an already-efficient stack is still valuable product feedback.

## Three inputs
1. Targeted visitor-to-valid-report completion rate. Denominator: unique qualified landing sessions. Numerator: persisted reports with valid workload lines; filter duplicate refreshes.
2. Share of completed reports crossing $1,000 in estimated savings, with a separate low-savings cohort. This reflects audience relevance, not a goal to inflate recommendations.
3. Qualified report-to-consented contact/call intent conversion. Track report-only, alert-interest, call request and booked calls separately; an email does not automatically equal a booked call.

## Instrumentation proposal
First measure landing visits, calculator started, intake success/failure/manual fallback, validation failures by field (no raw text), persisted report creation, savings band, share link copy/visit, lead consent and delivery outcome. Include price catalog version, coarse provider and task (not full raw workload), time-to-report and source campaign. Use an anonymous session identifier with a short retention window; keep contacts in private tables and opt-in. Avoid recording prompts, actual key values, email addresses in analytics, or public report IDs in third-party trackers. Record qualified call bookings and customer conversion only with explicit CRM integration. Current implementation stores reports and consented leads; this broader analytics plan is proposed, not already implemented.

## Change direction
After 100 relevant visits, if fewer than 10 valid reports complete, prioritize form and intake usability. If fewer than 10% of reports are qualified, refine targeting rather than manipulating cost estimates. If at least 20 qualified reports exist and fewer than 10% consent to follow-up, interview users about trust, privacy and CTA framing. If <10% of booked qualified calls close after sufficient sample size, reconsider the contract and qualification signal. Reassess after a month, not daily.
