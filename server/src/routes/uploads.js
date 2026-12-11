import { Router } from 'express';
import multer from 'multer';
import { requireAdmin } from '../middleware/auth.js';
import {
  formatVideoDuration,
  getCloudinaryConfig,
  getConfiguredCloudinary,
  isCloudinaryConfigured,
} from '../config/cloudinary.js';

const router = Router();

const MAX_FILE_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB for HD cleaning videos & images
const ALLOWED_IMAGE_MIME = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
]);
const ALLOWED_VIDEO_MIME = new Set([
  'video/mp4',
  'video/webm',
  'video/quicktime',
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
  },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_IMAGE_MIME.has(file.mimetype) || ALLOWED_VIDEO_MIME.has(file.mimetype)) {
      return cb(null, true);
    }
    const err = new Error(
      'Unsupported file format. Upload JPG, PNG, WebP, AVIF, GIF images or MP4, WebM, MOV videos.'
    );
    err.status = 400;
    return cb(err);
  },
});

function uploadBufferToCloudinary(cloudinary, buffer, options) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(options, (err, result) => {
      if (err) return reject(err);
      return resolve(result);
    });
    stream.end(buffer);
  });
}

// Admin upload readiness check
router.get('/status', requireAdmin, (_req, res) => {
  const { folder } = getCloudinaryConfig();
  res.json({
    success: true,
    configured: isCloudinaryConfigured(),
    folder,
  });
});

// Signed direct Cloudinary upload parameters (prevents Vercel 4.5 MB payload limit on HD videos)
router.post('/signature', requireAdmin, (req, res) => {
  const client = getConfiguredCloudinary();
  if (!client) {
    return res.status(503).json({
      success: false,
      message:
        'Cloudinary is not configured yet. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in server/.env.',
    });
  }

  const { cloudinary, folder } = client;
  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();
  const isVideo = req.body?.resourceType === 'video';
  const subfolder = isVideo ? `${folder}/blogs/videos` : `${folder}/blogs/images`;
  const timestamp = Math.round(Date.now() / 1000);

  const paramsToSign = {
    folder: subfolder,
    timestamp,
  };

  const signature = cloudinary.utils.api_sign_request(paramsToSign, apiSecret);

  return res.json({
    success: true,
    cloudName,
    apiKey,
    timestamp,
    signature,
    folder: subfolder,
    resourceType: isVideo ? 'video' : 'image',
  });
});

// Admin image or video upload -> Cloudinary
router.post('/', requireAdmin, (req, res, next) => {
  if (!isCloudinaryConfigured()) {
    return res.status(503).json({
      success: false,
      message:
        'Cloudinary is not configured yet. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in server/.env.',
    });
  }

  upload.single('file')(req, res, async (multerErr) => {
    if (multerErr) {
      if (multerErr.code === 'LIMIT_FILE_SIZE') {
        return res.status(413).json({
          success: false,
          message: 'File exceeds the 100 MB upload limit.',
        });
      }
      return res.status(multerErr.status || 400).json({
        success: false,
        message: multerErr.message || 'Invalid file upload.',
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded. Attach an image or video file under the "file" field.',
      });
    }

    const client = getConfiguredCloudinary();
    if (!client) {
      return res.status(503).json({
        success: false,
        message: 'Cloudinary configuration is missing.',
      });
    }

    try {
      const { cloudinary, folder } = client;
      const isVideo = ALLOWED_VIDEO_MIME.has(req.file.mimetype);
      const subfolder = isVideo ? `${folder}/blogs/videos` : `${folder}/blogs/images`;

      const result = await uploadBufferToCloudinary(cloudinary, req.file.buffer, {
        folder: subfolder,
        resource_type: isVideo ? 'video' : 'image',
        use_filename: true,
        unique_filename: true,
      });

      const posterUrl = isVideo
        ? cloudinary.url(result.public_id, {
            resource_type: 'video',
            format: 'jpg',
            secure: true,
            transformation: [{ width: 1280, crop: 'limit', quality: 'auto' }],
          })
        : null;

      return res.status(201).json({
        success: true,
        asset: {
          url: result.secure_url,
          publicId: result.public_id,
          resourceType: result.resource_type,
          format: result.format,
          width: result.width,
          height: result.height,
          bytes: result.bytes,
          duration: result.duration || null,
          formattedDuration: isVideo ? formatVideoDuration(result.duration) : null,
          posterUrl,
        },
      });
    } catch (err) {
      return next(err);
    }
  });
});

// Admin delete uploaded Cloudinary asset (scoped to project folder)
router.delete('/', requireAdmin, async (req, res, next) => {
  const client = getConfiguredCloudinary();
  if (!client) {
    return res.status(503).json({
      success: false,
      message: 'Cloudinary configuration is missing.',
    });
  }

  const publicId = typeof req.body?.publicId === 'string' ? req.body.publicId.trim() : '';
  const resourceType = req.body?.resourceType === 'video' ? 'video' : 'image';

  if (!publicId || !publicId.startsWith(`${client.folder}/`)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid Cloudinary publicId.',
    });
  }

  try {
    const result = await client.cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
    });
    return res.json({ success: true, result: result?.result || 'ok' });
  } catch (err) {
    return next(err);
  }
});

export default router;
