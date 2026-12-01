import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../../utils/motionConfig';

gsap.registerPlugin(ScrollTrigger);

const scrollPositions = new Map();

export default function SmoothScroll({ children }) {
  const reduced = usePrefersReducedMotion();
  const lenisRef = useRef(null);
  const { pathname, search, hash } = useLocation();
  const navigationType = useNavigationType();
  const routeKey = `${pathname}${search}`;

  const scrollToY = useCallback((y) => {
    const lenis = lenisRef.current;
    if (lenis) {
      // Stop any residual wheel inertia before resetting scroll position
      lenis.stop();
      lenis.scrollTo(y, { immediate: true, force: true });
      window.scrollTo(0, y);
      document.documentElement.scrollTop = y;
      document.body.scrollTop = y;
      lenis.start();
    } else {
      window.scrollTo(0, y);
      document.documentElement.scrollTop = y;
      document.body.scrollTop = y;
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    window.__primeLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateTicker = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
      delete window.__primeLenis;
    };
  }, [reduced]);

  useEffect(() => {
    window.__primeScrollTo = scrollToY;
    return () => {
      delete window.__primeScrollTo;
    };
  }, [scrollToY]);

  // Save current scroll position continuously so unmount/mode="wait" captures exact position
  useEffect(() => {
    const savePos = () => {
      scrollPositions.set(routeKey, window.scrollY || document.documentElement.scrollTop || 0);
    };
    window.addEventListener('scroll', savePos, { passive: true });
    return () => {
      savePos();
      window.removeEventListener('scroll', savePos);
    };
  }, [routeKey]);

  // Reset scroll immediately on route change, and again after page transition / lazy mount
  useLayoutEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: -90, force: true });
        } else {
          target.scrollIntoView();
        }
        return;
      }
    }

    if (navigationType === 'POP') {
      const saved = scrollPositions.get(routeKey) || 0;
      scrollToY(saved);
      const t1 = setTimeout(() => scrollToY(saved), 120);
      const t2 = setTimeout(() => ScrollTrigger.refresh(), 380);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }

    // New route navigation: force instant top reset now and after AnimatePresence transition
    scrollToY(0);
    const t1 = setTimeout(() => scrollToY(0), 60);
    const t2 = setTimeout(() => {
      scrollToY(0);
      ScrollTrigger.refresh();
    }, 320);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [routeKey, hash, navigationType, scrollToY]);

  return children;
}
