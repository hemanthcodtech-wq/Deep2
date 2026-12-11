import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { query } from '../db/pool.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please try again later.' },
});

const enquirySchema = z.object({
  fullName: z.string().trim().min(2).max(160),
  phone: z.string().trim().min(8).max(32),
  email: z.string().trim().email().max(180),
  serviceCategory: z.string().trim().min(1).max(80),
  specificService: z.string().trim().max(120).optional().default(''),
  propertyLocation: z.string().trim().max(200).optional().default(''),
  message: z.string().trim().max(2000).optional().default(''),
  source: z.string().trim().max(120).optional().default(''),
});

const quoteSchema = z.object({
  category: z.string().trim().min(1).max(80),
  specificService: z.string().trim().min(1).max(120),
  propertyType: z.string().trim().min(2).max(120),
  propertySize: z.string().trim().min(1).max(120),
  location: z.string().trim().min(2).max(200),
  preferredDate: z.string().trim().max(40).optional().default(''),
  additionalRequirements: z.string().trim().max(2000).optional().default(''),
  fullName: z.string().trim().min(2).max(160),
  phone: z.string().trim().min(8).max(32),
  email: z.string().trim().email().max(180),
  preferredContact: z.string().trim().min(2).max(40),
  source: z.string().trim().max(120).optional().default(''),
});

router.post('/enquiries', formLimiter, async (req, res, next) => {
  try {
    const parsed = enquirySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Invalid enquiry fields.',
      });
    }
    const d = parsed.data;
    const { rows } = await query(
      `
        INSERT INTO enquiries (
          full_name, phone, email, service_category, specific_service, property_location, message, source
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
        RETURNING id, created_at;
      `,
      [
        d.fullName,
        d.phone,
        d.email,
        d.serviceCategory,
        d.specificService,
        d.propertyLocation,
        d.message,
        d.source,
      ]
    );
    return res.status(201).json({ success: true, enquiry: rows[0] });
  } catch (err) {
    return next(err);
  }
});

router.post('/quote-requests', formLimiter, async (req, res, next) => {
  try {
    const parsed = quoteSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Invalid quote request fields.',
      });
    }
    const d = parsed.data;
    const { rows } = await query(
      `
        INSERT INTO quote_requests (
          category, specific_service, property_type, property_size, location,
          preferred_date, additional_requirements, full_name, phone, email, preferred_contact, source
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
        RETURNING id, created_at;
      `,
      [
        d.category,
        d.specificService,
        d.propertyType,
        d.propertySize,
        d.location,
        d.preferredDate,
        d.additionalRequirements,
        d.fullName,
        d.phone,
        d.email,
        d.preferredContact,
        d.source,
      ]
    );
    return res.status(201).json({ success: true, quoteRequest: rows[0] });
  } catch (err) {
    return next(err);
  }
});

router.get('/admin/enquiries', requireAdmin, async (_req, res, next) => {
  try {
    const { rows } = await query(`SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 200`);
    return res.json({ success: true, enquiries: rows });
  } catch (err) {
    return next(err);
  }
});

router.get('/admin/quote-requests', requireAdmin, async (_req, res, next) => {
  try {
    const { rows } = await query(`SELECT * FROM quote_requests ORDER BY created_at DESC LIMIT 200`);
    return res.json({ success: true, quoteRequests: rows });
  } catch (err) {
    return next(err);
  }
});

export default router;
