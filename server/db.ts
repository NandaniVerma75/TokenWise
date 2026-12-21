import 'dotenv/config';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {existsSync,mkdirSync,readFileSync,writeFileSync,renameSync} from 'node:fs';
import {randomUUID} from 'node:crypto';
import path from 'node:path';
import type {Report} from '../src/engine.js';
import type {z} from 'zod';
import type {LeadSchema} from '../src/schema.js';
export type SavedReport={id:string;created_at:string;report:Report};
const dir=path.resolve('data');
const url=process.env.SUPABASE_URL?.replace(/\/$/,'');
const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
export const cloudConfigured=Boolean(url&&key);
const production=process.env.NODE_ENV==='production';
async function db(route:string,init:RequestInit={}){
 if(!url||!key)throw Error('Supabase is not configured');
 const res=await fetch(url+'/rest/v1/'+route,{...init,headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=minimal',...init.headers},signal:AbortSignal.timeout(8000)});
 if(!res.ok)throw Error('Database unavailable ('+res.status+')');
 return res.status===204||res.headers.get('content-length')==='0'?null:await res.json();
}
export async function saveReport(report:Report):Promise<SavedReport>{
 const row={id:randomUUID(),created_at:new Date().toISOString(),report};
 if(cloudConfigured)await db('reports',{method:'POST',body:JSON.stringify(row)});
 else {if(production)throw Error('Production storage is not configured');await mkdir(dir,{recursive:true});await writeFile(path.join(dir,row.id+'.json'),JSON.stringify(row),{flag:'wx'});}
 return row;
}
export async function getReport(id:string):Promise<SavedReport|null>{
 if(!/^[0-9a-f-]{36}$/i.test(id))return null;
 if(cloudConfigured){const rows=await db('reports?id=eq.'+encodeURIComponent(id)+'&select=id,created_at,report');return rows?.[0]??null;}
 if(production)return null;
 try{return JSON.parse(await readFile(path.join(dir,id+'.json'),'utf8'));}catch{return null;}
}
export async function saveLead(lead:z.infer<typeof LeadSchema>){
 const row={id:randomUUID(),report_id:lead.reportId,email:lead.email.toLowerCase(),company:lead.company||null,role:lead.role||null,spend_band:lead.spendBand||null,interest:lead.interest,consent:lead.consent,created_at:new Date().toISOString()};
 if(cloudConfigured)await db('leads',{method:'POST',body:JSON.stringify(row)});
 else {if(production)throw Error('Production storage is not configured');await mkdir(dir,{recursive:true});await writeFile(path.join(dir,'lead-'+row.id+'.json'),JSON.stringify(row),{flag:'wx'});}
}
export const MAX_DAILY_CALLS=80;
export async function reserveIntake():Promise<boolean>{
 if(cloudConfigured)return (await db('rpc/reserve_intake',{method:'POST',body:'{}'}))===true;
 // A production deployment must share a durable atomic budget; no fallback there.
 if(production)return false;
 mkdirSync(dir,{recursive:true});const file=path.join(dir,'budget.json');const day=new Date().toISOString().slice(0,10);
 let counter={day,count:0};
 if(existsSync(file)){const value=JSON.parse(readFileSync(file,'utf8'));if(value.day===day)counter=value;}
 if(counter.count>=MAX_DAILY_CALLS)return false;
 counter.count++;writeFileSync(file+'.tmp',JSON.stringify(counter));renameSync(file+'.tmp',file);return true;
}
