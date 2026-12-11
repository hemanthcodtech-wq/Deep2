import { motion } from 'framer-motion';
import { MOTION_CONFIG, usePrefersReducedMotion } from '../../utils/motionConfig';

export default function PageTransition({ children }) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{
        duration: MOTION_CONFIG.durations.normal,
        ease: MOTION_CONFIG.easings.outExpo,
      }}
      className="relative"
    >
      {/* Subtle navy & green top accent bar on transition */}
      <motion.div
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 0.4, ease: MOTION_CONFIG.easings.outExpo }}
        style={{ transformOrigin: 'right center' }}
        className="pointer-events-none fixed top-0 left-0 right-0 z-[70] h-[3px] bg-gradient-to-r from-[#061C35] via-[#268C08] to-[#8CD923]"
        aria-hidden="true"
      />
      {children}
    </motion.div>
  );
}
