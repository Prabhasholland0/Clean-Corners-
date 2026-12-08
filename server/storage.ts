import type { EnquiryRecord, PricingConfig } from '../src/types';
import { DEFAULT_PRICING } from '../src/data/defaultPricing.js';
const cloud = !!process.env.SUPABASE_URL;
function ensureMode() { if (process.env.VERCEL && !cloud) throw new Error('Persistent database configuration is required on Vercel'); }
async function local() { ensureMode(); return import('./local-storage.js'); }
async function request(route: string, method = 'GET', body?: unknown, prefer?: string): Promise<any> {
 const url = process.env.SUPABASE_URL;
 const key = process.env.SUPABASE_SECRET_KEY;
 if (!url || !key) throw new Error('Database server credentials are missing');
 const response = await fetch(`${url}/rest/v1/${route}`, {method, headers:{apikey:key, ...(key.startsWith('eyJ') ? {Authorization:`Bearer ${key}`} : {}), 'Content-Type':'application/json', ...(prefer ? {Prefer:prefer} : {})}, ...(body === undefined ? {} : {body:JSON.stringify(body)}), signal:AbortSignal.timeout(15000)});
 if (!response.ok) throw new Error(`Database request failed (${response.status})`);
 return response.status === 204 ? null : response.json();
}
export async function getPricing(): Promise<PricingConfig> {
 if (!cloud) return (await local()).getPricing();
 const rows = await request('cc_pricing?id=eq.main&select=data');
 if (rows.length) return rows[0].data;
 await request('cc_pricing?on_conflict=id','POST',{id:'main',data:DEFAULT_PRICING},'resolution=ignore-duplicates,return=representation');
 const seeded = await request('cc_pricing?id=eq.main&select=data');
 if (!seeded.length) throw new Error('Pricing initialization failed');
 return seeded[0].data;
}
export async function savePricing(pricing: PricingConfig): Promise<void> {
 if (!cloud) return (await local()).savePricing(pricing);
 await request('cc_pricing?on_conflict=id','POST',{id:'main',data:pricing},'resolution=merge-duplicates,return=representation');
}
export async function getEnquiries(): Promise<EnquiryRecord[]> {
 if (!cloud) return (await local()).getEnquiries();
 const records: EnquiryRecord[] = [];
 for (let offset=0;;offset+=500) { const rows = await request(`cc_enquiries?select=data&order=created_at.desc,id.desc&limit=500&offset=${offset}`); records.push(...rows.map((row: {data:EnquiryRecord})=>row.data)); if(rows.length<500) return records; }
}
export async function findEnquiry(field: 'id' | 'request_id', value: string): Promise<EnquiryRecord | null> {
 if (!cloud) return (await (await local()).getEnquiries()).find(record => (field === 'id' ? record.id : record.requestId) === value) || null;
 const rows = await request(`cc_enquiries?${field}=eq.${encodeURIComponent(value)}&select=data&limit=1`);
 return rows[0]?.data || null;
}
export async function saveEnquiry(record: EnquiryRecord): Promise<EnquiryRecord> {
 if (!cloud) return (await local()).saveEnquiry(record);
 const rows = await request('cc_enquiries?on_conflict=request_id','POST',{id:record.id,request_id:record.requestId,created_at:record.createdAt,data:record},'resolution=ignore-duplicates,return=representation');
 if(rows.length) return rows[0].data;
 const existing = await findEnquiry('request_id',record.requestId);
 if(!existing) throw new Error('Could not verify saved request');
 return existing;
}
export async function updateEnquiry(id: string, updates: Partial<Pick<EnquiryRecord,'status'|'adminNotes'|'appointmentDate'|'appointmentTime'|'assignedTeam'|'followUpDate'|'updatedAt'>>): Promise<EnquiryRecord | null> {
 if (!cloud) return (await local()).updateEnquiry(id,updates);
 return request('rpc/cc_update_enquiry','POST',{record_id:id,patch:updates});
}
