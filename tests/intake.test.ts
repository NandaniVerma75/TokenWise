import test from 'node:test';
import assert from 'node:assert/strict';
import {parseIntake} from '../server/intake.js';
import {defaultLine,WorkloadsSchema,LeadSchema} from '../src/schema.js';
test('valid JSON intake with explicit inferred marks',()=>{const data={lines:[{workload:defaultLine,inferred:['requests','inputTokens']}]};assert.deepEqual(parseIntake(JSON.stringify(data)),data);});
test('reject invalid model, missing fields and out-of-range percent',()=>{for(const line of [{...defaultLine,model:'unknown'},{...defaultLine,prefixPercent:101},{...defaultLine,requests:undefined}])assert.throws(()=>parseIntake({lines:[{workload:line,inferred:[]}]}));});
test('reject malformed response, empty or extra fields',()=>{assert.throws(()=>parseIntake('{oops'));assert.throws(()=>parseIntake({lines:[]}));assert.throws(()=>parseIntake({lines:[{workload:defaultLine,inferred:['invented']}]}));assert.throws(()=>parseIntake({lines:[{workload:defaultLine,inferred:[],email:'a@b.co'}]}));});
test('validate max workload count and numeric types',()=>{assert.equal(WorkloadsSchema.safeParse(Array(9).fill(defaultLine)).success,false);assert.equal(WorkloadsSchema.safeParse([{...defaultLine,requests:'1000'}]).success,false);});
test('lead requires consent and rejects honeypot',()=>{const base={reportId:'f1a4d26e-b79d-41ae-835b-f672edb13412',email:'hello@example.com',interest:'report',consent:true,website:''};assert.equal(LeadSchema.safeParse(base).success,true);assert.equal(LeadSchema.safeParse({...base,consent:false}).success,false);assert.equal(LeadSchema.safeParse({...base,website:'spam'}).success,false);});
