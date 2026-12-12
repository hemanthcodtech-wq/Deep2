# Vijay Laxmi Deep Cleaning — Full-Stack Web Application

Full-stack website and Admin Blog CMS for **Vijay Laxmi Deep Cleaning**, organized into a clean two-folder workspace:

- `client/` — React 19 + Vite + Tailwind CSS + Framer Motion + GSAP + Lenis frontend
- `server/` — Node.js + Express + Neon PostgreSQL (`pg`) backend with JWT + HttpOnly cookie admin auth, blog publishing, and enquiry/quote persistence

## Folder Structure

```text
Deep2/
├── client/                     # React + Vite frontend
│   ├── public/                 # Static assets, service images, videos, sitemap, robots.txt
│   ├── src/
│   │   ├── api/                # adminApi.js, enquiryApi.js
│   │   ├── components/         # Animations, home sections, header/footer, forms, SEO
│   │   ├── context/            # AdminAuthContext.jsx, BlogsContext.jsx
│   │   ├── data/               # Services, categories, blogs, FAQs
│   │   ├── layouts/            # MainLayout.jsx
│   │   ├── pages/              # Customer pages + /admin/login + /admin/blogs
│   │   └── routes/             # AppRoutes.jsx
│   ├── .env.example
│   ├── vercel.json
│   └── package.json
├── server/                     # Node.js + Express + Neon DB backend
│   ├── src/
│   │   ├── db/                 # pool.js, initDb.js, seedAdmin.js
│   │   ├── middleware/         # auth.js (requireAdmin)
│   │   ├── routes/             # adminAuth.js, blogs.js, enquiries.js
│   │   └── index.js            # Express server + /api/health
│   ├── .env.example
│   └── package.json
└── package.json                # Root helper scripts
```

## Getting Started

### 1. Install Dependencies

```bash
npm run install:all
```

### 2. Configure Environment Variables

Copy the templates and configure local secrets:

- `server/.env` (from `server/.env.example`):
  - `PORT=5050`
  - `CORS_ORIGIN=http://localhost:5173,https://deep2-xi.vercel.app`
  - `DATABASE_URL` — Neon PostgreSQL connection string (`?sslmode=require`)
  - `JWT_SECRET` — Strong random secret for signing admin tokens
  - `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` — Initial admin credentials for `db:seed-admin`
  - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_UPLOAD_FOLDER` — Cloudinary credentials for Admin image & video uploads
- `client/.env` (from `client/.env.example`):
  - `VITE_API_BASE_URL=http://localhost:5050`
  - `VITE_SITE_URL=http://localhost:5173`

> Never expose `DATABASE_URL`, `JWT_SECRET`, or admin passwords in `client/` or `VITE_*` variables. `.env` and `.env.*` (except `.env.example`) are ignored via `.gitignore`.

### 3. Initialize Neon PostgreSQL & Seed Admin Account

```bash
npm run db:init
npm run db:seed-admin
```

This creates the `admin_users`, `blogs`, `enquiries`, and `quote_requests` tables in Neon and upserts the configured admin user with a `bcryptjs` password hash.

### 4. Run Locally

Start the backend API (`http://localhost:5050`) and frontend dev server (`http://localhost:5173`) in separate terminals:

```bash
npm run dev:server
npm run dev:client
```

## Key Routes & API Endpoints

### Frontend Routes
- Customer pages: `/`, `/services`, `/services/:category`, `/services/:category/:slug`, `/about-us`, `/blog`, `/blog/:slug`, `/contact-us`, `/get-a-quote`, `/privacy-policy`, `/terms-and-conditions`
- Admin routes: `/admin/login`, `/admin/blogs`

### Backend Endpoints
- `GET /api/health` — Database connectivity check
- `POST /api/admin/login`, `GET /api/admin/me`, `POST /api/admin/logout` — Admin authentication
- `GET /api/blogs`, `GET /api/blogs/:slug` — Public customer blog feed
- `GET /api/admin/uploads/status`, `POST /api/admin/uploads`, `POST /api/admin/uploads/signature`, `DELETE /api/admin/uploads` — Admin-protected Cloudinary image & video uploads (Multer + signed direct upload for large videos)
- `GET /api/admin/blogs`, `POST /api/admin/blogs`, `PUT /api/admin/blogs/:id`, `DELETE /api/admin/blogs/:id` — Admin-protected blog CRUD
- `POST /api/enquiries`, `POST /api/quote-requests` (+ admin `GET` endpoints) — Enquiry & quote logging

## Build & Lint (Client)

```bash
npm run lint:client
npm run build:client
```

## Production Deployment (Vercel)

- **Frontend (`client/`)**: `https://www.vijaylaxmideepcleaning.com/` (and `https://deep2-xi.vercel.app/`)
  - Root Directory: `client`
  - Environment Variables: `VITE_API_BASE_URL=https://deep2-qpbx.vercel.app`, `VITE_SITE_URL=https://www.vijaylaxmideepcleaning.com`
- **Backend (`server/`)**: `https://deep2-qpbx.vercel.app/`
  - Root Directory: `server` (uses `server/vercel.json` and `server/api/index.js`)
  - Environment Variables: `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN=https://www.vijaylaxmideepcleaning.com,https://vijaylaxmideepcleaning.com,https://deep2-xi.vercel.app`, `SITE_URL=https://www.vijaylaxmideepcleaning.com`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_UPLOAD_FOLDER=primedeepcleaning`
