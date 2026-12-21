import 'dotenv/config';
import express from 'express';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {Resvg} from '@resvg/resvg-js';
import {ZodError} from 'zod';
import {optimize} from '../src/engine.js';
import {LeadSchema} from '../src/schema.js';
import {getReport,saveReport,saveLead,reserveIntake,cloudConfigured} from './db.js';
import {extract,MAX_DESCRIPTION_BYTES} from './intake.js';
const app=express();
const prod=process.env.NODE_ENV==="production";
const dev=process.argv.includes("--dev");
if(prod && process.env.RENDER)app.set('trust proxy',1);
app.disable('x-powered-by');
app.use((_req,res,next)=>{res.set({'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Permissions-Policy':'camera=(), microphone=(), geolocation=()'});if(prod)res.set('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");next();});
app.use(express.json({limit:'32kb'}));
const counters=new Map<string,{n:number,end:number}>();
function limit(scope:string,max:number,windowMs=3600000):express.RequestHandler{
 return (req,res,next)=>{const now=Date.now();if(counters.size>10000){for(const [k,v] of counters)if(v.end<now)counters.delete(k);if(counters.size>10000){res.status(503).json({error:'Traffic limit reached. Try later.'});return;}}
 const k=scope+':'+req.ip;const v=counters.get(k);const entry=v&&v.end>now?v:{n:0,end:now+windowMs};entry.n++;counters.set(k,entry);if(entry.n>max){res.status(429).json({error:'Too many requests. Try again later.'});return;}next();};
}
const baseUrl=(_req:express.Request)=>process.env.PUBLIC_BASE_URL?.replace(/\/$/,'')||process.env.RENDER_EXTERNAL_URL||('http://localhost:'+ (process.env.PORT||3000));
const safe=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const money=(v:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(v);
app.get('/health',(_req,res)=>res.json({status:'ok',storage:cloudConfigured?'supabase':'local',ai:Boolean(process.env.GROQ_API_KEY),email:Boolean(process.env.RESEND_API_KEY&&process.env.EMAIL_FROM)}));
app.get('/api/config',(_req,res)=>res.json({aiEnabled:Boolean(process.env.GROQ_API_KEY)&&(!prod||cloudConfigured),bookingUrl:process.env.BOOKING_URL?.startsWith('https://')?process.env.BOOKING_URL:null}));
app.post('/api/intake',limit('intake',5),async(req,res)=>{
 const description=req.body?.description;
 if(typeof description!=='string'||description.trim().length<5||Buffer.byteLength(description,'utf8')>MAX_DESCRIPTION_BYTES){res.status(400).json({error:'Enter 5–3000 bytes of workload description.'});return;}
 if(!process.env.GROQ_API_KEY){res.status(503).json({error:'AI intake is not configured. Please use the manual fields.'});return;}
 try{if(!await reserveIntake()){res.status(429).json({error:'AI daily budget reached. Manual estimate is still available.'});return;}
 res.json(await extract(description,process.env.GROQ_API_KEY));}
 catch{res.status(502).json({error:'AI could not extract valid fields in time. Please fill the manual form instead.'});}
});
app.post('/api/reports',limit('report',30),async(req,res)=>{
 try{const report=optimize(req.body?.lines);const saved=await saveReport(report);res.status(201).json(saved);}
 catch(e){if(e instanceof ZodError)res.status(400).json({error:'Check required fields and token/percentage limits.'});else res.status(503).json({error:'Report storage unavailable; you can still calculate locally.'});}
});
app.get('/api/reports/:id',limit('read',120),async(req,res)=>{
 try{const row=await getReport(String(req.params.id));if(!row){res.status(404).json({error:'Report not found.'});return;}res.json(row);}
 catch{res.status(503).json({error:'Report storage unavailable'});}
});
app.post('/api/leads',limit('lead',5),async(req,res)=>{
 try{const lead=LeadSchema.parse(req.body);if(!await getReport(lead.reportId)){res.status(404).json({error:'Report not found'});return;}
 await saveLead(lead);
 const link=baseUrl(req)+'/r/'+lead.reportId;
 if(!process.env.RESEND_API_KEY||!process.env.EMAIL_FROM){res.status(201).json({saved:true,emailSent:false,message:'Saved. Email delivery is not configured; copy the report link.'});return;}
 let sent=false;try{const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.EMAIL_FROM,to:[lead.email],subject:'Your TokenWise savings report',text:'Your report is ready: '+link+'\nThis link is public; it contains no email or company details. Estimates are not guaranteed.'}),signal:AbortSignal.timeout(8000)});sent=response.ok;}catch{/* report remains saved */}
 res.status(201).json({saved:true,emailSent:sent,message:sent?'Report saved and email sent.':'Report saved, but email could not be delivered. Copy your link.'});
 }catch(e){res.status(e instanceof ZodError?400:503).json({error:e instanceof ZodError?'Enter a valid email and accept the privacy notice.':'Unable to save your email right now.'});}
});
const ogSvg=(savings:number,current:number)=>`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#102b24"/><rect x="45" y="45" width="1110" height="540" rx="30" fill="#173b31" stroke="#477762" stroke-width="2"/><text x="90" y="125" font-family="DejaVu Sans" font-size="38" fill="#c7f5cf" font-weight="bold">TokenWise / LLM Cost Optimizer</text><text x="90" y="225" font-family="DejaVu Sans" font-size="30" fill="#dbeae1">Estimated annual savings</text><text x="90" y="365" font-family="DejaVu Sans" font-size="100" font-weight="bold" fill="#ccf779">${safe(money(savings))}</text><text x="90" y="448" font-family="DejaVu Sans" font-size="32" fill="#dbeae1">Current monthly spend: ${safe(money(current))}</text><text x="90" y="520" font-family="DejaVu Sans" font-size="24" fill="#dbeae1">Model routing · caching · batch pricing | estimate, not guarantee</text></svg>`;
app.get('/og/:id.png',limit('og',120),async(req,res)=>{
 try{const row=await getReport(String(req.params.id));if(!row){res.sendStatus(404);return;}const img=new Resvg(ogSvg(row.report.annual,row.report.current),{font:{loadSystemFonts:true,defaultFontFamily:'DejaVu Sans'}}).render().asPng();res.type('png').set('Cache-Control','public, max-age=86400').send(Buffer.from(img));}
 catch{res.sendStatus(503);}
});
const vite=!dev?null:await (await import('vite')).createServer({server:{middlewareMode:true},appType:'custom'});
if(!dev)app.use(express.static(path.resolve('dist'),{index:false,maxAge:'1h'}));else if(vite)app.use(vite.middlewares);
app.get(['/','/r/:id'],async(req,res)=>{
 try{
 let html=await readFile(path.resolve(dev?"index.html":"dist/index.html"),'utf8');
 const id=typeof req.params.id==="string"?req.params.id:undefined;
 if(id){const row=await getReport(id);if(!row){res.status(404).type('html').send('<h1>Report not found</h1><p><a href="/">Make a new report</a></p>');return;}
 const title='TokenWise: '+money(row.report.annual)+' estimated annual savings';
 const url=baseUrl(req)+'/r/'+id;const image=baseUrl(req)+'/og/'+id+'.png';
 const tags=`<meta property="og:title" content="${safe(title)}"><meta property="og:description" content="Explore this LLM cost optimization report."><meta property="og:type" content="website"><meta property="og:url" content="${safe(url)}"><meta property="og:image" content="${safe(image)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${safe(title)}"><meta name="twitter:description" content="Explore LLM savings."><meta name="twitter:image" content="${safe(image)}">`;
 html=html.replace('<!-- OG -->',tags).replace('<title>TokenWise | LLM Cost Optimizer</title>','<title>'+safe(title)+'</title>');
 }
 if(vite)html=await vite.transformIndexHtml(req.originalUrl,html);
 res.type('html').send(html);
 }catch{res.status(503).send('Page temporarily unavailable.');}
});
app.use((_req,res)=>res.status(404).json({error:'Not found'}));
app.use((err:unknown,_req:express.Request,res:express.Response,_next:express.NextFunction)=>{const status=typeof err==='object'&&err!==null&&'status' in err?Number(err.status):500;res.status(status>=400&&status<600?status:500).json({error:'Invalid request or server error.'});});
app.listen(Number(process.env.PORT||3000),'0.0.0.0',()=>console.log('TokenWise listening on port '+(process.env.PORT||3000)));
