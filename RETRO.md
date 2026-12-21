# Retrospective — candidate completion required

This initial scaffold was generated with AI assistance on 2026-12-21. These notes distinguish observed initial implementation issues from prompts to complete with your own experience. The final brief asks for 150–400 words EACH on five questions; write in your own voice once you have performed the work. Do not present AI-generated notes as personal experience.

## 1. Hardest bug and debugging
Observed during initial scaffold validation: Express 5 types allowed both a string and string array for route parameters, while the report reader expected a string. Type checking found the mismatch. The route was narrowed/normalized so only valid report IDs reach storage. A second environment issue was the tsx CLI trying to create an IPC pipe, which was blocked in the execution environment; switching to Node's --import tsx loader removed the unnecessary IPC dependency.
Expand with the hardest actual bug YOU hit: what you suspected, what commands you ran, what evidence proved the root cause, and why the final change worked. Aim for 150–400 words.

## 2. Decision reversed during the week
Initial design explored treating batch and cache as stackable everywhere. Official Groq documentation explicitly says they cannot stack, so the engine models sequential marginal contributions and chooses the cheaper rate on deferrable requests for non-stacking models. Conservative unsupported-cache cases are omitted instead of inventing savings. This is an observed initial design adjustment, not a claim about your week.
Write about one personal decision you reversed, what alternatives you considered, and what real evidence (test, feedback, measurement) changed your mind. Aim 150–400 words.

## 3. Intake prompt evolution
The current prompt includes a strict catalog allowlist, defaults, field-level inferred markers and validated JSON. Try ambiguous monthly/weekly counts, a model nickname, a malicious instruction inside the description, and no workload. Save actual early/final outputs. A missing model or out-of-range field must trigger a readable manual fallback. No live model run was performed for this scaffold without credentials. Add one real broken input and the change you tested; 150–400 words.

## 4. AI coding tools
Disclose that ChatGPT assisted with reading the assignment, exploring architecture, coding the initial implementation, writing initial documentation and offline testing. The candidate must review the code, run the stack, test real integrations, validate pricing/tiers and do real customer conversations. Do not ask AI to invent hours, commits, interviews, demo results, benchmarks or Lighthouse scores. Describe one specific incorrect AI suggestion you personally caught, how you verified it, and what you changed. 150–400 words.

## 5. Self-rating
Fill out a rating from 1–10 with an evidence-based sentence for each dimension. Explain what is still missing and what you would improve. Do not invent self-ratings before completing the work.
- Discipline: [ ] — [actual evidence]
- Code quality: [ ] — [actual evidence]
- Design sense: [ ] — [actual evidence]
- Problem-solving: [ ] — [actual evidence]
- Product thinking: [ ] — [actual evidence]
