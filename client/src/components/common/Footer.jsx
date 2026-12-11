import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { SERVICE_CATEGORIES } from '../../data/categories';
import BrandLogo from './BrandLogo';
import SocialLinks from './SocialLinks';
import WaveSeparator from '../animations/WaveSeparator';

function CollapsibleFooterColumn({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-white/10 py-3 md:border-none md:py-0">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-expanded={open}
        className="flex min-h-[44px] w-full items-center justify-between text-left font-display text-sm font-bold tracking-wide text-white uppercase md:hidden"
      >
        <span>{title}</span>
        <ChevronDown
          className={`h-4 w-4 text-[#8CD923] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <h3 className="hidden font-display text-sm font-bold tracking-wider text-white uppercase md:block">
        {title}
      </h3>

      <div className={`${open ? 'mt-3 block' : 'hidden'} md:mt-5 md:block`}>{children}</div>
    </div>
  );
}

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const currentYear = CURRENT_YEAR;

  return (
    <footer className="relative bg-[#061C35] text-slate-300">
      {/* Green Curved Top Separator */}
      <WaveSeparator
        topColor="#FFFFFF"
        bottomColor="#061C35"
        accentColor="#268C08"
        showAccent
      />

      <div className="container-prime pt-8 pb-12 md:pt-12 md:pb-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Company Info */}
          <div className="lg:col-span-4">
            <BrandLogo onDark size="lg" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {BUSINESS_CONFIG.primaryTagline} across residential, commercial, industrial,
              and healthcare environments. {BUSINESS_CONFIG.secondaryTagline}
            </p>
            <div className="mt-6">
              <SocialLinks variant="dark" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <CollapsibleFooterColumn title="Quick Links">
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Services', to: '/services' },
                  { label: 'About Us', to: '/about-us' },
                  { label: 'Blog', to: '/blog' },
                  { label: 'Contact Us', to: '/contact-us' },
                  { label: 'Get a Quote', to: '/get-a-quote' },
                ].map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex items-center text-slate-300 transition-colors hover:text-[#8CD923]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </CollapsibleFooterColumn>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <CollapsibleFooterColumn title="Our Services">
              <ul className="space-y-2.5 text-sm">
                {SERVICE_CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/services/${cat.slug}`}
                      className="inline-flex items-center text-slate-300 transition-colors hover:text-[#8CD923]"
                    >
                      {cat.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </CollapsibleFooterColumn>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <CollapsibleFooterColumn title="Contact" defaultOpen>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={BUSINESS_CONFIG.contact.phoneHref}
                    className="flex items-start gap-2.5 text-slate-300 transition-colors hover:text-[#8CD923]"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8CD923]" />
                    <span>{BUSINESS_CONFIG.contact.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                    className="flex items-start gap-2.5 text-slate-300 transition-colors hover:text-[#8CD923]"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8CD923]" />
                    <span>{BUSINESS_CONFIG.contact.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5 text-slate-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8CD923]" />
                  <span>
                    {BUSINESS_CONFIG.contact.addressLine1}, {BUSINESS_CONFIG.contact.addressLine2}
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-slate-300">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8CD923]" />
                  <span>{BUSINESS_CONFIG.contact.businessHours}</span>
                </li>
              </ul>
            </CollapsibleFooterColumn>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {currentYear} {BUSINESS_CONFIG.brandName}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-[#8CD923]">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-[#8CD923]">
              Terms and Conditions
            </Link>
            <Link to="/admin/login" className="transition-colors hover:text-[#8CD923]">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
