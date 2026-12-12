import { useEffect, useRef, useState } from 'react';
import { Check, Link2, Share2 } from 'lucide-react';
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTelegramPlane,
  FaWhatsapp,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import toast from 'react-hot-toast';
import { BUSINESS_CONFIG } from '../../config/business';

export function getBlogShareUrl(slug) {
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : BUSINESS_CONFIG.domain.replace(/\/+$/, '');
  return `${origin}/blog/${encodeURIComponent(slug)}`;
}

export default function ShareBlogBar({ post, variant = 'bar', onDark = false }) {
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onEscape = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onOutsideClick);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onOutsideClick);
      document.removeEventListener('keydown', onEscape);
    };
  }, [menuOpen]);

  if (!post?.slug) return null;

  const shareUrl = getBlogShareUrl(post.slug);
  const shareText = `${post.title} — ${post.excerpt || 'Vijay Laxmi Deep Cleaning Blog'}`;

  const socialTargets = [
    {
      name: 'WhatsApp',
      Icon: FaWhatsapp,
      href: `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`,
      className: 'bg-[#25D366] text-white hover:bg-[#1ebe5d]',
    },
    {
      name: 'Facebook',
      Icon: FaFacebookF,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      className: 'bg-[#1877F2] text-white hover:bg-[#1465d8]',
    },
    {
      name: 'X',
      Icon: FaXTwitter,
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(shareUrl)}`,
      className: 'bg-[#0F172A] text-white hover:bg-black',
    },
    {
      name: 'LinkedIn',
      Icon: FaLinkedinIn,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      className: 'bg-[#0A66C2] text-white hover:bg-[#08529e]',
    },
    {
      name: 'Telegram',
      Icon: FaTelegramPlane,
      href: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`,
      className: 'bg-[#229ED9] text-white hover:bg-[#1a8cc4]',
    },
  ];

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success('Blog link copied!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Unable to copy link.');
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt || post.title,
          url: shareUrl,
        });
        setMenuOpen(false);
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    await handleCopyUrl();
  };

  if (variant === 'compact') {
    return (
      <div className="relative" ref={menuRef}>
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label={`Share ${post.title}`}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
            onDark
              ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
              : 'border-[#E4E7EC] bg-[#F5F7FA] text-[#061C35] hover:border-[#268C08]/40 hover:text-[#268C08]'
          }`}
        >
          <Share2 className="h-3.5 w-3.5 text-[#268C08]" />
          <span>Share</span>
        </button>

        {menuOpen && (
          <div className="absolute right-0 bottom-full z-40 mb-2 w-60 rounded-2xl border border-[#E4E7EC] bg-white p-3 text-[#061C35] shadow-xl">
            <div className="mb-2 text-[11px] font-bold tracking-wider text-[#667085] uppercase">
              Share Article
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {socialTargets.map(({ name, Icon, href, className }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  aria-label={`Share on ${name}`}
                  title={`Share on ${name}`}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm transition-transform hover:-translate-y-0.5 ${className}`}
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2 border-t border-[#E4E7EC] pt-2.5">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] px-2.5 py-1.5 text-xs font-semibold text-[#061C35] hover:border-[#268C08]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#268C08]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-3.5 w-3.5 text-[#268C08]" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleNativeShare}
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#061C35] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#073B70]"
              >
                <Share2 className="h-3.5 w-3.5 text-[#8CD923]" />
                <span>Apps</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-2.5 ${
        onDark ? 'text-white' : 'text-[#061C35]'
      }`}
    >
      <span
        className={`mr-1 text-xs font-bold tracking-wider uppercase ${
          onDark ? 'text-slate-300' : 'text-[#667085]'
        }`}
      >
        Share:
      </span>

      {socialTargets.map(({ name, Icon, href, className }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${name}`}
          title={`Share on ${name}`}
          className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-transform hover:-translate-y-0.5 ${className}`}
        >
          <Icon className="text-sm" aria-hidden="true" />
          <span className="hidden sm:inline">{name}</span>
        </a>
      ))}

      <button
        type="button"
        onClick={handleCopyUrl}
        className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors ${
          onDark
            ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
            : 'border-[#E4E7EC] bg-[#F5F7FA] text-[#061C35] hover:border-[#268C08]'
        }`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#8CD923]" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Link2 className="h-3.5 w-3.5 text-[#268C08]" />
            <span>Copy Link</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#268C08] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#155D08]"
      >
        <Share2 className="h-3.5 w-3.5" />
        <span>Share via Apps</span>
      </button>
    </div>
  );
}
