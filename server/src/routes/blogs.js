import { Router } from 'express';
import { z } from 'zod';
import { query } from '../db/pool.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

function formatBlogRow(row) {
  const dateIso = row.created_at ? new Date(row.created_at).toISOString().split('T')[0] : '';
  const dateFormatted = row.created_at
    ? new Date(row.created_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  return {
    id: `db-${row.id}`,
    dbId: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    image: row.image,
    excerpt: row.excerpt,
    introduction: row.introduction,
    isVideo: Boolean(row.is_video),
    videoDuration: row.video_duration || null,
    video: row.video_json || null,
    gallery: Array.isArray(row.gallery_json) ? row.gallery_json : [],
    sections: Array.isArray(row.sections_json) ? row.sections_json : [],
    author: row.author_json || { name: 'Vijay Laxmi Deep Cleaning Admin', role: 'Editorial Team' },
    readingTime: row.reading_time || '4 min read',
    date: dateIso,
    dateFormatted,
    featured: false,
  };
}

const createBlogSchema = z.object({
  title: z.string().trim().min(5).max(260),
  slug: z
    .string()
    .trim()
    .min(3)
    .max(220)
    .regex(/^[a-z0-9-]+$/),
  category: z.string().trim().min(2).max(80),
  image: z.string().trim().min(1),
  excerpt: z.string().trim().min(10),
  introduction: z.string().trim().min(15),
  isVideo: z.boolean().optional(),
  videoDuration: z.string().nullable().optional(),
  video: z
    .object({
      src: z.string().min(1),
      poster: z.string().optional(),
      duration: z.string().nullable().optional(),
      caption: z.string().optional(),
    })
    .nullable()
    .optional(),
  gallery: z
    .array(
      z.object({
        src: z.string().min(1),
        alt: z.string().optional(),
        caption: z.string().optional(),
      })
    )
    .optional(),
  sections: z
    .array(
      z.object({
        id: z.string().min(1),
        heading: z.string().min(1),
        paragraphs: z.array(z.string()),
        bullets: z.array(z.string()).optional(),
      })
    )
    .optional(),
  readingTime: z.string().optional(),
});

// Public customer blog listing
router.get('/blogs', async (_req, res, next) => {
  try {
    const { rows } = await query(
      `SELECT * FROM blogs WHERE published = TRUE ORDER BY created_at DESC LIMIT 100`
    );
    return res.json({ success: true, posts: rows.map(formatBlogRow) });
  } catch (err) {
    return next(err);
  }
});

// Public customer single blog post
router.get('/blogs/:slug', async (req, res, next) => {
  try {
    const { rows } = await query(
      `SELECT * FROM blogs WHERE slug = $1 AND published = TRUE LIMIT 1`,
      [req.params.slug]
    );
    if (!rows[0]) {
      return res.status(404).json({ success: false, message: 'Article not found.' });
    }
    return res.json({ success: true, post: formatBlogRow(rows[0]) });
  } catch (err) {
    return next(err);
  }
});

// Admin-protected list
router.get('/admin/blogs', requireAdmin, async (_req, res, next) => {
  try {
    const { rows } = await query(`SELECT * FROM blogs ORDER BY created_at DESC LIMIT 200`);
    return res.json({ success: true, posts: rows.map(formatBlogRow) });
  } catch (err) {
    return next(err);
  }
});

// Admin-protected publish
router.post('/admin/blogs', requireAdmin, async (req, res, next) => {
  try {
    const parsed = createBlogSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Invalid blog post payload.',
      });
    }

    const d = parsed.data;
    const uniqueSlug = `${d.slug}-${Date.now().toString(36).slice(-4)}`;
    const author = { name: req.adminUser.name || 'Vijay Laxmi Deep Cleaning Admin', role: 'Administrator' };

    const { rows } = await query(
      `
        INSERT INTO blogs (
          slug, title, category, image, excerpt, introduction,
          is_video, video_duration, video_json, gallery_json, sections_json, author_json, reading_time
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
        RETURNING *;
      `,
      [
        uniqueSlug,
        d.title,
        d.category,
        d.image,
        d.excerpt,
        d.introduction,
        Boolean(d.isVideo),
        d.videoDuration || null,
        d.video ? JSON.stringify(d.video) : null,
        JSON.stringify(d.gallery || []),
        JSON.stringify(d.sections || []),
        JSON.stringify(author),
        d.readingTime || '4 min read',
      ]
    );

    return res.status(201).json({ success: true, post: formatBlogRow(rows[0]) });
  } catch (err) {
    return next(err);
  }
});

// Admin-protected update
router.put('/admin/blogs/:id', requireAdmin, async (req, res, next) => {
  try {
    const rawId = String(req.params.id).replace(/^db-/, '');
    const numericId = Number(rawId);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid blog ID.' });
    }

    const parsed = createBlogSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: parsed.error.issues[0]?.message || 'Invalid blog post payload.',
      });
    }

    const d = parsed.data;
    const { rows } = await query(
      `
        UPDATE blogs
        SET
          title = $1,
          category = $2,
          image = $3,
          excerpt = $4,
          introduction = $5,
          is_video = $6,
          video_duration = $7,
          video_json = $8,
          gallery_json = $9,
          sections_json = $10,
          reading_time = $11,
          updated_at = NOW()
        WHERE id = $12
        RETURNING *;
      `,
      [
        d.title,
        d.category,
        d.image,
        d.excerpt,
        d.introduction,
        Boolean(d.isVideo),
        d.videoDuration || null,
        d.video ? JSON.stringify(d.video) : null,
        JSON.stringify(d.gallery || []),
        JSON.stringify(d.sections || []),
        d.readingTime || '4 min read',
        numericId,
      ]
    );

    if (!rows[0]) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    return res.json({ success: true, post: formatBlogRow(rows[0]) });
  } catch (err) {
    return next(err);
  }
});

// Admin-protected delete
router.delete('/admin/blogs/:id', requireAdmin, async (req, res, next) => {
  try {
    const rawId = String(req.params.id).replace(/^db-/, '');
    const numericId = Number(rawId);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid blog ID.' });
    }
    const result = await query(`DELETE FROM blogs WHERE id = $1 RETURNING id`, [numericId]);
    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }
    return res.json({ success: true });
  } catch (err) {
    return next(err);
  }
});

export default router;
