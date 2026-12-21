export const TASKS = ['chat','classification','summarisation','code','rag','agentic'] as const;
export const QUALITY = ['frontier','balanced','cheapest'] as const;
export type Task = typeof TASKS[number];
export type Quality = typeof QUALITY[number];
export type Tier = 1|2|3;
export type Model = {
  id:string; provider:string; name:string; input:number; output:number;
  cache:number|null; write:number|null; batch:number; stack:boolean;
  tiers:readonly [Tier,Tier,Tier,Tier,Tier,Tier]; source:string; evidence:string;
  note:string; context:number; maxOutput:number; preview?:boolean;
};
export const PRICE_DATE='2026-12-21';
const open='https://developers.openai.com/api/docs/pricing';
const claude='https://platform.claude.com/docs/en/models/';
const google='https://aistudio.google.com/docs/pricing';
const mistral='https://docs.mistral.ai/inference/pricing';
const deep='https://api-docs.deepseek.com/quick_start/pricing/';
const groq='https://console.groq.com/docs/model/';
export const MODELS:Model[]=[
 {id:'gpt-6.3-astra',provider:'OpenAI',name:'GPT-6.3 Astra',input:8,output:40,cache:.4,write:10,batch:.5,stack:true,tiers:[3,3,3,3,3,3],source:open,evidence:'https://developers.openai.com/api/docs/models/gpt-6.3-astra',note:'Flagship reasoning; complex coding and research.',context:1050000,maxOutput:128000},
 {id:'gpt-6.2-sol',provider:'OpenAI',name:'GPT-6.2 Sol',input:2,output:10,cache:.1,write:2.5,batch:.5,stack:true,tiers:[3,3,3,3,3,3],source:open,evidence:'https://developers.openai.com/api/docs/models',note:'Higher-capability general reasoning; evaluate complex tasks.',context:1050000,maxOutput:128000},
 {id:'gpt-6.1-terra',provider:'OpenAI',name:'GPT-6.1 Terra',input:1,output:5,cache:.05,write:1.25,batch:.5,stack:true,tiers:[2,3,2,2,2,2],source:open,evidence:'https://developers.openai.com/api/docs/models',note:'Efficient general writing and tool use; weaker difficult code assumption.',context:1050000,maxOutput:128000},
 {id:'gpt-6-luna',provider:'OpenAI',name:'GPT-6 Luna',input:.1,output:.5,cache:.01,write:.125,batch:.5,stack:true,tiers:[1,2,2,1,1,1],source:open,evidence:'https://developers.openai.com/api/docs/models/gpt-6-luna',note:'Focused, repetitive tasks; validate nuanced output.',context:1050000,maxOutput:128000},
 {id:'gpt-5.2',provider:'OpenAI',name:'GPT-5.2',input:1.75,output:14,cache:.175,write:null,batch:.5,stack:true,tiers:[3,3,3,3,3,3],source:open,evidence:'https://developers.openai.com/api/docs/models/gpt-5.2',note:'Previous flagship; supported migration baseline.',context:400000,maxOutput:128000},
 {id:'claude-fable-5-2',provider:'Anthropic',name:'Claude Fable 5.2',input:8,output:40,cache:.2,write:10,batch:.5,stack:true,tiers:[3,3,3,3,3,3],source:claude+'fable-5-2/overview',evidence:claude+'overview',note:'Most capable Claude, long-horizon agents.',context:1000000,maxOutput:128000},
 {id:'claude-sonnet-5-5',provider:'Anthropic',name:'Claude Sonnet 5.5',input:2,output:10,cache:.1,write:2.5,batch:.5,stack:true,tiers:[2,3,3,2,2,2],source:claude+'sonnet-5-5/overview',evidence:claude+'sonnet-5-5/overview',note:'Well-scoped coding and enterprise workflows.',context:1000000,maxOutput:128000},
 {id:'claude-haiku-5-5',provider:'Anthropic',name:'Claude Haiku 5.5',input:.1,output:.5,cache:.01,write:.125,batch:.5,stack:true,tiers:[1,2,2,1,1,1],source:claude+'haiku-5-5/overview',evidence:claude+'haiku-5-5/overview',note:'High-volume extraction, classification and routing.',context:1000000,maxOutput:128000},
 {id:'gemini-4-carbon',provider:'Google',name:'Gemini Carbon',input:4,output:20,cache:.2,write:null,batch:.5,stack:true,tiers:[3,3,3,3,3,3],source:google+'#gemini-4-carbon',evidence:'https://aistudio.google.com/docs/models/gemini-4-carbon',note:'Google flagship, advanced reasoning and autonomous agents.',context:1000000,maxOutput:128000},
 {id:'gemini-4-neon',provider:'Google',name:'Gemini Neon',input:3,output:15,cache:.15,write:null,batch:.5,stack:true,tiers:[3,3,3,3,3,3],source:google+'#gemini-4-neon',evidence:'https://aistudio.google.com/docs/models/gemini-4-neon',note:'Fast frontier reasoning; compare latency on own evals.',context:1000000,maxOutput:128000},
 {id:'gemini-3.8-flash',provider:'Google',name:'Gemini 3.8 Flash',input:.75,output:3.75,cache:.075,write:null,batch:.5,stack:true,tiers:[2,3,2,2,2,2],source:google+'#gemini-3.8-flash',evidence:'https://aistudio.google.com/docs/models/gemini-3.8-flash',note:'Capable Flash; promotional rate through Dec 31, 2026.',context:1000000,maxOutput:64000},
 {id:'gemini-3.5-flash-lite',provider:'Google',name:'Gemini 3.5 Flash-Lite',input:.3,output:2.5,cache:.03,write:null,batch:.5,stack:true,tiers:[2,2,2,1,2,1],source:google+'#gemini-3.5-flash-lite',evidence:'https://aistudio.google.com/docs/models/gemini-3.5-flash-lite',note:'Simple data processing; implicit caching only in estimate.',context:1000000,maxOutput:64000},
 {id:'mistral-large-4',provider:'Mistral',name:'Mistral Large 4',input:.7,output:2.1,cache:.07,write:null,batch:.5,stack:false,tiers:[2,3,2,2,2,2],source:mistral,evidence:'https://docs.mistral.ai/models/mistral-large-4-0',note:'General reasoning and document Q&A; evaluate complex agents.',context:256000,maxOutput:32000},
 {id:'mistral-small-4',provider:'Mistral',name:'Mistral Small 4',input:.15,output:.6,cache:null,write:null,batch:.5,stack:false,tiers:[2,2,2,1,2,1],source:mistral,evidence:'https://docs.mistral.ai/models/mistral-small-4-0-26-03',note:'Efficient generalist; cache omitted where sources differ.',context:256000,maxOutput:32000},
 {id:'ministral-3b',provider:'Mistral',name:'Ministral 3 (3B)',input:.1,output:.1,cache:null,write:null,batch:.5,stack:false,tiers:[1,1,1,1,1,1],source:mistral,evidence:'https://docs.mistral.ai/models/ministral-3-3b-25-12',note:'Compact edge model; narrow, well-defined tasks only.',context:256000,maxOutput:32000},
 {id:'deepseek-v4-pro',provider:'DeepSeek',name:'DeepSeek V4 Pro',input:1.32,output:3.96,cache:.044,write:null,batch:1,stack:false,tiers:[3,3,3,3,3,3],source:deep,evidence:deep,note:'Pro reasoning / tools; conservative peak price.',context:1000000,maxOutput:128000},
 {id:'deepseek-flash',provider:'DeepSeek',name:'DeepSeek V4.1 Flash 1214 · direct',input:.3,output:1.2,cache:.006,write:null,batch:1,stack:false,tiers:[2,2,2,2,2,2],source:deep,evidence:deep,note:'Fast model, peak rates; direct API has only two distinct models.',context:1000000,maxOutput:128000},
 {id:'deepseek-together-1017',provider:'DeepSeek',name:'V4.1 Flash 1017 · Together',input:.3,output:1.2,cache:.006,write:null,batch:1,stack:false,tiers:[2,2,2,2,2,2],source:'https://www.together.ai/pricing',evidence:'https://www.together.ai/pricing',note:'Earlier hosted DeepSeek Flash revision; not a separate direct tier.',context:114688,maxOutput:32000},
 {id:'deepseek-together-1214',provider:'DeepSeek',name:'V4.1 Flash 1214 · Together',input:.24,output:.96,cache:.0048,write:null,batch:1,stack:false,tiers:[2,2,2,2,2,2],source:'https://www.together.ai/pricing',evidence:'https://www.together.ai/pricing',note:'Hosted DeepSeek variant, not a third direct API tier; validate migration.',context:114688,maxOutput:32000},
 {id:'openai/gpt-oss-120b',provider:'Groq (open-weight)',name:'GPT-OSS 120B',input:.33,output:.71,cache:.17,write:null,batch:.5,stack:false,tiers:[2,3,2,2,2,2],source:groq+'openai/gpt-oss-120b',evidence:groq+'openai/gpt-oss-120b',note:'Open-weight reasoning; MMLU 90%, SWE-bench Verified 62.4%.',context:131072,maxOutput:65536},
 {id:'qwen/qwen3.8-27b',provider:'Groq (open-weight)',name:'Qwen 3.8 27B (preview)',input:.8,output:4,cache:null,write:null,batch:1,stack:false,tiers:[2,2,2,2,2,2],source:groq+'qwen/qwen3.8-27b',evidence:groq+'qwen/qwen3.8-27b',note:'Preview only; never selected automatically for production.',context:131072,maxOutput:16384,preview:true},
 {id:'openai/gpt-oss-20b',provider:'Groq (open-weight)',name:'GPT-OSS 20B',input:.17,output:.36,cache:.09,write:null,batch:.5,stack:false,tiers:[1,2,2,2,1,1],source:groq+'openai/gpt-oss-20b',evidence:groq+'openai/gpt-oss-20b',note:'Compact reasoning; MMLU 85.3%, SWE-bench Verified 60.7%.',context:131072,maxOutput:65536}
];
export const PROVIDERS=[...new Set(MODELS.map(m=>m.provider))];
export const taskLabels:Record<Task,string>={chat:'Chat / assistant',classification:'Classification / extraction',summarisation:'Summarisation',code:'Code generation',rag:'RAG / Q&A',agentic:'Agentic / multi-step'};
export const qualityLabels:Record<Quality,string>={frontier:'Must stay frontier',balanced:'Good enough is fine',cheapest:'Cheapest that works'};
export const tierLabel=(t:Tier)=>({1:'Economy',2:'Capable',3:'Frontier'})[t];
export const getModel=(id:string)=>MODELS.find(m=>m.id===id);
export const tierFor=(m:Model,t:Task)=>m.tiers[TASKS.indexOf(t)];
