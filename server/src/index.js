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
import { isCloudinaryConfigured } from './config/cloudinary.js';

const app = express();
const PORT = Number(process.env.PORT || 5050);

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.set('trust proxy', 1);
app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

app.get('/api/health', async (_req, res) => {
  try {
    await query('SELECT 1');
    res.json({
      success: true,
      status: 'ok',
      database: 'connected',
      cloudinary: isCloudinaryConfigured(),
    });
  } catch (err) {
    res.status(500).json({ success: false, status: 'error', message: err.message });
  }
});

app.use('/api/admin', adminAuthRoutes);
app.use('/api/admin/uploads', uploadRoutes);
app.use('/api', blogRoutes);
app.use('/api', enquiryRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
  });
});

initDatabase()
  .then(() => {
    const server = app.listen(PORT, () => {
      console.log(`PrimeDeepCleaning server listening on http://localhost:${PORT}`);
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
