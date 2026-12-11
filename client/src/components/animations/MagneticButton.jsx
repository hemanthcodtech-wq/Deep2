import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useIsTouchDevice, usePrefersReducedMotion } from '../../utils/motionConfig';

export default function MagneticButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  strength = 0.25,
  cursorLabel = 'Explore',
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const isTouch = useIsTouchDevice();
  const reduced = usePrefersReducedMotion();

  const handleMouseMove = (e) => {
    if (isTouch || reduced || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const content = (
    <motion.span
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 22, mass: 0.4 }}
      className="inline-flex items-center justify-center gap-2 w-full h-full"
    >
      {children}
    </motion.span>
  );

  const baseClasses = `group relative inline-flex items-center justify-center overflow-hidden transition-all duration-300 ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClasses} data-cursor={cursorLabel} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={baseClasses} data-cursor={cursorLabel} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      data-cursor={cursorLabel}
      {...props}
    >
      {content}
    </button>
  );
}
