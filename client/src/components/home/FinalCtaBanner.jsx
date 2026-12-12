import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../../config/business';
import MagneticButton from '../animations/MagneticButton';
import Reveal from '../animations/Reveal';

export default function FinalCtaBanner() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container-prime">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#061C35] px-6 py-14 text-white shadow-2xl sm:px-12 sm:py-20">
            <img
              src="/images/service-commercial.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061C35]/90 via-[#061C35]/80 to-[#155D08]/65"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto max-w-3xl text-center">
              <span className="inline-block rounded-full border border-[#8CD923]/30 bg-[#268C08]/25 px-4 py-1 text-xs font-bold tracking-wider text-[#8CD923] uppercase">
                Schedule Your Deep Clean
              </span>
              <h2 className="mt-4 font-display text-page-heading font-extrabold text-white">
                Your Space Deserves a <span className="text-[#8CD923]">Spotless Clean.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-body-fluid text-slate-200">
                Tell us your cleaning requirements and discover a suitable cleaning solution for
                your space.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <MagneticButton
                  to="/get-a-quote"
                  className="min-h-[50px] rounded-xl bg-[#268C08] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#268C08]/30 hover:bg-[#155D08] sm:text-base"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>

                <a
                  href={BUSINESS_CONFIG.contact.phoneHref}
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-[#8CD923]" />
                  <span>Call Now</span>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#8CD923]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
