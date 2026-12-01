import { motion } from 'framer-motion';
import { MOTION_CONFIG, usePrefersReducedMotion } from '../../utils/motionConfig';

export function StaggerContainer({
  children,
  className = '',
  stagger = 0.08,
  delay = 0,
}) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_CONFIG.viewport}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '', y = 20 }) {
  const reduced = usePrefersReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: MOTION_CONFIG.durations.medium,
            ease: MOTION_CONFIG.easings.outExpo,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export default StaggerContainer;
