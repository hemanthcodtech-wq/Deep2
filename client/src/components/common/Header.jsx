import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Clock,
  Factory,
  HeartPulse,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../../config/business';
import { SERVICE_CATEGORIES } from '../../data/categories';
import BrandLogo from './BrandLogo';
import SocialLinks from './SocialLinks';
import { MOTION_CONFIG, usePrefersReducedMotion } from '../../utils/motionConfig';

const CATEGORY_ICONS = {
  Home,
  Building2,
  Factory,
  HeartPulse,
};

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services', hasMega: true },
  { label: 'About Us', to: '/about-us' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact Us', to: '/contact-us' },
];

export default function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const reduced = usePrefersReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState(SERVICE_CATEGORIES[0]);

  const headerRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus automatically on route change
  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Lock background scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      if (window.__primeLenis) window.__primeLenis.stop();
    } else {
      document.body.style.overflow = '';
      if (window.__primeLenis) window.__primeLenis.start();
    }
    return () => {
      document.body.style.overflow = '';
      if (window.__primeLenis) window.__primeLenis.start();
    };
  }, [mobileOpen]);

  // Close on Escape and outside click
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const openMega = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setMegaOpen(false), 140);
  };

  // Transparent on desktop home hero before scrolling
  const isTransparent = isHome && !scrolled && !megaOpen;

  return (
    <header ref={headerRef} className="fixed top-0 right-0 left-0 z-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-lg focus:bg-[#268C08] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Desktop Top Info Bar */}
      <div
        className={`hidden border-b transition-all duration-300 lg:block ${
          scrolled
            ? 'h-0 overflow-hidden border-transparent opacity-0'
            : isTransparent
            ? 'border-white/10 bg-[#061C35]/75 text-slate-200 backdrop-blur-sm'
            : 'border-[#E4E7EC] bg-[#061C35] text-slate-200'
        }`}
      >
        <div className="container-prime flex h-10 items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <a
              href={BUSINESS_CONFIG.contact.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8CD923]"
            >
              <Phone className="h-3.5 w-3.5 text-[#8CD923]" />
              <span>{BUSINESS_CONFIG.contact.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${BUSINESS_CONFIG.contact.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8CD923]"
            >
              <Mail className="h-3.5 w-3.5 text-[#8CD923]" />
              <span>{BUSINESS_CONFIG.contact.email}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <Clock className="h-3.5 w-3.5 text-[#8CD923]" />
              <span>{BUSINESS_CONFIG.contact.businessHours}</span>
            </span>
          </div>

          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-[#8CD923]" />
              <span>{BUSINESS_CONFIG.contact.city}, {BUSINESS_CONFIG.contact.state}</span>
            </span>
            <div className="border-l border-white/15 pl-4">
              <SocialLinks variant="minimal" size="sm" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 ${
          isTransparent
            ? 'bg-white lg:bg-transparent'
            : 'border-b border-[#E4E7EC] bg-white/95 shadow-sm backdrop-blur-md'
        }`}
      >
        <div
          className={`container-prime flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'h-[68px] lg:h-[76px]' : 'h-[76px] lg:h-[90px]'
          }`}
        >
          {/* Brand Logo */}
          <div className="flex items-center">
            <div className="lg:hidden">
              <BrandLogo size={scrolled ? 'sm' : 'md'} />
            </div>
            <div className="hidden lg:block">
              <BrandLogo onDark={isTransparent} size={scrolled ? 'sm' : 'md'} />
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => {
              if (item.hasMega) {
                const isServicesActive = pathname.startsWith('/services');
                return (
                  <div
                    key={item.to}
                    onMouseEnter={openMega}
                    onMouseLeave={scheduleCloseMega}
                    className="relative"
                  >
                    <div className="flex items-center">
                      <NavLink
                        to={item.to}
                        onClick={() => setMegaOpen(false)}
                        className={`relative flex items-center gap-1 px-4 py-2 text-sm font-semibold transition-colors ${
                          isTransparent
                            ? isServicesActive
                              ? 'text-[#8CD923]'
                              : 'text-white hover:text-[#8CD923]'
                            : isServicesActive
                            ? 'text-[#268C08]'
                            : 'text-[#061C35] hover:text-[#268C08]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <button
                          type="button"
                          aria-label="Toggle services menu"
                          aria-expanded={megaOpen}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setMegaOpen((prev) => !prev);
                          }}
                          className="ml-0.5 rounded p-0.5"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              megaOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isServicesActive && (
                          <motion.span
                            layoutId="desktop-nav-underline"
                            className={`absolute right-4 bottom-0 left-4 h-0.5 rounded-full ${
                              isTransparent ? 'bg-[#8CD923]' : 'bg-[#268C08]'
                            }`}
                          />
                        )}
                      </NavLink>
                    </div>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative px-4 py-2 text-sm font-semibold transition-colors ${
                      isTransparent
                        ? isActive
                          ? 'text-[#8CD923]'
                          : 'text-white hover:text-[#8CD923]'
                        : isActive
                        ? 'text-[#268C08]'
                        : 'text-[#061C35] hover:text-[#268C08]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="desktop-nav-underline"
                          className={`absolute right-4 bottom-0 left-4 h-0.5 rounded-full ${
                            isTransparent ? 'bg-[#8CD923]' : 'bg-[#268C08]'
                          }`}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={BUSINESS_CONFIG.contact.phoneHref}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                isTransparent
                  ? 'border border-white/25 text-white hover:bg-white/10'
                  : 'border border-[#E4E7EC] text-[#061C35] hover:bg-[#F5F7FA]'
              }`}
            >
              <Phone className="h-3.5 w-3.5 text-[#268C08]" />
              <span>Call Us</span>
            </a>

            <Link
              to="/get-a-quote"
              className="group inline-flex items-center gap-2 rounded-xl bg-[#268C08] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#155D08] hover:shadow-md"
            >
              <span>
                {BUSINESS_CONFIG.offersFreeQuote ? 'Get a Free Quote' : 'Request a Quote'}
              </span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Green Animated Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#268C08] text-white shadow-sm transition-colors hover:bg-[#155D08] lg:hidden"
          >
            <div className="flex w-5 flex-col items-end gap-1.5">
              <span
                className={`block h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                  mobileOpen ? 'translate-y-2 rotate-45' : ''
                }`}
              />
              <span
                className={`block h-0.5 rounded-full bg-[#8CD923] transition-all duration-300 ${
                  mobileOpen ? 'w-0 opacity-0' : 'w-3.5'
                }`}
              />
              <span
                className={`block h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                  mobileOpen ? '-translate-y-2 -rotate-45' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Desktop Services Mega Menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: MOTION_CONFIG.easings.outExpo }}
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
            className="hidden border-b border-[#E4E7EC] bg-white shadow-xl lg:block"
          >
            <div className="container-prime py-7">
              <div className="grid grid-cols-12 gap-6">
                {/* 4 Service Categories */}
                <div className="col-span-8 grid grid-cols-2 gap-4">
                  {SERVICE_CATEGORIES.map((cat) => {
                    const Icon = CATEGORY_ICONS[cat.iconName] || Sparkles;
                    const isSelected = hoveredCategory.id === cat.id;
                    return (
                      <div
                        key={cat.id}
                        onMouseEnter={() => setHoveredCategory(cat)}
                        className={`rounded-2xl border p-4 transition-all duration-200 ${
                          isSelected
                            ? 'border-[#268C08]/40 bg-[#F0F9E7]/55'
                            : 'border-[#E4E7EC] bg-white hover:border-[#268C08]/30'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#061C35] text-[#8CD923]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <Link
                              to={`/services/${cat.slug}`}
                              onClick={() => setMegaOpen(false)}
                              className="font-display text-base font-bold text-[#061C35] hover:text-[#268C08]"
                            >
                              {cat.shortName}
                            </Link>
                            <p className="mt-1 line-clamp-2 text-xs text-[#667085]">
                              {cat.tagline}
                            </p>
                            <ul className="mt-2.5 flex flex-wrap gap-1.5">
                              {cat.popularServices.slice(0, 3).map((pop) => (
                                <li key={pop.slug}>
                                  <Link
                                    to={`/services/${cat.slug}/${pop.slug}`}
                                    onClick={() => setMegaOpen(false)}
                                    className="inline-block rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-[#073B70] ring-1 ring-[#E4E7EC] transition-colors hover:bg-[#268C08] hover:text-white hover:ring-[#268C08]"
                                  >
                                    {pop.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            <Link
                              to={`/services/${cat.slug}`}
                              onClick={() => setMegaOpen(false)}
                              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#268C08] hover:text-[#155D08]"
                            >
                              <span>Explore Services</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Right Side Preview Card */}
                <div className="col-span-4 flex flex-col justify-between overflow-hidden rounded-2xl bg-[#061C35] text-white">
                  <div className="relative h-44 w-full overflow-hidden">
                    <img
                      src={hoveredCategory.image}
                      alt={hoveredCategory.name}
                      className="h-full w-full object-cover opacity-90 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061C35] via-[#061C35]/20 to-transparent" />
                    <span className="absolute bottom-3 left-4 rounded-full bg-[#268C08] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      {hoveredCategory.number} · Sector Spotlight
                    </span>
                  </div>
                  <div className="p-5">
                    <h4 className="font-display text-base font-bold text-white">
                      {hoveredCategory.name}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {hoveredCategory.heroDescription}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <Link
                        to="/services"
                        onClick={() => setMegaOpen(false)}
                        className="text-xs font-semibold text-[#8CD923] hover:underline"
                      >
                        View All Services
                      </Link>
                      <Link
                        to={`/get-a-quote?category=${hoveredCategory.slug}`}
                        onClick={() => setMegaOpen(false)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#268C08] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#155D08]"
                      >
                        <span>Request Quote</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Full-Screen Slide-In Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: MOTION_CONFIG.easings.outExpo }}
            className={`fixed inset-0 z-40 flex flex-col overflow-y-auto bg-white px-5 pt-5 pb-28 lg:hidden ${
              scrolled ? 'top-[68px]' : 'top-[76px]'
            }`}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E4E7EC]">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `flex min-h-[48px] items-center justify-between py-3 font-display text-lg font-bold ${
                    isActive ? 'text-[#268C08]' : 'text-[#061C35]'
                  }`
                }
              >
                Home
              </NavLink>

              {/* Expandable Service Categories */}
              <div className="py-2">
                <div className="flex min-h-[48px] items-center justify-between">
                  <NavLink
                    to="/services"
                    className={({ isActive }) =>
                      `font-display text-lg font-bold ${
                        isActive ? 'text-[#268C08]' : 'text-[#061C35]'
                      }`
                    }
                  >
                    Services
                  </NavLink>
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    aria-label="Expand service categories"
                    onClick={() => setMobileServicesOpen((p) => !p)}
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F7FA] text-[#061C35]"
                  >
                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-200 ${
                        mobileServicesOpen ? 'rotate-180 text-[#268C08]' : ''
                      }`}
                    />
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-2 grid grid-cols-1 gap-2 pb-3">
                        {SERVICE_CATEGORIES.map((cat) => {
                          const Icon = CATEGORY_ICONS[cat.iconName] || Sparkles;
                          return (
                            <Link
                              key={cat.id}
                              to={`/services/${cat.slug}`}
                              className="flex items-center gap-3 rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] px-3.5 py-3"
                            >
                              <Icon className="h-5 w-5 shrink-0 text-[#268C08]" />
                              <div>
                                <div className="text-sm font-semibold text-[#061C35]">
                                  {cat.shortName}
                                </div>
                                <div className="text-xs text-[#667085] line-clamp-1">
                                  {cat.tagline}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLink
                to="/about-us"
                className={({ isActive }) =>
                  `flex min-h-[48px] items-center py-3 font-display text-lg font-bold ${
                    isActive ? 'text-[#268C08]' : 'text-[#061C35]'
                  }`
                }
              >
                About Us
              </NavLink>

              <NavLink
                to="/blog"
                className={({ isActive }) =>
                  `flex min-h-[48px] items-center py-3 font-display text-lg font-bold ${
                    isActive ? 'text-[#268C08]' : 'text-[#061C35]'
                  }`
                }
              >
                Blog
              </NavLink>

              <NavLink
                to="/contact-us"
                className={({ isActive }) =>
                  `flex min-h-[48px] items-center py-3 font-display text-lg font-bold ${
                    isActive ? 'text-[#268C08]' : 'text-[#061C35]'
                  }`
                }
              >
                Contact Us
              </NavLink>
            </nav>

            {/* Mobile Drawer CTA & Contact Box */}
            <div className="mt-6 rounded-2xl bg-[#061C35] p-5 text-white">
              <p className="text-xs font-semibold tracking-wider text-[#8CD923] uppercase">
                Need a Tailored Estimate?
              </p>
              <p className="mt-1 text-sm text-slate-300">
                Tell us about your property and preferred cleaning schedule.
              </p>
              <Link
                to="/get-a-quote"
                className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#268C08] px-4 py-3 text-sm font-semibold text-white"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href={BUSINESS_CONFIG.contact.phoneHref}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-white/10 px-3 text-xs font-semibold text-white"
                >
                  <Phone className="h-4 w-4 text-[#8CD923]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-white/10 px-3 text-xs font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#8CD923]" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#8CD923]" />
                  <span>{BUSINESS_CONFIG.contact.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#8CD923]" />
                  <span>{BUSINESS_CONFIG.contact.businessHours}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
