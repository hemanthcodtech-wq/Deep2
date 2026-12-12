import { Link } from 'react-router-dom';
import logoImg from '../../assets/logo.png';

export default function BrandLogo({ onDark = false, size = 'md', className = '' }) {
  const heightMap = {
    sm: 'h-11 sm:h-12',
    md: 'h-12 sm:h-14 lg:h-[60px]',
    lg: 'h-14 sm:h-16 lg:h-[72px]',
  };

  return (
    <Link
      to="/"
      aria-label="Vijay Laxmi Deep Cleaning Home"
      className={`inline-flex items-center rounded-xl transition-all duration-300 ${
        onDark ? 'bg-white/95 px-2.5 py-1 shadow-sm' : ''
      } ${className}`}
    >
      <img
        src={logoImg}
        alt="Vijay Laxmi Deep Cleaning logo"
        className={`${heightMap[size] || heightMap.md} w-auto object-contain`}
      />
    </Link>
  );
}
