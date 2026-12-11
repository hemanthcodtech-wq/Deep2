import { BUSINESS_CONFIG } from '../config/business';

export function buildCanonicalUrl(pathname = '/') {
  const base = BUSINESS_CONFIG.domain.replace(/\/+$/, '');
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${cleanPath === '/' ? '' : cleanPath}`;
}

export function buildLocalBusinessSchema() {
  const { brandName, primaryTagline, domain, contact, social } = BUSINESS_CONFIG;
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: brandName,
    description: primaryTagline,
    url: domain,
    telephone: contact.phoneDisplay,
    email: contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.addressLine1,
      addressLocality: contact.city,
      addressRegion: contact.state,
      addressCountry: 'IN',
    },
    openingHours: 'Mo-Su 07:00-20:00',
    sameAs: Object.values(social).filter(Boolean),
  };
}

export function buildBreadcrumbSchema(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function buildServiceSchema(service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.categoryName,
    description: service.shortDescription,
    provider: {
      '@type': 'LocalBusiness',
      name: BUSINESS_CONFIG.brandName,
    },
    url: buildCanonicalUrl(`/services/${service.category}/${service.slug}`),
  };
}

export function buildBlogPostingSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      name: post.author?.name || BUSINESS_CONFIG.brandName,
    },
    publisher: {
      '@type': 'Organization',
      name: BUSINESS_CONFIG.brandName,
    },
    mainEntityOfPage: buildCanonicalUrl(`/blog/${post.slug}`),
  };
}
