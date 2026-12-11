const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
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

export function uploadAdminMedia(file, { onProgress } = {}) {
  if (!API_BASE_URL) {
    return Promise.reject(new Error('Backend API is not connected (VITE_API_BASE_URL).'));
  }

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
