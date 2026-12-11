import jwt from 'jsonwebtoken';

export const ADMIN_COOKIE_NAME = 'pdc_admin_session';

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error('JWT_SECRET must be configured in server/.env (at least 16 characters).');
  }
  return secret;
}

export function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const cookieToken = req.cookies?.[ADMIN_COOKIE_NAME] || '';
  const token = bearerToken || cookieToken;

  if (!token) {
    return res.status(401).json({ success: false, message: 'Administrator authentication required.' });
  }

  try {
    const payload = jwt.verify(token, getJwtSecret());
    if (!payload || payload.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Administrator role required.' });
    }
    req.adminUser = {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      role: payload.role,
    };
    return next();
  } catch {
    return res.status(401).json({ success: false, message: 'Invalid or expired admin session.' });
  }
}
