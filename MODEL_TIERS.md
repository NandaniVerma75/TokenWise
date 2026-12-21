# Model quality tiers by task

These are ordinal hypotheses, not guaranteed equivalent quality. 1 = Economy (narrow simple tasks); 2 = Capable (ordinary production workloads subject to evaluation); 3 = Frontier (complex nuanced reasoning). Provider benchmarks are not directly comparable. The app filters by requested tier (frontier 3, balanced 2, cheapest 1), context and output limits. The current model remains a fallback. Preview models are excluded from new recommendations.

| Model | Chat | Extract | Summary | Code | RAG | Agents | Evidence and rationale |
|---|---|---|---|---|---|---|---|
| GPT-6.3 Astra | 3 | 3 | 3 | 3 | 3 | 3 | Flagship reasoning; complex coding and research. [Provider evidence](https://developers.openai.com/api/docs/models/gpt-6.3-astra) |
| GPT-6.2 Sol | 3 | 3 | 3 | 3 | 3 | 3 | Higher-capability general reasoning; evaluate complex tasks. [Provider evidence](https://developers.openai.com/api/docs/models) |
| GPT-6.1 Terra | 2 | 3 | 2 | 2 | 2 | 2 | Efficient general writing and tool use; weaker difficult code assumption. [Provider evidence](https://developers.openai.com/api/docs/models) |
| GPT-6 Luna | 1 | 2 | 2 | 1 | 1 | 1 | Focused, repetitive tasks; validate nuanced output. [Provider evidence](https://developers.openai.com/api/docs/models/gpt-6-luna) |
| GPT-5.2 | 3 | 3 | 3 | 3 | 3 | 3 | Previous flagship; supported migration baseline. [Provider evidence](https://developers.openai.com/api/docs/models/gpt-5.2) |
| Claude Fable 5.2 | 3 | 3 | 3 | 3 | 3 | 3 | Most capable Claude, long-horizon agents. [Provider evidence](https://platform.claude.com/docs/en/models/overview) |
| Claude Sonnet 5.5 | 2 | 3 | 3 | 2 | 2 | 2 | Well-scoped coding and enterprise workflows. [Provider evidence](https://platform.claude.com/docs/en/models/sonnet-5-5/overview) |
| Claude Haiku 5.5 | 1 | 2 | 2 | 1 | 1 | 1 | High-volume extraction, classification and routing. [Provider evidence](https://platform.claude.com/docs/en/models/haiku-5-5/overview) |
| Gemini Carbon | 3 | 3 | 3 | 3 | 3 | 3 | Google flagship, advanced reasoning and autonomous agents. [Provider evidence](https://aistudio.google.com/docs/models/gemini-4-carbon) |
| Gemini Neon | 3 | 3 | 3 | 3 | 3 | 3 | Fast frontier reasoning; compare latency on own evals. [Provider evidence](https://aistudio.google.com/docs/models/gemini-4-neon) |
| Gemini 3.8 Flash | 2 | 3 | 2 | 2 | 2 | 2 | Capable Flash; [provider evidence](https://aistudio.google.com/docs/models/gemini-3.8-flash). |
| Gemini 3.5 Flash-Lite | 2 | 2 | 2 | 1 | 2 | 1 | Simple data processing; implicit caching only in estimate. [Provider evidence](https://aistudio.google.com/docs/models/gemini-3.5-flash-lite) |
| Mistral Large 4 | 2 | 3 | 2 | 2 | 2 | 2 | General reasoning and document Q&A; evaluate complex agents. [Provider evidence](https://docs.mistral.ai/models/mistral-large-4-0) |
| Mistral Small 4 | 2 | 2 | 2 | 1 | 2 | 1 | Efficient generalist; cache omitted where sources differ. [Provider evidence](https://docs.mistral.ai/models/mistral-small-4-0-26-03) |
| Ministral 3 (3B) | 1 | 1 | 1 | 1 | 1 | 1 | Compact edge model; narrow, well-defined tasks only. [Provider evidence](https://docs.mistral.ai/models/ministral-3-3b-25-12) |
| DeepSeek V4 Pro | 3 | 3 | 3 | 3 | 3 | 3 | Pro reasoning / tools; conservative peak price. [Provider evidence](https://api-docs.deepseek.com/quick_start/pricing/) |
| DeepSeek V4.1 Flash 1214 · direct | 2 | 2 | 2 | 2 | 2 | 2 | Fast model, peak rates; direct API has only two distinct models. [Provider evidence](https://api-docs.deepseek.com/quick_start/pricing/) |
| V4.1 Flash 1017 · Together | 2 | 2 | 2 | 2 | 2 | 2 | Earlier hosted revision; [provider evidence](https://www.together.ai/pricing). |
| V4.1 Flash 1214 · Together | 2 | 2 | 2 | 2 | 2 | 2 | Hosted DeepSeek variant, not a third direct API tier; validate migration. [Provider evidence](https://www.together.ai/pricing) |
| GPT-OSS 120B | 2 | 3 | 2 | 2 | 2 | 2 | Open-weight reasoning; MMLU 90%, SWE-bench Verified 62.4%. [Provider evidence](https://console.groq.com/docs/model/openai/gpt-oss-120b) |
| Qwen 3.8 27B (preview) | 2 | 2 | 2 | 2 | 2 | 2 | Preview only; never selected automatically for production. [Provider evidence](https://console.groq.com/docs/model/qwen/qwen3.8-27b) |
| GPT-OSS 20B | 1 | 2 | 2 | 2 | 1 | 1 | Compact reasoning; MMLU 85.3%, SWE-bench Verified 60.7%. [Provider evidence](https://console.groq.com/docs/model/openai/gpt-oss-20b) |

## Judgment and validation
For extraction/classification, cheaper models can meet well-scoped schema tasks, hence more permissive placements. Code, RAG and agents require stronger judgment and tool-use reliability; small models are generally tier 1 there. Provider model cards motivate but do not establish exact cross-provider equivalence. Use your own golden set (50–100 representative examples), measure task correctness, JSON validity, failure/retry rate, latency, safety and total cost per successful task. Require no regression for frontier, agreed acceptable tolerance for balanced, and explicit quality acceptance for economy.

Routing is an alternative scenario for non-frontier chat/classification/summarisation/RAG only: a hypothetical 30% easy subset goes to a smaller candidate; 70% stays on the current model. Never apply a full switch and this routing alternative simultaneously. Classification quality is a necessary but insufficient condition; calibrate a classifier and route failures back. No routing recommendation for code/agents/frontier.

DeepSeek direct exposes two distinct models, both explicitly listed. Hosted revisions fill catalog breadth without pretending three direct tiers exist. Groq Qwen is preview-only and is not a recommendation.
