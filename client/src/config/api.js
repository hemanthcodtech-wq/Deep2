const PRODUCTION_API_URL = 'https://deep2-qpbx.vercel.app';
const envApiUrl = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');

export const API_BASE_URL = envApiUrl || (import.meta.env.PROD ? PRODUCTION_API_URL : '');
