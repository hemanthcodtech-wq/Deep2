import { useEffect, useRef, useState } from 'react';
import { useIsTouchDevice, usePrefersReducedMotion } from '../../utils/motionConfig';

export default function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const reduced = usePrefersReducedMotion();
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);
  const [hiddenOnInput, setHiddenOnInput] = useState(false);

  useEffect(() => {
    if (isTouch || reduced) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target;
      if (
        target &&
        target.closest('input, textarea, select, [contenteditable="true"], .no-custom-cursor')
      ) {
        setHiddenOnInput(true);
        setLabel('');
        return;
      }
      setHiddenOnInput(false);

      const cursorTarget = target?.closest?.('[data-cursor]');
      if (cursorTarget) {
        setLabel(cursorTarget.getAttribute('data-cursor') || '');
      } else {
        setLabel('');
      }
    };

    const handleLeave = () => {
      setVisible(false);
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isTouch, reduced]);

  if (isTouch || reduced) return null;

  const isExpanded = Boolean(label);
  const opacityClass = visible && !hiddenOnInput ? 'opacity-100' : 'opacity-0';

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      {/* Inner green dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#268C08] transition-opacity duration-200 ${
          isExpanded ? 'opacity-0' : opacityClass
        }`}
      />
      {/* Outer ring / contextual pill */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color,opacity] duration-200 ${opacityClass} ${
          isExpanded
            ? '-ml-9 -mt-9 h-[72px] w-[72px] border-[#8CD923] bg-[#061C35]/90 text-[11px] font-semibold tracking-wide text-white shadow-lg'
            : '-ml-4 -mt-4 h-8 w-8 border-[#268C08]/55 bg-transparent'
        }`}
      >
        {isExpanded && <span>{label}</span>}
      </div>
    </div>
  );
}
