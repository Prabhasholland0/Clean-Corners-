import assert from 'node:assert/strict';
process.env.SUPABASE_URL = 'https://database-test.invalid';
process.env.SUPABASE_SECRET_KEY = 'sb_secret_test_only';
process.env.VERCEL = '1';
const storage = await import('../server/storage');
const { DEFAULT_PRICING } = await import('../src/data/defaultPricing');
const responses: unknown[] = [];
const calls: { url: string; init?: RequestInit }[] = [];
const original = globalThis.fetch;
globalThis.fetch = async (url, init) => { calls.push({url:String(url),init}); return new Response(JSON.stringify(responses.shift()), {status:200,headers:{'Content-Type':'application/json'}}); };
try {
 responses.push([{data:DEFAULT_PRICING}]);
 assert.deepEqual(await storage.getPricing(),DEFAULT_PRICING);
 assert.equal((calls[0].init?.headers as Record<string,string>).apikey,'sb_secret_test_only');
 assert.equal('Authorization' in (calls[0].init?.headers || {}),false);
 responses.push([],[],[{data:DEFAULT_PRICING}]);
 assert.deepEqual(await storage.getPricing(),DEFAULT_PRICING);
 const record = {id:'CC-TEST',requestId:'test-id',createdAt:new Date().toISOString()} as any;
 responses.push([{data:record}]); assert.deepEqual(await storage.saveEnquiry(record),record);
 responses.push([],[{data:record}]); assert.deepEqual(await storage.saveEnquiry(record),record);
 responses.push({...record,status:'contacted'});
 assert.equal((await storage.updateEnquiry(record.id,{status:'contacted'}))?.status,'contacted');
 assert.ok(calls.at(-1)?.url.endsWith('/rpc/cc_update_enquiry'));
 responses.push([]); assert.equal(await storage.findEnquiry('id','missing'),null);
 globalThis.fetch = async () => new Response('denied',{status:403});
 await assert.rejects(storage.getPricing(),/Database request failed/);
 console.log('PASS: cloud adapter headers, pricing seeding, duplicate recovery, atomic update RPC, missing record, and database error handling. These are contract tests, not a live database test.');
} finally { globalThis.fetch = original; }
