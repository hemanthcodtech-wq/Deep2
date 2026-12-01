import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Home, Phone } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/animations/PageTransition';
import { usePrefersReducedMotion } from '../utils/motionConfig';

export default function NotFound() {
  const reduced = usePrefersReducedMotion();

  return (
    <PageTransition>
      <SeoHead
        title="Page Not Found"
        description="Oops! This page has been swept away."
        noIndex
      />

      <section className="flex min-h-[75vh] items-center justify-center bg-[#F5F7FA] pt-28 pb-20">
        <div className="container-prime max-w-2xl text-center">
          {/* Cleaning-Themed SVG Illustration with Animated Sweeping Motion */}
          <div className="mx-auto mb-6 flex h-40 w-40 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-[#E4E7EC]">
            <motion.svg
              viewBox="0 0 120 120"
              className="h-28 w-28"
              fill="none"
              animate={
                reduced
                  ? {}
                  : { rotate: [-6, 8, -6], x: [-3, 4, -3] }
              }
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Broom Handle */}
              <path
                d="M78 16L48 66"
                stroke="#061C35"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {/* Broom Collar */}
              <rect
                x="33"
                y="62"
                width="30"
                height="9"
                rx="4"
                transform="rotate(28 33 62)"
                fill="#8CD923"
              />
              {/* Bristles */}
              <path
                d="M28 71L54 85L43 103C38 100 24 93 17 89L28 71Z"
                fill="#073B70"
              />
              {/* Sparkles */}
              <path
                d="M90 36L93 43L100 46L93 49L90 56L87 49L80 46L87 43L90 36Z"
                fill="#268C08"
              />
              <path
                d="M22 32L24 37L29 39L24 41L22 46L20 41L15 39L20 37L22 32Z"
                fill="#8CD923"
              />
            </motion.svg>
          </div>

          <span className="inline-block rounded-full bg-[#F0F9E7] px-4 py-1 text-xs font-bold tracking-wider text-[#268C08] uppercase">
            404 · Page Not Found
          </span>

          <h1 className="mt-4 font-display text-page-heading font-extrabold text-[#061C35]">
            Oops! This Page Has Been Swept Away.
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-body-fluid text-[#667085]">
            The page you are looking for may have moved or no longer exists.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#268C08] px-6 py-3 text-sm font-semibold text-white hover:bg-[#155D08]"
            >
              <Home className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>

            <Link
              to="/services"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#E4E7EC] bg-white px-6 py-3 text-sm font-semibold text-[#061C35] hover:border-[#268C08]"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/contact-us"
              className="inline-flex min-h-[48px] items-center gap-2 px-4 py-3 text-sm font-semibold text-[#073B70] hover:text-[#268C08]"
            >
              <Phone className="h-4 w-4" />
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
