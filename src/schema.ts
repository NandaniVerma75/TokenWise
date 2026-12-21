import {z} from 'zod';
import {getModel, TASKS,QUALITY} from './catalog.js';
export const fieldNames=['model','requests','inputTokens','outputTokens','task','quality','prefixPercent','batchPercent'] as const;
export const LineSchema=z.object({
  model:z.string().refine(id=>!!getModel(id),'Unknown model'),
  requests:z.number().int().min(1).max(100_000_000),
  inputTokens:z.number().int().min(1).max(100_000),
  outputTokens:z.number().int().min(0).max(16_000),
  task:z.enum(TASKS),quality:z.enum(QUALITY),
  prefixPercent:z.number().min(0).max(100),batchPercent:z.number().min(0).max(100)
}).strict().superRefine((l,ctx)=>{const m=getModel(l.model);if(m && (l.inputTokens+l.outputTokens>m.context || l.outputTokens>m.maxOutput))ctx.addIssue({code:z.ZodIssueCode.custom,message:'Token counts exceed model context/output limit'});});
export const WorkloadsSchema=z.array(LineSchema).min(1).max(8);
export const IntakeSchema=z.object({lines:z.array(z.object({workload:LineSchema,inferred:z.array(z.enum(fieldNames)).max(8)}).strict()).min(1).max(8)}).strict();
export const LeadSchema=z.object({reportId:z.string().uuid(),email:z.string().email().max(254),company:z.string().trim().max(100).optional(),role:z.string().trim().max(100).optional(),spendBand:z.enum(['','under-500','500-2000','2000-10000','10000+']).optional(),interest:z.enum(['report','call','alerts']),consent:z.literal(true),website:z.string().max(0).optional()}).strict();
export type Workload=z.infer<typeof LineSchema>;
export type Intake=z.infer<typeof IntakeSchema>;
export const defaultLine:Workload={model:'gpt-6.3-astra',requests:100000,inputTokens:2000,outputTokens:400,task:'chat',quality:'balanced',prefixPercent:40,batchPercent:20};
export const exampleLines:Workload[]=[{...defaultLine,requests:500000,inputTokens:3000,outputTokens:500,task:'chat',prefixPercent:60,batchPercent:10},{...defaultLine,model:'claude-sonnet-5-5',requests:200000,inputTokens:1000,outputTokens:100,task:'classification',quality:'cheapest',prefixPercent:20,batchPercent:90}];
