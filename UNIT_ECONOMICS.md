# Unit economics (illustrative business assumptions)

Meterline is fictional; these numbers are planning hypotheses, not company fact. Suppose a qualified mid-sized customer commits to $4,000/month in capacity over 12 months. The annual contract value is $48,000; assume a 25% gross margin after capacity and service cost, yielding $12,000 annual gross profit ($1,000/month). The customer's 20% discount is assumed to be funded by upstream wholesale commitments and efficient routing; it is not the same number as Meterline's gross margin. If utilization is poor, margin shrinks. Assume 12-month retention for conservative payback, ignoring tax and overhead. A healthy target acquisition cost (CAC) below $3,000 gives 3-month gross-margin payback.

## First 100 completed reports
Value founder/engineering time at $30/hour even when ad spend is zero. Assume the following attribution and guesses:

| Channel | Reports | Hours | Imputed cost | Cost/report |
|---|---:|---:|---:|---:|
| Warm outreach + article | 20 | 10 | $300 | $15 |
| Show HN + discussions | 40 | 12 | $360 | $9 |
| Newsletter resource pitches | 20 | 8 | $240 | $12 |
| Case write-up + shares | 20 | 6 | $180 | $9 |
| Total | 100 | 36 | $1,080 | $10.80 |

Add $20/month hosting and email allowance, $4/day theoretical maximum LLM spend (actual expectation << cap), and $60 per completed sales call (two hours). Assume 20% of reports are qualified, 25% of qualified report owners book calls, 20% of calls close. Thus 100 reports yield 20 qualified reports, five calls, one paying customer. Conservative first-month cost: $1,080 + $20 + $120 + five × $60 = $1,520 per customer. Annual gross profit after CAC = $12,000 − $1,520 = $10,480 before overhead. Margin payback ≈1.52 months. CAC by channel at the same 1% report-to-customer rate (plus $300 sales costs per customer) ranges from $1,200 for $9/report to $1,800 for $15/report, excluding shared infrastructure.

## Conversion break-even
Let r = fraction of all reports that book calls, c = close rate per call; cost per report = $12.20 including infrastructure/capped AI. Gross profit per report = r × c × $12,000; sales cost per report = r × $60. Break-even requires r(12,000c−60)>12.20. With c=20%, r>0.522%; at r=5%, c>2.53%. For target $3,000 CAC rather than break-even, require (12.20+60r)/(rc)<3,000; at r=5%, c>10.13%. Validate these rates, procurement friction, churn and actual margin before scaling.

## $1M ARR in 18 months
$1,000,000 / $48,000 annual contract = 20.83, so at least 21 active customers ($1.008M ARR). At 1% report-to-paying conversion, need roughly 2,100 completed reports over 18 months (~117/month). With 10% loss/failed renewals, target 24 signed, 2,400 reports (~134/month), assuming comparable contracts. This is plausible only if report quality generates demand and the team can actually deliver committed capacity. At 0.3% conversion, need 8,000 reports for 24 signed customers, giving a clear reason to prioritize qualification and sales conversion before buying traffic.
