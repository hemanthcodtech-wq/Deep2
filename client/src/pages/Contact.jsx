import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldAlert } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../config/business';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SocialLinks from '../components/common/SocialLinks';
import ContactForm from '../components/forms/ContactForm';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/animations/PageTransition';
import TextReveal from '../components/animations/TextReveal';
import { buildBreadcrumbSchema } from '../utils/seo';

export default function Contact() {
  const { contact, mapEmbedUrl } = BUSINESS_CONFIG;

  return (
    <PageTransition>
      <SeoHead
        title="Contact Us"
        description="Have a question or need a deep cleaning service? Get in touch with Vijay Laxmi Deep Cleaning today."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact Us', path: '/contact-us' },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="bg-[#061C35] pt-28 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="container-prime">
          <Breadcrumbs items={[{ name: 'Contact Us' }]} onDark />
          <div className="mt-6 max-w-2xl">
            <h1 className="font-display text-page-heading font-extrabold text-white">
              <TextReveal
                as="span"
                mode="words"
                immediate
                text="Contact Us"
                highlightWords={['Us']}
              />
            </h1>
            <p className="mt-4 text-body-fluid text-slate-300">
              Have a question or need a deep cleaning service? Get in touch with our team today.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid: Form + Contact Info Cards */}
      <section className="bg-[#F5F7FA] py-12 sm:py-20">
        <div className="container-prime grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="rounded-3xl border border-[#E4E7EC] bg-white p-6 shadow-sm sm:p-9 lg:col-span-7">
            <span className="text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              Enquiry Desk
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#061C35] sm:text-3xl">
              Send Us an Enquiry
            </h2>
            <p className="mt-2 mb-6 text-sm text-[#667085]">
              Fill out your property and service details below and our team will respond promptly.
            </p>

            <ContactForm />
          </div>

          {/* Contact Cards */}
          <div className="space-y-5 lg:col-span-5">
            {contact.isSampleContact && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-[#073B70]/20 bg-white p-4 text-xs text-[#073B70]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#268C08]" />
                <span>
                  Sample contact placeholders are currently configured in{' '}
                  <code className="rounded bg-[#F5F7FA] px-1 py-0.5">src/config/business.js</code>{' '}
                  pending final client verification.
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={contact.phoneHref}
                className="flex items-start gap-4 rounded-2xl border border-[#E4E7EC] bg-white p-5 transition-all hover:border-[#268C08]/50 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0F9E7] text-[#268C08]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#667085] uppercase">Phone</div>
                  <div className="mt-0.5 font-display text-base font-bold text-[#061C35]">
                    {contact.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${contact.email}`}
                className="flex items-start gap-4 rounded-2xl border border-[#E4E7EC] bg-white p-5 transition-all hover:border-[#268C08]/50 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0F9E7] text-[#268C08]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#667085] uppercase">Email</div>
                  <div className="mt-0.5 font-display text-base font-bold text-[#061C35] break-all">
                    {contact.email}
                  </div>
                </div>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-2xl border border-[#E4E7EC] bg-white p-5 transition-all hover:border-[#268C08]/50 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#268C08] text-white">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#667085] uppercase">WhatsApp</div>
                  <div className="mt-0.5 font-display text-base font-bold text-[#061C35]">
                    Chat on WhatsApp
                  </div>
                  <div className="text-xs text-[#667085]">Quick photo sharing & queries</div>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-[#E4E7EC] bg-white p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#061C35] text-[#8CD923]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#667085] uppercase">
                    Office Address
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[#061C35]">
                    {contact.addressLine1}
                  </div>
                  <div className="text-sm text-[#667085]">{contact.addressLine2}</div>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#E4E7EC] bg-white p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#061C35] text-[#8CD923]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#667085] uppercase">
                    Business Hours
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[#061C35]">
                    {contact.businessHours}
                  </div>
                  <div className="mt-2 text-xs font-semibold text-[#268C08] uppercase">
                    Service Areas
                  </div>
                  <ul className="mt-1 space-y-1 text-xs text-[#667085]">
                    {contact.serviceAreas.map((area) => (
                      <li key={area}>• {area}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5 sm:col-span-2 lg:col-span-1">
                <div className="text-xs font-semibold text-[#667085] uppercase">
                  Connect on Social Media
                </div>
                <p className="mt-1 mb-3.5 text-xs text-[#667085]">
                  Follow Vijay Laxmi Deep Cleaning for cleaning guides, project updates, and hygiene tips.
                </p>
                <SocialLinks variant="light" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-prime">
          <h2 className="font-display text-2xl font-bold text-[#061C35]">Location & Coverage</h2>
          <div className="mt-5 overflow-hidden rounded-3xl border border-[#E4E7EC] bg-[#F5F7FA]">
            {mapEmbedUrl ? (
              <iframe
                title="Vijay Laxmi Deep Cleaning Business Location"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full border-0 sm:h-96"
                allowFullScreen
              />
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#061C35] text-[#8CD923]">
                  <MapPin className="h-6 w-6" />
                </div>
                <p className="font-display text-lg font-bold text-[#061C35]">
                  {contact.addressLine1}, {contact.addressLine2}
                </p>
                <p className="max-w-lg text-sm text-[#667085]">
                  Google Maps embed activates automatically once the verified{' '}
                  <code>VITE_GOOGLE_MAPS_EMBED_URL</code> is configured.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
