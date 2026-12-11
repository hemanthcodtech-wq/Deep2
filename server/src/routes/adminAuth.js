import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { query } from '../db/pool.js';
import { ADMIN_COOKIE_NAME, getJwtSecret, requireAdmin } from '../middleware/auth.js';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many login attempts. Please wait 15 minutes.' },
});

const loginSchema = z.object({
  email: z.string().trim().email('Valid email required.'),
  password: z.string().min(6, 'Password required.'),
});

const isSecureProduction =
  process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);

function getCookieOptions() {
  return {
    httpOnly: true,
    sameSite: isSecureProduction ? 'none' : 'lax',
    secure: isSecureProduction,
    maxAge: 12 * 60 * 60 * 1000,
  };
}

router.post('/login', loginLimiter, async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Invalid credentials format.',
      });
    }

    const email = parsed.data.email.toLowerCase();
    const { rows } = await query(
      `SELECT id, name, email, password_hash, role FROM admin_users WHERE email = $1 LIMIT 1`,
      [email]
    );

    const user = rows[0];
    if (!user || user.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Invalid admin email or password.' });
    }

    const valid = await bcrypt.compare(parsed.data.password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ success: false, message: 'Invalid admin email or password.' });
    }

    const token = jwt.sign(
      { sub: user.id, email: user.email, name: user.name, role: user.role },
      getJwtSecret(),
      { expiresIn: '12h' }
    );

    res.cookie(ADMIN_COOKIE_NAME, token, getCookieOptions());

    return res.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return next(err);
  }
});

router.get('/me', requireAdmin, (req, res) => {
  return res.json({
    success: true,
    user: req.adminUser,
  });
});

router.post('/logout', (_req, res) => {
  const { maxAge: _maxAge, ...clearOpts } = getCookieOptions();
  res.clearCookie(ADMIN_COOKIE_NAME, clearOpts);
  return res.json({ success: true });
});

export default router;
