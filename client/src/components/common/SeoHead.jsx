import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BUSINESS_CONFIG } from '../../config/business';
import { buildCanonicalUrl } from '../../utils/seo';

function setMetaTag(selector, attrName, attrValue, content) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function SeoHead({
  title,
  description,
  image = '/images/hero-interior.jpg',
  type = 'website',
  schemas = [],
  noIndex = false,
}) {
  const { pathname } = useLocation();
  const fullTitle = title
    ? `${title} | ${BUSINESS_CONFIG.brandName}`
    : `${BUSINESS_CONFIG.brandName} | ${BUSINESS_CONFIG.primaryTagline}`;
  const metaDescription =
    description ||
    'Professional residential, commercial, industrial, and healthcare deep cleaning services by Vijay Laxmi Deep Cleaning.';
  const canonicalUrl = buildCanonicalUrl(pathname);
  const fullImageUrl = image.startsWith('http')
    ? image
    : `${BUSINESS_CONFIG.domain.replace(/\/+$/, '')}${image}`;

  useEffect(() => {
    document.title = fullTitle;

    setMetaTag('meta[name="description"]', 'name', 'description', metaDescription);
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex ? 'noindex, nofollow' : 'index, follow'
    );

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', metaDescription);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', type);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', fullImageUrl);
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', BUSINESS_CONFIG.brandName);

    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', metaDescription);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', fullImageUrl);

    // Replace dynamic JSON-LD schemas
    const existingScripts = document.head.querySelectorAll('script[data-prime-schema="true"]');
    existingScripts.forEach((node) => node.remove());

    schemas.filter(Boolean).forEach((schemaObj) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-prime-schema', 'true');
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });
  }, [fullTitle, metaDescription, canonicalUrl, fullImageUrl, type, noIndex, schemas]);

  return null;
}
