import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/categories';
import { SERVICES } from '../data/services';
import ServiceCard from '../components/services/ServiceCard';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/animations/PageTransition';
import TextReveal from '../components/animations/TextReveal';
import FinalCtaBanner from '../components/home/FinalCtaBanner';
import { buildBreadcrumbSchema } from '../utils/seo';
import { usePrefersReducedMotion } from '../utils/motionConfig';

const FILTER_TABS = [
  { id: 'all', label: 'All Services' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'industrial', label: 'Industrial' },
  { id: 'healthcare', label: 'Healthcare' },
];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const reduced = usePrefersReducedMotion();

  const activeCategoryObj = SERVICE_CATEGORIES.find((c) => c.slug === activeCategory);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((srv) => {
      const matchesCat = activeCategory === 'all' || srv.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        srv.name.toLowerCase().includes(q) ||
        srv.shortName.toLowerCase().includes(q) ||
        srv.shortDescription.toLowerCase().includes(q) ||
        srv.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <PageTransition>
      <SeoHead
        title="Our Deep Cleaning Services"
        description="Comprehensive residential, commercial, industrial, and healthcare deep cleaning services by Vijay Laxmi Deep Cleaning."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
        ]}
      />

      {/* Inner Hero */}
      <section className="relative overflow-hidden bg-[#061C35] pt-28 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid-dark opacity-40" />
        <div className="container-prime relative z-10">
          <Breadcrumbs items={[{ name: 'Services' }]} onDark />

          <div className="mt-6 max-w-3xl">
            <h1 className="font-display text-page-heading font-extrabold text-white">
              <TextReveal
                as="span"
                mode="words"
                immediate
                text="Our Deep Cleaning Services"
                highlightWords={['Deep', 'Cleaning']}
              />
            </h1>
            <p className="mt-4 text-body-fluid text-slate-300">
              Comprehensive professional cleaning solutions for every space and industry.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="border-b border-[#E4E7EC] bg-[#F5F7FA] py-6">
        <div className="container-prime">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            {/* Horizontally Scrollable Category Filters */}
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`relative shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? 'text-white'
                        : 'border border-[#E4E7EC] bg-white text-[#061C35] hover:border-[#268C08]/40'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="services-filter-pill"
                        transition={{ duration: reduced ? 0 : 0.25 }}
                        className="absolute inset-0 rounded-xl bg-[#268C08]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Service Search */}
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search apartments, offices, warehouses..."
                aria-label="Search cleaning services"
                className="w-full rounded-xl border border-[#E4E7EC] bg-white py-2.5 pr-9 pl-10 text-sm text-[#101828] placeholder:text-[#667085] focus:border-[#268C08] focus:ring-2 focus:ring-[#268C08]/15 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#667085] hover:text-[#061C35]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {activeCategoryObj && (
            <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-[#E4E7EC] bg-white p-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-lg font-bold text-[#061C35]">
                  {activeCategoryObj.name}
                </h2>
                <p className="mt-1 text-sm text-[#667085]">{activeCategoryObj.heroDescription}</p>
              </div>
              <Link
                to={`/services/${activeCategoryObj.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#061C35] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#073B70]"
              >
                <span>Category Overview</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Service Cards Grid */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-prime">
          {filteredServices.length > 0 ? (
            <motion.div
              layout={!reduced}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredServices.map((srv) => (
                <ServiceCard key={srv.id} service={srv} />
              ))}
            </motion.div>
          ) : (
            <div className="rounded-3xl border border-[#E4E7EC] bg-[#F5F7FA] p-10 text-center">
              <h3 className="font-display text-xl font-bold text-[#061C35]">
                No matching services found
              </h3>
              <p className="mt-2 text-sm text-[#667085]">
                Try clearing your search filter or ask our team for a custom cleaning requirement.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="rounded-xl border border-[#E4E7EC] bg-white px-5 py-2.5 text-sm font-semibold text-[#061C35]"
                >
                  Reset Filters
                </button>
                <Link
                  to="/get-a-quote"
                  className="rounded-xl bg-[#268C08] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Request Custom Quote
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <FinalCtaBanner />
    </PageTransition>
  );
}
