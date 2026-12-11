import { API_BASE_URL } from '../config/api';

const TOKEN_KEY = 'pdc_admin_token';
const USER_KEY = 'pdc_admin_user';

export function isAdminApiConfigured() {
  return Boolean(API_BASE_URL);
}

export function getStoredAdminToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function getStoredAdminUser() {
  try {
    const raw = sessionStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearAdminSession() {
  try {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_KEY);
  } catch {
    // ignore storage errors
  }
}

export async function loginAdmin({ email, password }) {
  if (!API_BASE_URL) {
    throw new Error(
      'Admin authentication server is not connected yet. Configure VITE_API_BASE_URL to enable live admin login.'
    );
  }

  const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Invalid admin email or password.');
  }

  if (!data?.user || data.user.role !== 'admin') {
    throw new Error('Access denied. This login portal is restricted to administrators only.');
  }

  try {
    if (data.token) sessionStorage.setItem(TOKEN_KEY, data.token);
    sessionStorage.setItem(USER_KEY, JSON.stringify(data.user));
  } catch {
    // ignore storage errors
  }

  return data;
}

export async function verifyAdminSession() {
  if (!API_BASE_URL) return null;
  const token = getStoredAdminToken();
  if (!token) return null;

  try {
    const response = await fetch(`${API_BASE_URL}/api/admin/me`, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
      credentials: 'include',
    });

    if (!response.ok) {
      clearAdminSession();
      return null;
    }

    const data = await response.json();
    if (!data?.user || data.user.role !== 'admin') {
      clearAdminSession();
      return null;
    }
    return data.user;
  } catch {
    return null;
  }
}

export async function logoutAdmin() {
  const token = getStoredAdminToken();
  clearAdminSession();
  if (!API_BASE_URL) return;
  try {
    await fetch(`${API_BASE_URL}/api/admin/logout`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      credentials: 'include',
    });
  } catch {
    // ignore network errors on logout
  }
}

export async function fetchPublicBlogs() {
  if (!API_BASE_URL) return [];
  try {
    const res = await fetch(`${API_BASE_URL}/api/blogs`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data?.posts) ? data.posts : [];
  } catch {
    return [];
  }
}

export async function loadDynamicBlogs() {
  if (!API_BASE_URL) {
    throw new Error('Backend API URL is not configured (VITE_API_BASE_URL).');
  }
  const res = await fetch(`${API_BASE_URL}/api/blogs`, {
    headers: { Accept: 'application/json' },
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || 'Unable to load blog articles from server.');
  }
  return Array.isArray(data.posts) ? data.posts : [];
}

