import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Check,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench,
  ClipboardList,
} from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../../config/business';
import MagneticButton from '../animations/MagneticButton';
import TextReveal from '../animations/TextReveal';
import {
  MOTION_CONFIG,
  useIsTouchDevice,
  usePrefersReducedMotion,
} from '../../utils/motionConfig';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  { icon: ShieldCheck, label: 'Trained Cleaning Professionals' },
  { icon: Sparkles, label: 'Safe & Effective Practices' },
  { icon: Wrench, label: 'Appropriate Equipment' },
  { icon: ClipboardList, label: 'Systematic & Reliable' },
];

export default function HeroSection() {
  const reduced = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();
  const sectionRef = useRef(null);
  const bgParallaxRef = useRef(null);
  const specialistParallaxRef = useRef(null);
  const waveAccentRef = useRef(null);

  useEffect(() => {
    if (reduced || isTouch || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (bgParallaxRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (specialistParallaxRef.current) {
        gsap.to(specialistParallaxRef.current, {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (waveAccentRef.current) {
        gsap.to(waveAccentRef.current, {
          y: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced, isTouch]);

  return (
    <section ref={sectionRef} className="relative bg-white">
      {/* Dark Navy Curved Hero Container */}
      <div className="relative overflow-hidden bg-[#061C35] pt-[76px] text-white lg:pt-32">
        {/* Top White-to-Green-to-Navy Wave Separator on Mobile/Tablet (matches reference) */}
        <div className="pointer-events-none relative z-20 -mt-px w-full lg:hidden" aria-hidden="true">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="block h-10 w-full sm:h-12"
          >
            <path
              d="M0,0 L1440,0 L1440,56 C1160,115 760,20 360,80 C160,108 40,72 0,48 Z"
              fill="#FFFFFF"
            />
            <path
              d="M0,48 C40,72 160,108 360,80 C760,20 1160,115 1440,56 L1440,74 C1160,132 760,38 360,96 C160,122 40,86 0,62 Z"
              fill="#8CD923"
            />
          </svg>
        </div>

        {/* Background Blurred Modern Interior & Lighting with Desktop Scroll Parallax */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div ref={bgParallaxRef} className="h-[115%] w-full will-change-transform">
            <motion.img
              src="/images/hero-interior.jpg"
              alt=""
              loading="eager"
              fetchPriority="high"
              initial={reduced ? {} : { scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: MOTION_CONFIG.easings.outExpo }}
              className="h-full w-full object-cover opacity-35 blur-[1px]"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#061C35]/92 via-[#061C35]/78 to-[#073B70]/60" />
          <div className="absolute -top-24 right-0 h-[460px] w-[460px] rounded-full bg-[#0C4B8C]/40 blur-3xl" />
          <div className="absolute bottom-8 -left-20 h-[360px] w-[360px] rounded-full bg-[#268C08]/20 blur-3xl" />
        </div>

        {/* Hero Main Content */}
        <div className="container-prime relative z-10 pt-3 pb-14 sm:pt-6 sm:pb-18 lg:pt-4 lg:pb-16">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Editorial Headline, Highlights & Desktop CTAs */}
            <div className="relative z-20 max-w-[60%] sm:max-w-[56%] lg:col-span-7 lg:max-w-none lg:pt-4">
              <motion.div
                initial={reduced ? {} : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: MOTION_CONFIG.easings.outExpo }}
                className="mb-3 hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-[0.16em] text-[#8CD923] uppercase backdrop-blur-sm lg:inline-flex"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#8CD923]" />
                <span>Professional Cleaning Solutions</span>
              </motion.div>

              <h1 className="font-display text-[2rem] leading-[1.06] font-extrabold tracking-tight text-white sm:text-5xl lg:text-hero-display">
                <TextReveal
                  as="span"
                  mode="lines"
                  immediate
                  lines={['Professional', 'Deep Cleaning', 'Services']}
                  highlightWords={['Deep Cleaning']}
                  highlightClassName="text-[#8CD923]"
                />
              </h1>

              {/* Animated green accent underline */}
              <motion.div
                initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: 0.65, ease: MOTION_CONFIG.easings.outExpo }}
                style={{ transformOrigin: 'left center' }}
                className="mt-2 hidden h-1 w-44 rounded-full bg-gradient-to-r from-[#8CD923] to-[#268C08] lg:block"
                aria-hidden="true"
              />

              {/* Compact Mobile Subtitle (matches reference) */}
              <p className="mt-2.5 text-xs leading-snug font-medium text-slate-200 sm:text-sm lg:hidden">
                Homes | Offices | Hospitals |<br />
                Industries & More
              </p>

              {/* Full Desktop Description */}
              <motion.p
                initial={reduced ? {} : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.5, ease: MOTION_CONFIG.easings.outExpo }}
                className="mt-5 hidden max-w-2xl text-body-fluid text-slate-200 lg:block"
              >
                Expert deep cleaning solutions for homes, offices, hospitals, industries and
                commercial spaces. Experience a cleaner, fresher and more comfortable
                environment with <strong className="font-semibold text-white">Vijay Laxmi Deep Cleaning</strong>.
              </motion.p>

              {/* 4 Service Highlights */}
              <motion.ul
                initial={reduced ? {} : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.5, ease: MOTION_CONFIG.easings.outExpo }}
                className="mt-4 grid grid-cols-1 gap-2 sm:mt-5 lg:mt-6 lg:grid-cols-2 lg:gap-2.5"
              >
                {HIGHLIGHTS.map(({ label }, i) => (
                  <motion.li
                    key={label}
                    initial={reduced ? {} : { opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.28 + i * 0.06,
                      duration: 0.45,
                      ease: MOTION_CONFIG.easings.outExpo,
                    }}
                    className="flex items-center gap-2 text-xs font-medium text-slate-100 sm:text-sm lg:rounded-xl lg:border lg:border-white/10 lg:bg-white/5 lg:px-3.5 lg:py-2.5 lg:transition-colors lg:hover:border-[#8CD923]/40 lg:hover:bg-white/10"
                  >
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8CD923] to-[#268C08] text-[#061C35] lg:h-5 lg:w-5">
                      <Check className="h-2.5 w-2.5 stroke-[3] lg:h-3 lg:w-3" />
                    </span>
                    <span>{label}</span>
                  </motion.li>
                ))}
              </motion.ul>

              {/* Desktop CTAs */}
              <motion.div
                initial={reduced ? {} : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5, ease: MOTION_CONFIG.easings.outExpo }}
                className="mt-8 hidden flex-wrap items-center gap-3.5 lg:flex"
              >
                <MagneticButton
                  to="/get-a-quote"
                  cursorLabel="Explore"
                  className="btn-sheen min-h-[52px] rounded-full bg-gradient-to-r from-[#8CD923] via-[#268C08] to-[#155D08] px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-[#268C08]/35 hover:brightness-105"
                >
                  <span>
                    {BUSINESS_CONFIG.offersFreeQuote ? 'Get a Free Quote' : 'Request a Quote'}
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </MagneticButton>

                <Link
                  to="/services"
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <span>Explore Services</span>
                </Link>

                <a
                  href={BUSINESS_CONFIG.contact.phoneHref}
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-[#8CD923] hover:text-[#8CD923]"
                >
                  <Phone className="h-4 w-4 text-[#8CD923]" />
                  <span>Call Now</span>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-[#8CD923] hover:text-[#8CD923]"
                >
                  <MessageCircle className="h-4 w-4 text-[#8CD923]" />
                  <span>WhatsApp</span>
                </a>
              </motion.div>
            </div>

            {/* Desktop Right Column: Seamless Specialist Cutout + Floating Accents */}
            <div className="relative hidden lg:col-span-5 lg:flex lg:items-start lg:justify-end">
              <div ref={specialistParallaxRef} className="relative flex w-full justify-end will-change-transform">
                <motion.div
                  initial={reduced ? {} : { opacity: 0.85, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.12, ease: MOTION_CONFIG.easings.outExpo }}
                  className="relative flex w-full justify-end"
                >
                  {/* Soft architectural glow behind specialist */}
                  <div
                    className="pointer-events-none absolute top-4 right-6 h-80 w-80 rounded-full bg-[#0C4B8C]/45 blur-3xl"
                    aria-hidden="true"
                  />

                  {/* Subtle animated 4-point brand sparkles inspired by logo */}
                  {!reduced && (
                    <>
                      <motion.svg
                        viewBox="0 0 24 24"
                        className="pointer-events-none absolute top-10 left-14 z-20 h-7 w-7 text-[#8CD923]"
                        animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.65, 1, 0.65], rotate: [0, 12, 0] }}
                        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                        aria-hidden="true"
                      >
                        <path fill="currentColor" d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                      </motion.svg>
                      <motion.svg
                        viewBox="0 0 24 24"
                        className="pointer-events-none absolute top-28 right-4 z-20 h-5 w-5 text-[#8CD923]"
                        animate={{ scale: [1, 0.75, 1], opacity: [0.9, 0.5, 0.9] }}
                        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                        aria-hidden="true"
                      >
                        <path fill="currentColor" d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                      </motion.svg>
                    </>
                  )}

                  {/* Floating highlight badge */}
                  <motion.div
                    initial={reduced ? {} : { opacity: 0, x: -16 }}
                    animate={
                      reduced
                        ? {}
                        : { opacity: 1, x: 0, y: [0, -5, 0] }
                    }
                    transition={{
                      opacity: { delay: 0.5, duration: 0.5 },
                      x: { delay: 0.5, duration: 0.5 },
                      y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
                    }}
                    className="absolute top-36 left-2 z-20 rounded-2xl border border-white/15 bg-[#061C35]/85 px-4 py-2.5 shadow-xl backdrop-blur-md"
                  >
                    <p className="text-[10px] font-bold tracking-wider text-[#8CD923] uppercase">
                      Area-Wise Care
                    </p>
                    <p className="text-xs font-semibold text-white">
                      HEPA & Surface-Safe Tools
                    </p>
                  </motion.div>

                  <img
                    src="/images/hero-specialist-cutout.png"
                    alt="Vijay Laxmi Deep Cleaning specialist in navy and green uniform holding cleaning equipment"
                    loading="eager"
                    fetchPriority="high"
                    className="relative z-10 -mt-10 -mb-32 h-[620px] w-auto max-w-none object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)] xl:-mt-14 xl:-mb-36 xl:h-[670px]"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Right-Side Seamless Specialist Cutout aligned higher beside headline & tucked into bottom wave */}
        <motion.div
          initial={reduced ? {} : { opacity: 0.8, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: MOTION_CONFIG.easings.outExpo }}
          className="pointer-events-none absolute top-[88px] -right-6 bottom-0 z-10 flex justify-end sm:top-[104px] sm:-right-2 lg:hidden"
        >
          <img
            src="/images/hero-specialist-cutout.png"
            alt="Vijay Laxmi Deep Cleaning specialist in uniform"
            loading="eager"
            fetchPriority="high"
            className="h-[390px] w-auto max-w-none object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.45)] sm:h-[470px]"
          />
        </motion.div>

        {/* Bottom Organic Sweeping Green & White Wave with scroll accent */}
        <div className="pointer-events-none relative z-20 -mb-1 w-full" aria-hidden="true">
          <svg
            viewBox="0 0 1440 132"
            preserveAspectRatio="none"
            className="block h-14 w-full sm:h-20 lg:h-24"
          >
            <g ref={waveAccentRef}>
              <path
                d="M0,92 C280,12 620,12 960,64 C1180,98 1340,76 1440,56 L1440,132 L0,132 Z"
                fill="#8CD923"
              />
              <path
                d="M0,106 C300,26 640,24 980,76 C1200,110 1350,90 1440,74 L1440,132 L0,132 Z"
                fill="#268C08"
                fillOpacity="0.92"
              />
            </g>
            <path
              d="M0,118 C320,42 660,40 1000,90 C1210,120 1360,104 1440,92 L1440,132 L0,132 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </div>

      {/* Mobile Below-Wave Pill CTAs (matches reference layout) */}
      <div className="container-prime pt-3 pb-4 lg:hidden">
        <Link
          to="/get-a-quote"
          className="btn-sheen flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8CD923] via-[#268C08] to-[#155D08] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-[#268C08]/25 active:scale-[0.99]"
        >
          <span>
            {BUSINESS_CONFIG.offersFreeQuote ? 'Get a Free Quote' : 'Request a Quote'}
          </span>
          <ArrowRight className="h-4 w-4" />
        </Link>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <a
            href={BUSINESS_CONFIG.contact.phoneHref}
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#E4E7EC] bg-white px-4 py-2.5 text-sm font-semibold text-[#061C35] shadow-xs active:scale-[0.98]"
          >
            <Phone className="h-4 w-4 text-[#268C08]" />
            <span>Call Now</span>
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#E4E7EC] bg-white px-4 py-2.5 text-sm font-semibold text-[#061C35] shadow-xs active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4 text-[#268C08]" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
