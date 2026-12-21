import {MODELS,getModel,tierFor,tierLabel,type Model,type Tier} from './catalog.js';
import {WorkloadsSchema,type Workload} from './schema.js';
export const COMMIT_DISCOUNT=.2, CACHE_HIT=.9, ROUTE_SHARE=.3, MIN_PREFIX=4096;
export type Lever='downgrade'|'routing'|'caching'|'batch';
export type Mix={model:Model;fraction:number}[];
export const baseCost=(l:Workload,m:Model)=>l.requests*(l.inputTokens*m.input+l.outputTokens*m.output)/1e6;
export function modelCost(l:Workload,m:Model){
 const raw=baseCost(l,m);
 const prefix=Math.floor(l.inputTokens*l.prefixPercent/100);
 const cacheEligible=prefix>=MIN_PREFIX && l.requests>=10 && m.cache!==null;
 const cacheRate=cacheEligible ? CACHE_HIT*(m.cache??m.input)+(1-CACHE_HIT)*(m.write??m.input):m.input;
 const cached=Math.min(raw,l.requests*((l.inputTokens-prefix)*m.input+prefix*cacheRate+l.outputTokens*m.output)/1e6);
 const share=l.batchPercent/100;
 // Cache + batch can stack only where verified. For non-stack providers choose the cheaper rate on deferrable traffic.
 const batched=(1-share)*cached+share*(m.stack?cached*m.batch:Math.min(cached,raw*m.batch));
 return {raw,cached,batched};
}
function mixCost(l:Workload,mix:Mix){
 return mix.reduce((a,p)=>{const c=modelCost(l,p.model);return {raw:a.raw+c.raw*p.fraction,cached:a.cached+c.cached*p.fraction,batched:a.batched+c.batched*p.fraction};},{raw:0,cached:0,batched:0});
}
export function optimizeLine(l:Workload){
 const current=getModel(l.model)!;
 const baseline=baseCost(l,current);
 const threshold:Tier=l.quality==='frontier'?3:l.quality==='balanced'?2:1;
 const fits=(m:Model)=>l.inputTokens+l.outputTokens<=m.context&&l.outputTokens<=m.maxOutput;
 const eligible=MODELS.filter(m=>!m.preview&&fits(m)&&tierFor(m,l.task)>=threshold);
 // Never make the user's current spend worse. The current model is always a safe fallback.
 const options=[...new Map([current,...eligible].map(m=>[m.id,m])).values()].sort((a,b)=>baseCost(l,a)-baseCost(l,b));
 const candidates:{mix:Mix;kind:'keep'|'downgrade'|'routing'}[]=[{mix:[{model:current,fraction:1}],kind:'keep'}];
 for(const m of eligible){if(m.id!==current.id&&baseCost(l,m)<=baseline)candidates.push({mix:[{model:m,fraction:1}],kind:'downgrade'});}
 // Routing retains the difficult 70% on the original model. Only non-frontier workloads permit this hypothetical easy subset.
 if(l.quality!=='frontier'&&l.task!=='agentic'&&l.task!=='code'){
  for(const m of MODELS.filter(m=>!m.preview&&fits(m)&&m.id!==current.id&&tierFor(m,l.task)>=1&&baseCost(l,m)<baseline)){
   candidates.push({mix:[{model:current,fraction:1-ROUTE_SHARE},{model:m,fraction:ROUTE_SHARE}],kind:'routing'});
  }
 }
 const ranked=candidates.map(p=>({...p,cost:mixCost(l,p.mix)})).sort((a,b)=>a.cost.batched-b.cost.batched);
 const chosen=ranked[0]; const route=ranked.find(p=>p.kind==='routing');
 const change=Math.max(0,baseline-chosen.cost.raw);
 const levers:Record<Lever,number>={downgrade:chosen.kind==='downgrade'?change:0,routing:chosen.kind==='routing'?change:0,caching:Math.max(0,chosen.cost.raw-chosen.cost.cached),batch:Math.max(0,chosen.cost.cached-chosen.cost.batched)};
 const optimized=chosen.cost.batched;
 return {workload:l,current:current.name,provider:current.provider,baseline,optimized,savings:baseline-optimized,kind:chosen.kind,
  mix:chosen.mix.map(p=>({id:p.model.id,name:p.model.name,fraction:p.fraction})),levers,
  reason:chosen.kind==='keep'?'Keep the existing model: cheaper eligible plans do not beat its estimated total.':chosen.kind==='routing'?'Route a hypothetical 30% easy subset after evaluation; retain 70% on the current model.':`Replace with ${chosen.mix[0].model.name}: lowest modeled total among task-tier-qualified choices. Validate with your own evals.`,
  routingAlternative:route?{model:route.mix[1].model.name,savings:Math.max(0,baseline-route.cost.batched),split:ROUTE_SHARE}:null,
  options:options.slice(0,3).map(m=>({name:m.name,provider:m.provider,cost:baseCost(l,m),optimized:modelCost(l,m).batched,tier:tierLabel(tierFor(m,l.task)),qualifies:tierFor(m,l.task)>=threshold,note:m.note,source:m.source}))
 };
}
export function optimize(input:unknown){
 const lines=WorkloadsSchema.parse(input).map(optimizeLine);
 const current=lines.reduce((s,l)=>s+l.baseline,0),optimized=lines.reduce((s,l)=>s+l.optimized,0);
 const levers=lines.reduce((a,l)=>{for(const k of Object.keys(a) as Lever[])a[k]+=l.levers[k];return a;},{downgrade:0,routing:0,caching:0,batch:0});
 const savings=Math.max(0,current-optimized),committed=optimized*COMMIT_DISCOUNT;
 return {lines,current,optimized,savings,annual:savings*12,percent:current?100*savings/current:0,committed,withCommit:optimized-committed,annualWithCommit:(savings+committed)*12,levers};
}
export type Report=ReturnType<typeof optimize>;
