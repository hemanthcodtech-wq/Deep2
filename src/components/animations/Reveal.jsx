import { motion } from 'framer-motion';
import { MOTION_CONFIG, usePrefersReducedMotion } from '../../utils/motionConfig';

export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  x = 0,
  duration = MOTION_CONFIG.durations.medium,
  as = 'div',
}) {
  const reduced = usePrefersReducedMotion();
  const Component = motion[as] || motion.div;

  if (reduced) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={MOTION_CONFIG.viewport}
      transition={{
        duration,
        delay,
        ease: MOTION_CONFIG.easings.outExpo,
      }}
    >
      {children}
    </Component>
  );
}