export async function fetchPublicBlogBySlug(slug) {
  if (!API_BASE_URL) return null;
  try {
    const res = await fetch(`${API_BASE_URL}/api/blogs/${encodeURIComponent(slug)}`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.post || null;
  } catch {
    return null;
  }
}

export async function fetchAdminBlogs() {
  if (!API_BASE_URL) return [];
  const token = getStoredAdminToken();
  const res = await fetch(`${API_BASE_URL}/api/admin/blogs`, {
    headers: {
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Unable to load admin blog posts.');
  const data = await res.json();
  return Array.isArray(data?.posts) ? data.posts : [];
}

export async function createAdminBlog(postPayload) {
  if (!API_BASE_URL) {
    throw new Error('Backend API is not connected (VITE_API_BASE_URL).');
  }
  const token = getStoredAdminToken();
  const res = await fetch(`${API_BASE_URL}/api/admin/blogs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
    body: JSON.stringify(postPayload),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || 'Unable to publish blog post.');
  }
  return data.post;
}

export async function updateAdminBlog(id, postPayload) {
  if (!API_BASE_URL) {
    throw new Error('Backend API is not connected (VITE_API_BASE_URL).');
  }
  const token = getStoredAdminToken();
  const res = await fetch(`${API_BASE_URL}/api/admin/blogs/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
    body: JSON.stringify(postPayload),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || 'Unable to update blog post.');
  }
  return data.post;
}

export async function deleteAdminBlog(id) {
  if (!API_BASE_URL) return;
  const token = getStoredAdminToken();
  const res = await fetch(`${API_BASE_URL}/api/admin/blogs/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    credentials: 'include',
  });
  if (!res.ok) {
    throw new Error('Unable to delete blog post.');
  }
}

export async function fetchUploadStatus() {
  if (!API_BASE_URL) return { configured: false };
  const token = getStoredAdminToken();
  try {
    const res = await fetch(`${API_BASE_URL}/api/admin/uploads/status`, {
      headers: {
        Accept: 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      credentials: 'include',
    });
    if (!res.ok) return { configured: false };
    const data = await res.json();
    return { configured: Boolean(data?.configured), folder: data?.folder || '' };
  } catch {
    return { configured: false };
  }
}

const VERCEL_SAFE_MULTER_BYTES = 4 * 1024 * 1024; // Avoid Vercel 4.5 MB serverless body limit

function formatDurationSeconds(seconds) {
  if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds <= 0) return null;
  const rounded = Math.round(seconds);
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

async function uploadViaSignedCloudinary(file, { onProgress } = {}) {
  const token = getStoredAdminToken();
  const isVideo = file.type.startsWith('video/');

  const sigRes = await fetch(`${API_BASE_URL}/api/admin/uploads/signature`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
    body: JSON.stringify({ resourceType: isVideo ? 'video' : 'image' }),
  });

  const sigData = await sigRes.json().catch(() => null);
  if (!sigRes.ok || !sigData?.success) {
    throw new Error(sigData?.message || 'Unable to authorize direct Cloudinary upload.');
  }

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const formData = new FormData();
    formData.append('file', file);
    formData.append('api_key', sigData.apiKey);
    formData.append('timestamp', String(sigData.timestamp));
    formData.append('signature', sigData.signature);
    formData.append('folder', sigData.folder);

    xhr.open(
      'POST',
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(sigData.cloudName)}/${sigData.resourceType}/upload`,
      true
    );

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && typeof onProgress === 'function') {
        const pct = Math.min(100, Math.round((event.loaded / event.total) * 100));
        onProgress(pct);
      }
    };

    xhr.onload = () => {
      let result = null;
      try {
        result = JSON.parse(xhr.responseText);
      } catch {
        result = null;
      }

      if (xhr.status >= 200 && xhr.status < 300 && result?.secure_url) {
        const posterUrl =
          result.resource_type === 'video'
            ? result.secure_url.replace(/\.[^/.]+$/, '.jpg')
            : null;
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          resourceType: result.resource_type,
          format: result.format,
          width: result.width,
          height: result.height,
          bytes: result.bytes,
          duration: result.duration || null,
          formattedDuration:
            result.resource_type === 'video' ? formatDurationSeconds(result.duration) : null,
          posterUrl,
        });
      } else {
        reject(new Error(result?.error?.message || 'Direct Cloudinary upload failed.'));
      }
    };

    xhr.onerror = () => {
      reject(new Error('Network error during direct Cloudinary upload.'));
    };

    xhr.send(formData);
  });
}

function uploadViaMulterServer(file, { onProgress } = {}) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const formData = new FormData();
    formData.append('file', file);

    xhr.open('POST', `${API_BASE_URL}/api/admin/uploads`, true);
    xhr.withCredentials = true;

    const token = getStoredAdminToken();
    if (token) {
      xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    }

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && typeof onProgress === 'function') {
        const pct = Math.min(100, Math.round((event.loaded / event.total) * 100));
        onProgress(pct);
      }
    };

    xhr.onload = () => {
      if (xhr.status === 413) {
        const err = new Error('PAYLOAD_TOO_LARGE');
        err.code = 413;
        reject(err);
        return;
      }

      let data = null;
      try {
        data = JSON.parse(xhr.responseText);
      } catch {
        data = null;
      }

      if (xhr.status >= 200 && xhr.status < 300 && data?.success && data?.asset) {
        resolve(data.asset);
      } else {
        reject(new Error(data?.message || 'Cloudinary upload failed.'));
      }
    };

    xhr.onerror = () => {
      reject(new Error('Network error while uploading media to server.'));
    };

    xhr.send(formData);
  });
}

export async function uploadAdminMedia(file, { onProgress } = {}) {
  if (!API_BASE_URL) {
    throw new Error('Backend API is not connected (VITE_API_BASE_URL).');
  }

  if (file.size > VERCEL_SAFE_MULTER_BYTES) {
    return uploadViaSignedCloudinary(file, { onProgress });
  }

  try {
    return await uploadViaMulterServer(file, { onProgress });
  } catch (err) {
    if (err?.code === 413) {
      return uploadViaSignedCloudinary(file, { onProgress });
    }
    throw err;
  }
}

export async function deleteAdminMedia({ publicId, resourceType = 'image' }) {
  if (!API_BASE_URL || !publicId) return;
  const token = getStoredAdminToken();
  await fetch(`${API_BASE_URL}/api/admin/uploads`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
    body: JSON.stringify({ publicId, resourceType }),
  }).catch(() => {});
}
