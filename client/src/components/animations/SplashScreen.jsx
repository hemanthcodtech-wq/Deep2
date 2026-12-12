import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import flashLogoImg from '../../assets/flash.png';
import { usePrefersReducedMotion } from '../../utils/motionConfig';

const SESSION_KEY = 'pdc_splash_shown_v1';

export default function SplashScreen() {
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }

    const totalMs = reduced ? 550 : 1750;
    const timer = setTimeout(() => {
      setVisible(false);
    }, totalMs);

    return () => clearTimeout(timer);
  }, [visible, reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="prime-splash"
          id="prime-splash-overlay"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          exit={
            reduced
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  clipPath: 'ellipse(140% 0% at 50% 0%)',
                  opacity: 0,
                  transition: { duration: 0.35, ease: [0.65, 0, 0.35, 1] },
                }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6"
          aria-hidden="true"
        >
          {/* 0-300ms: Subtle green circular accent */}
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: reduced ? 0.15 : 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="pointer-events-none absolute -top-10 h-44 w-44 rounded-full bg-[#F0F9E7] blur-xl" />

            {/* 300-900ms: Reveal Vijay Laxmi Deep Cleaning logo & brand mark */}
            <motion.div
              initial={reduced ? { opacity: 1 } : { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.4 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              transition={{
                delay: reduced ? 0 : 0.25,
                duration: reduced ? 0.2 : 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-10 flex flex-col items-center"
            >
              <img
                src={flashLogoImg}
                alt="Vijay Laxmi Deep Cleaning"
                className="h-44 w-auto max-w-[85vw] object-contain sm:h-56 md:h-64"
              />
            </motion.div>

            {/* 900-1200ms: Green sweeping curve underneath logo */}
            <motion.svg
              viewBox="0 0 280 20"
              className="relative z-10 mt-2 h-4 w-56 sm:w-64"
              fill="none"
            >
              <motion.path
                d="M10 14 Q140 2 270 12"
                stroke="#268C08"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  delay: reduced ? 0 : 0.85,
                  duration: reduced ? 0.15 : 0.35,
                  ease: 'easeOut',
                }}
              />
            </motion.svg>

            {/* 1200-1500ms: Reveal tagline */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reduced ? 0.1 : 1.15,
                duration: reduced ? 0.15 : 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-10 mt-3 font-display text-sm font-semibold tracking-wide text-[#061C35] sm:text-base"
            >
              Cleaner Spaces. <span className="text-[#268C08]">Healthier Living.</span>
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
