import { Router } from 'express';
import { query } from '../db/pool.js';

const router = Router();

const SITE_URL = (process.env.SITE_URL || 'https://www.vijaylaxmideepcleaning.com').replace(/\/+$/, '');
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/hero-interior.jpg`;

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toCrawlerFriendlyImage(imageUrl) {
  const raw = (imageUrl || '').trim();
  if (!raw) return DEFAULT_OG_IMAGE;

  const absolute = raw.startsWith('http://') || raw.startsWith('https://')
    ? raw
    : `${SITE_URL}${raw.startsWith('/') ? '' : '/'}${raw}`;

  // Convert Cloudinary images (including WebP/AVIF/PNG/large files) to WhatsApp/social-safe 1200x630 JPG
  if (absolute.includes('res.cloudinary.com/') && absolute.includes('/image/upload/')) {
    return absolute.replace(
      '/image/upload/',
      '/image/upload/f_jpg,q_auto:good,w_1200,h_630,c_fill,g_auto/'
    );
  }

  return absolute;
}

router.get('/blog/:slug', async (req, res, next) => {
  try {
    const slug = String(req.params.slug || '').trim();
    const { rows } = await query(
      `SELECT slug, title, excerpt, category, image, created_at FROM blogs WHERE slug = $1 AND published = TRUE LIMIT 1`,
      [slug]
    );

    const post = rows[0];
    const targetUrl = post ? `${SITE_URL}/blog/${encodeURIComponent(post.slug)}` : `${SITE_URL}/blog`;
    const title = post
      ? `${post.title} | Vijay Laxmi Deep Cleaning`
      : 'Our Blog | Vijay Laxmi Deep Cleaning';
    const description = post?.excerpt || 'Cleaning tips, photo stories, and video walkthroughs from Vijay Laxmi Deep Cleaning.';
    const ogImage = toCrawlerFriendlyImage(post?.image);

    const safeTitle = escapeHtml(title);
    const safeDesc = escapeHtml(description);
    const safeUrl = escapeHtml(targetUrl);
    const safeImage = escapeHtml(ogImage);
    const safeCategory = escapeHtml(post?.category || 'Deep Cleaning');
    const publishedIso = post?.created_at ? new Date(post.created_at).toISOString() : '';

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=300');

    return res.send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${safeTitle}</title>
  <meta name="description" content="${safeDesc}" />
  <link rel="canonical" href="${safeUrl}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Vijay Laxmi Deep Cleaning" />
  <meta property="og:title" content="${safeTitle}" />
  <meta property="og:description" content="${safeDesc}" />
  <meta property="og:url" content="${safeUrl}" />
  <meta property="og:image" content="${safeImage}" />
  <meta property="og:image:secure_url" content="${safeImage}" />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${safeTitle}" />
  <meta property="article:section" content="${safeCategory}" />
  ${publishedIso ? `<meta property="article:published_time" content="${escapeHtml(publishedIso)}" />` : ''}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${safeTitle}" />
  <meta name="twitter:description" content="${safeDesc}" />
  <meta name="twitter:image" content="${safeImage}" />
  <meta http-equiv="refresh" content="0;url=${safeUrl}" />
</head>
<body>
  <p>Redirecting to <a href="${safeUrl}">${safeTitle}</a>...</p>
  <script>window.location.replace(${JSON.stringify(targetUrl)});</script>
</body>
</html>`);
  } catch (err) {
    return next(err);
  }
});

export default router;
