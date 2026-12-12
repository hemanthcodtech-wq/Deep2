import { getWhatsAppUrl } from '../config/business';
import { API_BASE_URL } from '../config/api';

function sendBestEffortWebhook(endpoint, payload) {
  if (!API_BASE_URL) return;
  try {
    const { website_honeypot: _honeypot, ...cleanPayload } = payload;
    fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...cleanPayload,
        submittedAt: new Date().toISOString(),
        source: window.location.pathname,
      }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // ignore background telemetry errors
  }
}

export function buildContactWhatsAppUrl(values, categoryLabel, serviceLabel) {
  const lines = [
    '*New Cleaning Enquiry — Vijay Laxmi Deep Cleaning*',
    '',
    `*Name:* ${values.fullName}`,
    `*Phone:* ${values.phone}`,
    `*Email:* ${values.email}`,
    `*Service Category:* ${categoryLabel || values.serviceCategory}`,
    serviceLabel ? `*Specific Service:* ${serviceLabel}` : null,
    values.propertyLocation ? `*Location:* ${values.propertyLocation}` : null,
    values.message ? `*Message:* ${values.message}` : null,
  ].filter(Boolean);

  return getWhatsAppUrl(lines.join('\n'));
}

export function buildQuoteWhatsAppUrl(values, categoryLabel, serviceLabel) {
  const lines = [
    '*New Quotation Request — Vijay Laxmi Deep Cleaning*',
    '',
    `*Service Category:* ${categoryLabel || values.category}`,
    `*Specific Service:* ${serviceLabel || values.specificService}`,
    `*Property Type:* ${values.propertyType}`,
    `*Approximate Size:* ${values.propertySize}`,
    `*Location:* ${values.location}`,
    values.preferredDate ? `*Preferred Date:* ${values.preferredDate}` : null,
    values.additionalRequirements ? `*Requirements:* ${values.additionalRequirements}` : null,
    '',
    `*Customer Name:* ${values.fullName}`,
    `*Phone:* ${values.phone}`,
    `*Email:* ${values.email}`,
    `*Preferred Contact:* ${values.preferredContact}`,
  ].filter(Boolean);

  return getWhatsAppUrl(lines.join('\n'));
}

export function redirectToWhatsApp(url) {
  const win = window.open(url, '_blank', 'noopener,noreferrer');
  if (!win) {
    window.location.assign(url);
  }
  return Boolean(win);
}

export function submitContactEnquiryToWhatsApp(values, categoryLabel, serviceLabel) {
  if (values.website_honeypot) {
    throw new Error('Submission rejected by spam protection.');
  }
  sendBestEffortWebhook('/api/enquiries', values);
  const waUrl = buildContactWhatsAppUrl(values, categoryLabel, serviceLabel);
  redirectToWhatsApp(waUrl);
  return waUrl;
}

export function submitQuoteRequestToWhatsApp(values, categoryLabel, serviceLabel) {
  if (values.website_honeypot) {
    throw new Error('Submission rejected by spam protection.');
  }
  sendBestEffortWebhook('/api/quote-requests', values);
  const waUrl = buildQuoteWhatsAppUrl(values, categoryLabel, serviceLabel);
  redirectToWhatsApp(waUrl);
  return waUrl;
}
