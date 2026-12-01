import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../utils/motionConfig';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 right-0 z-[65] h-[3px] bg-transparent"
      role="progressbar"
      aria-label="Page reading progress"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full bg-gradient-to-r from-[#268C08] to-[#8CD923] ${
          reduced ? '' : 'transition-[width] duration-75 ease-out'
        }`}
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
