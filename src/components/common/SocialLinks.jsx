import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { BUSINESS_CONFIG } from '../../config/business';

const SOCIAL_ITEMS = [
  {
    key: 'instagram',
    label: 'Instagram',
    href: BUSINESS_CONFIG.social.instagram,
    Icon: FaInstagram,
  },
  {
    key: 'facebook',
    label: 'Facebook',
    href: BUSINESS_CONFIG.social.facebook,
    Icon: FaFacebookF,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    href: BUSINESS_CONFIG.social.linkedin,
    Icon: FaLinkedinIn,
  },
  {
    key: 'youtube',
    label: 'YouTube',
    href: BUSINESS_CONFIG.social.youtube,
    Icon: FaYoutube,
  },
];

export default function SocialLinks({ variant = 'dark', size = 'md', showYouTube = true }) {
  const items = showYouTube ? SOCIAL_ITEMS : SOCIAL_ITEMS.slice(0, 3);

  const variantClass =
    variant === 'light'
      ? 'border-[#E4E7EC] bg-[#F5F7FA] text-[#061C35] hover:border-[#268C08] hover:bg-[#268C08] hover:text-white'
      : variant === 'minimal'
      ? 'border-transparent bg-transparent text-slate-300 hover:text-[#8CD923]'
      : 'border-white/15 bg-white/5 text-white hover:border-[#8CD923] hover:bg-[#268C08]';

  const sizeClass =
    size === 'sm'
      ? 'h-6 w-6 text-xs'
      : 'h-10 w-10 text-base';

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {items.map(({ key, label, href, Icon }) => {
        if (!href) return null;
        return (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={`inline-flex items-center justify-center rounded-xl border transition-all duration-200 hover:-translate-y-0.5 ${sizeClass} ${variantClass}`}
          >
            <Icon aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
