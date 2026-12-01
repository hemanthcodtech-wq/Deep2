import { useEffect, useState } from 'react';

export const MOTION_CONFIG = {
  durations: {
    fast: 0.22,
    normal: 0.35,
    medium: 0.55,
    slow: 0.8,
  },
  easings: {
    outExpo: [0.16, 1, 0.3, 1],
    inOutCubic: [0.65, 0, 0.35, 1],
    smooth: [0.22, 1, 0.36, 1],
  },
  breakpoints: {
    mobile: 640,
    tablet: 768,
    desktop: 1024,
    wide: 1440,
  },
  viewport: {
    once: true,
    amount: 'some',
  },
};

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const check = () => {
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      setIsTouch(coarse || window.innerWidth < 1024);
    };
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  return isTouch;
}
