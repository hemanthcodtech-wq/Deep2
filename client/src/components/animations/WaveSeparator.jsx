import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../../utils/motionConfig';

gsap.registerPlugin(ScrollTrigger);

export default function WaveSeparator({
  topColor = 'transparent',
  bottomColor = '#FFFFFF',
  accentColor = '#8CD923',
  showAccent = true,
  flip = false,
  className = '',
  animateOnScroll = true,
}) {
  const pathRef = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !animateOnScroll || !pathRef.current) return;
    const el = pathRef.current;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 10 },
        {
          y: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reduced, animateOnScroll]);

  return (
    <div
      className={`pointer-events-none relative w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        ref={pathRef}
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="block h-12 w-full sm:h-16 md:h-20 lg:h-24 will-change-transform"
      >
        {showAccent && (
          <path
            d="M0,46 C260,104 520,12 840,56 C1110,92 1290,34 1440,54 L1440,110 L0,110 Z"
            fill={accentColor}
            fillOpacity="0.9"
          />
        )}
        <path
          d="M0,62 C300,112 580,22 920,66 C1170,98 1330,48 1440,66 L1440,110 L0,110 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
