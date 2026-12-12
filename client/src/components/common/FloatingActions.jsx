import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle, Phone, FileText } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../../config/business';
import { usePrefersReducedMotion } from '../../utils/motionConfig';

export default function FloatingActions() {
  const [showBackTop, setShowBackTop] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setShowBackTop(y > 380);
      setScrollPct(docH > 0 ? Math.min(1, y / docH) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    if (window.__primeLenis) {
      window.__primeLenis.scrollTo(0, { duration: reduced ? 0 : 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollPct);

  return (
    <>
      {/* Desktop & Tablet Floating Phone / WhatsApp / Back-to-Top */}
      <div className="fixed right-5 bottom-6 z-40 hidden flex-col items-end gap-3 md:flex">
        <AnimatePresence>
          {showBackTop && (
            <motion.button
              type="button"
              onClick={scrollToTop}
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 10 }}
              whileHover={reduced ? {} : { y: -2 }}
              aria-label="Back to top"
              className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#061C35] shadow-lg ring-1 ring-[#E4E7EC] transition-colors hover:bg-[#F0F9E7]"
            >
              <svg className="absolute inset-0 h-11 w-11 -rotate-90" viewBox="0 0 44 44">
                <circle
                  cx="22"
                  cy="22"
                  r={radius}
                  fill="none"
                  stroke="#E4E7EC"
                  strokeWidth="2.5"
                />
                <circle
                  cx="22"
                  cy="22"
                  r={radius}
                  fill="none"
                  stroke="#268C08"
                  strokeWidth="2.5"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                />
              </svg>
              <ArrowUp className="relative h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Call Floating Button */}
        <a
          href={BUSINESS_CONFIG.contact.phoneHref}
          aria-label="Call Vijay Laxmi Deep Cleaning"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#061C35] text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-[#073B70]"
        >
          <Phone className="h-5 w-5" />
          <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg bg-[#061C35] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
            Call {BUSINESS_CONFIG.contact.phoneDisplay}
          </span>
        </a>

        {/* WhatsApp Floating Button */}
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#268C08] text-white shadow-lg shadow-[#268C08]/30 transition-all duration-200 hover:scale-105 hover:bg-[#155D08]"
        >
          <MessageCircle className="h-5 w-5" />
          <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg bg-[#061C35] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
            WhatsApp Us
          </span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <nav
        aria-label="Quick contact actions"
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#E4E7EC] bg-white/95 backdrop-blur-md md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="grid grid-cols-3 gap-2 px-3 py-2.5">
          <a
            href={BUSINESS_CONFIG.contact.phoneHref}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] px-2 text-xs font-semibold text-[#061C35] active:scale-[0.98]"
          >
            <Phone className="h-4 w-4 text-[#073B70]" />
            <span>Call</span>
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E4E7EC] bg-[#F0F9E7] px-2 text-xs font-semibold text-[#155D08] active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4 text-[#268C08]" />
            <span>WhatsApp</span>
          </a>

          <Link
            to="/get-a-quote"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#268C08] px-2 text-xs font-semibold text-white shadow-sm active:scale-[0.98]"
          >
            <FileText className="h-4 w-4" />
            <span>Get a Quote</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
