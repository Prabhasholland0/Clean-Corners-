import 'dotenv/config';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { randomUUID, timingSafeEqual } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { getEnquiries, getPricing, saveEnquiry, savePricing, updateEnquiry, findEnquiry } from './storage.js';
import { calculateQuote, indiaDate, startingRate } from '../src/lib/pricing.js';
import type { EnquiryRecord } from '../src/types';
const directory = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json({ limit: '250kb' }));
const secret = process.env.ADMIN_SECRET;
function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = req.header('x-admin-token');
  if (!secret) { res.status(503).json({ error: 'Staff access is not configured. Set ADMIN_SECRET on the server.' }); return; }
  if (!token || Buffer.byteLength(token) !== Buffer.byteLength(secret) || !timingSafeEqual(Buffer.from(token), Buffer.from(secret))) { res.status(401).json({ error: 'Invalid staff credentials.' }); return; }
  next();
}
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value => !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value, 'Enter a valid date');
const optionalDate = z.union([date, z.literal('')]).optional();
const selectionSchema = z.object({ serviceId: z.string(), quantities: z.record(z.string(), z.number().int().min(0).max(100000)), priority: z.boolean(), extraBathrooms: z.number().int().min(0).max(20).optional() });
const enquirySchema = z.object({
  requestId: z.string().uuid(), selection: selectionSchema,
  customerName: z.string().trim().min(2).max(100), phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  address: z.string().trim().min(5).max(500), area: z.string().trim().min(2).max(100),
  preferredDate: date.refine(value => value >= indiaDate(), 'Choose today or a future date'), preferredTimeSlot: z.enum(['Morning: 9am–12pm', 'Afternoon: 1pm–4pm', 'Late afternoon: 4pm–7pm']),
  notes: z.string().max(2000).optional(), estimatedPrice: z.number().finite().nonnegative(),
});
const updateSchema = z.object({
  status: z.enum(['new', 'contacted', 'inspection_scheduled', 'service_confirmed', 'completed', 'cancelled']).optional(),
  adminNotes: z.string().max(5000).optional(), appointmentDate: optionalDate, appointmentTime: z.string().max(100).optional(), assignedTeam: z.string().max(100).optional(), followUpDate: optionalDate,
}).strict();
const price = z.number().finite().nonnegative();
const packageSchema = z.object({ id: z.string().min(1), name: z.string().min(1), unit: z.string(), price, description: z.string(), popular: z.boolean().optional(), features: z.array(z.string()), requiresInspection: z.boolean().optional() });
const serviceSchema = z.object({ id: z.string().min(1), title: z.string().min(1), tagline: z.string(), category: z.enum(['housekeeping', 'deep-cleaning', 'restoration', 'add-on']), badge: z.string().optional(), startingPrice: price, unitLabel: z.string(), summary: z.string(), image: z.string(), inclusions: z.array(z.string()), exclusions: z.array(z.string()), equipment: z.array(z.string()), durationEst: z.string(), inspectionRequired: z.boolean(), minOrderAmount: price, packages: z.array(packageSchema).min(1).refine(items => new Set(items.map(item => item.id)).size === items.length, 'Duplicate package IDs') });
const pricingSchema = z.object({ lastUpdated: z.string(), updatedBy: z.string(), minimumOrderThreshold: price, emergencyFee: price, inspectionPolicy: z.string(), services: z.array(serviceSchema).min(1).refine(items => new Set(items.map(item => item.id)).size === items.length, 'Duplicate service IDs') });
app.get('/api/health', (_req, res) => res.json({ status: 'healthy', businessLocation: 'Sainikpuri, Secunderabad, Telangana – 500094', phones: ['95154 47834', '93914 59522'] }));
app.get('/api/pricing', async (_req, res) => { res.set('Cache-Control', 'no-store').json(await getPricing()); });
app.put('/api/pricing', requireAdmin, async (req, res) => {
  const parsed = pricingSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: 'Check package prices, minimums, and fees. All must be valid nonnegative numbers.', issues: parsed.error.issues }); return; }
  const pricing = { ...parsed.data, lastUpdated: new Date().toISOString(), services: parsed.data.services.map(service => ({ ...service, startingPrice: startingRate(service) })) };
  await savePricing(pricing); res.json({ success: true, pricing });
});
function receipt(res: Response, record: EnquiryRecord, status = 201) { res.status(status).json({ success: true, enquiryId: record.id, type: 'enquiry_received', notice: 'Enquiry received. Our team will contact you to confirm availability, scope, and price. This is not a confirmed appointment.', details: { serviceName: record.serviceName, estimatedPrice: record.estimatedPrice, preferredDate: record.preferredDate, preferredTimeSlot: record.preferredTimeSlot } }); }
app.post('/api/enquiries', async (req, res) => {
  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: 'Please check your request details.', issues: parsed.error.issues.map(issue => ({ field: issue.path.join('.'), message: issue.message })) }); return; }
  const input = parsed.data;
  const existing = await findEnquiry('request_id', input.requestId);
  if (existing) {
    const fields = ['selection', 'customerName', 'phone', 'address', 'area', 'preferredDate', 'preferredTimeSlot', 'notes'] as const;
    if (fields.some(key => !isDeepStrictEqual(existing[key], input[key]))) { res.status(409).json({ error: `An earlier version of this request was already saved as ${existing.id}. Please call us with that reference to change its details.` }); return; }
    receipt(res, existing, 200); return;
  }
  let quote;
  try { quote = calculateQuote(await getPricing(), input.selection); } catch (error) { res.status(400).json({ error: (error as Error).message }); return; }
  if (Math.abs(quote.total - input.estimatedPrice) > 0.01) { res.status(409).json({ error: 'Pricing has changed. Please close this form and refresh the page to review current rates before submitting.' }); return; }
  const record: EnquiryRecord = { ...input, id: `CC-${randomUUID().replace(/-/g, '').toUpperCase()}`, createdAt: new Date().toISOString(), status: 'new', serviceId: quote.service.id, serviceName: quote.service.title, packageName: quote.scope, customScope: quote.scope, estimatedPrice: quote.total };
  const saved = await saveEnquiry(record);
  if (!isDeepStrictEqual(saved.selection, record.selection) || saved.phone !== record.phone || saved.address !== record.address || saved.customerName !== record.customerName || saved.preferredDate !== record.preferredDate || saved.preferredTimeSlot !== record.preferredTimeSlot || saved.notes !== record.notes || saved.area !== record.area) { res.status(409).json({ error: 'This request was already saved with different details. Contact the team to amend it.' }); return; }
  receipt(res, saved);
});
const trackingAttempts = new Map<string, { count: number; until: number }>();
app.post('/api/track-booking', async (req, res) => {
 res.set('Cache-Control', 'no-store');
 const now = Date.now();
 for (const [key, value] of trackingAttempts) if (value.until <= now) trackingAttempts.delete(key);
 const key = req.ip || 'unknown';
 const attempts = trackingAttempts.get(key) || { count: 0, until: now + 60000 };
 attempts.count++; trackingAttempts.set(key, attempts);
 if (attempts.count > 15) { res.set('Retry-After', '60').status(429).json({error:'Too many checks. Please wait a minute and try again.'}); return; }
 const parsed = z.object({reference:z.string().trim().min(4).max(80),phone:z.string().regex(/^[6-9]\d{9}$/)}).safeParse(req.body);
 if (!parsed.success) { res.status(400).json({error:'Enter your booking reference and valid 10-digit mobile number.'}); return; }
 const record = await findEnquiry('id', parsed.data.reference.toUpperCase());
 if (!record || record.phone !== parsed.data.phone) { res.status(404).json({error:'No matching booking found. Check both your reference and booking phone number.'}); return; }
 res.json({id:record.id,status:record.status,serviceName:record.serviceName,estimatedPrice:record.estimatedPrice,preferredDate:record.preferredDate,preferredTimeSlot:record.preferredTimeSlot,...(['service_confirmed','completed'].includes(record.status) ? {appointmentDate:record.appointmentDate,appointmentTime:record.appointmentTime} : {}),updatedAt:record.updatedAt || record.createdAt});
});
app.get('/api/enquiries', requireAdmin, async (_req, res) => res.json(await getEnquiries()));
app.patch('/api/enquiries/:id', requireAdmin, async (req, res) => {
  const parsed = updateSchema.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: 'Invalid status, date, or follow-up fields.' }); return; }
  const current = await findEnquiry('id', String(req.params.id));
  if (!current) { res.status(404).json({ error: 'Enquiry not found.' }); return; }
  const next = { ...current, ...parsed.data };
  if (next.status === 'service_confirmed' && (!next.appointmentDate || !next.appointmentTime?.trim())) { res.status(400).json({ error: 'Save an agreed appointment date and time before confirming.' }); return; }
  const record = await updateEnquiry(String(req.params.id), { ...parsed.data, updatedAt: new Date().toISOString() });
  res.json({ success: true, enquiry: record });
});
app.get('/api/enquiries/export', requireAdmin, async (_req, res) => {
  const fields: (keyof EnquiryRecord)[] = ['id', 'createdAt', 'customerName', 'phone', 'area', 'address', 'serviceName', 'packageName', 'estimatedPrice', 'preferredDate', 'preferredTimeSlot', 'status', 'appointmentDate', 'appointmentTime', 'assignedTeam', 'followUpDate', 'adminNotes'];
  const cell = (value: unknown) => { let text = String(value ?? ''); if (/^[=+@\-\t\r]/.test(text)) text = "'" + text; return '"' + text.replace(/"/g, '""') + '"'; };
  res.type('text/csv').attachment('clean-corners-enquiries.csv').send([fields.join(','), ...(await getEnquiries()).map(record => fields.map(field => cell(record[field])).join(','))].join('\n'));
});
app.get('/api/audit', requireAdmin, (_req, res) => res.json({ status: 'manual_review_required', timestamp: new Date().toISOString(), notice: 'Local checks do not verify public hosting, HTTPS, customer consent, or business claims. Review these before launch.' }));
app.use('/api', (_req, res) => res.status(404).json({ error: 'API route not found' }));
const dist = path.join(directory, '..', 'dist');
if (!process.env.VERCEL && fs.existsSync(dist)) { app.use(express.static(dist)); app.get('/{*path}', (_req, res) => res.sendFile(path.join(dist, 'index.html'))); }
app.use((error: Error, _req: Request, res: Response, _next: NextFunction) => { console.error(error.message); res.status(500).json({ error: 'Unable to save or load data. Please retry or contact the team.' }); });
if (!process.env.VERCEL) app.listen(Number(process.env.PORT || 3001), '127.0.0.1', () => console.log(`Clean Corners running on http://127.0.0.1:${process.env.PORT || 3001}`));

export default app;
