import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { pool, query } from './pool.js';
import { initDatabase } from './initDb.js';

async function seedAdmin() {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';
  const name = (process.env.ADMIN_NAME || 'Vijay Laxmi Deep Cleaning Admin').trim();

  if (!email || !password || password.length < 8) {
    throw new Error(
      'Set ADMIN_EMAIL and a strong ADMIN_PASSWORD (min 8 chars) in server/.env before seeding.'
    );
  }

  await initDatabase();

  const passwordHash = await bcrypt.hash(password, 12);

  await query(
    `
      INSERT INTO admin_users (name, email, password_hash, role)
      VALUES ($1, $2, $3, 'admin')
      ON CONFLICT (email)
      DO UPDATE SET name = EXCLUDED.name, password_hash = EXCLUDED.password_hash, role = 'admin';
    `,
    [name, email, passwordHash]
  );

  console.log(`Admin account ready in Neon DB for: ${email}`);
}

seedAdmin()
  .then(async () => {
    await pool.end();
    process.exit(0);
  })
  .catch(async (err) => {
    console.error('Admin seed failed:', err.message);
    await pool.end().catch(() => {});
    process.exit(1);
  });
