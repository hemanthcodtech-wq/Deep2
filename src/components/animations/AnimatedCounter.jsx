import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import gsap from 'gsap';
import { usePrefersReducedMotion } from '../../utils/motionConfig';

export default function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  className = '',
  duration = 1.6,
  delay = 0,
}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (reduced || typeof value !== 'number' || !inView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    // Wait briefly if splash screen overlay is currently covering the viewport
    const splashEl = document.getElementById('prime-splash-overlay');
    const splashWait = splashEl ? 0.55 : 0;

    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: value,
      duration,
      delay: delay + splashWait,
      ease: 'power3.out',
      onUpdate: () => {
        setDisplay(Math.round(obj.val));
      },
    });

    return () => {
      tween.kill();
    };
  }, [value, duration, delay, inView, reduced]);

  const shownValue = reduced || typeof value !== 'number' ? value : display;

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {shownValue}
      {suffix}
    </span>
  );
}
