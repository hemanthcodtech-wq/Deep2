import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MOTION_CONFIG, usePrefersReducedMotion } from '../../utils/motionConfig';

export default function ImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  variant = 'curtain', // 'curtain' | 'horizontal' | 'scale'
  delay = 0,
  priority = false,
  cursorLabel = 'View',
}) {
  const reduced = usePrefersReducedMotion();
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, amount: 'some' });

  if (reduced) {
    return (
      <div className={`overflow-hidden ${className}`} data-cursor={cursorLabel}>
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  const curtainInitial =
    variant === 'horizontal'
      ? { scaleX: 1, transformOrigin: 'right center' }
      : { scaleY: 1, transformOrigin: 'bottom center' };

  const curtainAnimate =
    variant === 'horizontal'
      ? { scaleX: inView ? 0 : 1 }
      : { scaleY: inView ? 0 : 1 };

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden bg-[#061C35]/5 ${className}`}
      data-cursor={cursorLabel}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="eager"
        fetchPriority={priority ? 'high' : 'auto'}
        initial={{ scale: 1.07 }}
        animate={inView ? { scale: 1 } : { scale: 1.07 }}
        transition={{ duration: 0.9, delay, ease: MOTION_CONFIG.easings.outExpo }}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />

      {variant !== 'scale' && (
        <motion.div
          initial={curtainInitial}
          animate={curtainAnimate}
          transition={{
            duration: MOTION_CONFIG.durations.slow,
            delay,
            ease: MOTION_CONFIG.easings.outExpo,
          }}
          className="pointer-events-none absolute inset-0 bg-[#061C35]/15"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
