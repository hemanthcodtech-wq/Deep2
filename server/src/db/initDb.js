import { pool, query } from './pool.js';

export async function initDatabase() {
  await query(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(180) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role VARCHAR(32) NOT NULL DEFAULT 'admin',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS blogs (
      id SERIAL PRIMARY KEY,
      slug VARCHAR(220) UNIQUE NOT NULL,
      title VARCHAR(260) NOT NULL,
      category VARCHAR(80) NOT NULL,
      image TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      introduction TEXT NOT NULL,
      is_video BOOLEAN NOT NULL DEFAULT FALSE,
      video_duration VARCHAR(32),
      video_json JSONB,
      gallery_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      sections_json JSONB NOT NULL DEFAULT '[]'::jsonb,
      author_json JSONB NOT NULL DEFAULT '{"name":"Vijay Laxmi Deep Cleaning Admin","role":"Editorial Desk"}'::jsonb,
      reading_time VARCHAR(40) NOT NULL DEFAULT '4 min read',
      published BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS enquiries (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(160) NOT NULL,
      phone VARCHAR(32) NOT NULL,
      email VARCHAR(180) NOT NULL,
      service_category VARCHAR(80) NOT NULL,
      specific_service VARCHAR(120),
      property_location VARCHAR(200),
      message TEXT,
      source VARCHAR(120),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS quote_requests (
      id SERIAL PRIMARY KEY,
      category VARCHAR(80) NOT NULL,
      specific_service VARCHAR(120) NOT NULL,
      property_type VARCHAR(120) NOT NULL,
      property_size VARCHAR(120) NOT NULL,
      location VARCHAR(200) NOT NULL,
      preferred_date VARCHAR(40),
      additional_requirements TEXT,
      full_name VARCHAR(160) NOT NULL,
      phone VARCHAR(32) NOT NULL,
      email VARCHAR(180) NOT NULL,
      preferred_contact VARCHAR(40) NOT NULL,
      source VARCHAR(120),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  initDatabase()
    .then(async () => {
      console.log('Neon PostgreSQL schema initialized successfully.');
      await pool.end();
      process.exit(0);
    })
    .catch(async (err) => {
      console.error('Database initialization failed:', err);
      await pool.end().catch(() => {});
      process.exit(1);
    });
}
