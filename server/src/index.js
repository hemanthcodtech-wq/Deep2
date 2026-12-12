import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { query } from './db/pool.js';
import { initDatabase } from './db/initDb.js';
import adminAuthRoutes from './routes/adminAuth.js';
import blogRoutes from './routes/blogs.js';
import enquiryRoutes from './routes/enquiries.js';
import uploadRoutes from './routes/uploads.js';
import shareRoutes from './routes/share.js';
import { isCloudinaryConfigured } from './config/cloudinary.js';

const app = express();
const PORT = Number(process.env.PORT || 5050);
const DEFAULT_ORIGINS = [
  'http://localhost:5173',
  'http://localhost:4173',
  'https://www.vijaylaxmideepcleaning.com',
  'https://vijaylaxmideepcleaning.com',
  'https://deep2-xi.vercel.app',
];

const configuredOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const allowedOrigins = new Set([...DEFAULT_ORIGINS, ...configuredOrigins]);

function isOriginAllowed(origin) {
  if (!origin) return true;
  const normalized = origin.replace(/\/+$/, '');
  if (allowedOrigins.has(normalized)) return true;
  // Support Vercel preview deployments and subdomains of vijaylaxmideepcleaning.com
  if (/^https:\/\/([a-z0-9-]+\.)?vijaylaxmideepcleaning\.com$/i.test(normalized)) return true;
  if (/^https:\/\/deep2-[a-z0-9-]+\.vercel\.app$/i.test(normalized)) return true;
  return false;
}

app.set('trust proxy', 1);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(
  cors({
    origin(origin, callback) {
      if (isOriginAllowed(origin)) {
        return callback(null, true);
      }
      const err = new Error(`Origin not allowed by CORS: ${origin}`);
      err.status = 403;
      return callback(err);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());

let dbInitPromise = null;
function ensureDatabaseInitialized() {
  if (!dbInitPromise) {
    dbInitPromise = initDatabase().catch((err) => {
      dbInitPromise = null;
      throw err;
    });
  }
  return dbInitPromise;
}

app.use('/api', async (_req, _res, next) => {
  try {
    await ensureDatabaseInitialized();
    return next();
  } catch (err) {
    return next(err);
  }
});

app.get('/', (_req, res) => {
  res.json({
    success: true,
    service: 'Vijay Laxmi Deep Cleaning Backend API',
    status: 'ok',
    frontend: process.env.SITE_URL || 'https://www.vijaylaxmideepcleaning.com',
    health: '/api/health',
  });
});

app.get('/api/health', async (_req, res) => {
  try {
    await query('SELECT 1');
    res.json({
      success: true,
      status: 'ok',
      database: 'connected',
      cloudinary: isCloudinaryConfigured(),
      environment: process.env.VERCEL ? 'vercel' : process.env.NODE_ENV || 'development',
    });
  } catch (err) {
    res.status(500).json({ success: false, status: 'error', message: err.message });
  }
});

app.use('/api/admin', adminAuthRoutes);
app.use('/api/admin/uploads', uploadRoutes);
app.use('/api/share', shareRoutes);
app.use('/api', blogRoutes);
app.use('/api', enquiryRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message:
      process.env.NODE_ENV === 'production' && status >= 500
        ? 'Internal server error'
        : err.message,
  });
});

if (!process.env.VERCEL) {
  ensureDatabaseInitialized()
    .then(() => {
      const server = app.listen(PORT, () => {
        console.log(`Vijay Laxmi Deep Cleaning server listening on http://localhost:${PORT}`);
      });
      server.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
          console.error(
            `Port ${PORT} is already in use. Update PORT in server/.env (and VITE_API_BASE_URL in client/.env) or stop the process using port ${PORT}.`
          );
        } else {
          console.error('Server failed to start:', err);
        }
        process.exit(1);
      });
    })
    .catch((err) => {
      console.error('Failed to initialize Neon PostgreSQL schema:', err);
      process.exit(1);
    });
}

export default app;
