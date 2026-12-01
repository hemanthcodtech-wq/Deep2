import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { HOME_FAQS } from '../../data/faqs';
import { BUSINESS_CONFIG } from '../../config/business';
import FaqAccordion from '../common/FaqAccordion';
import Reveal from '../animations/Reveal';
import TextReveal from '../animations/TextReveal';

export default function FaqSection() {
  return (
    <section className="bg-[#F5F7FA] py-16 sm:py-24">
      <div className="container-prime">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Intro */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
                Frequently Asked Questions
              </span>
              <TextReveal
                as="h2"
                mode="words"
                text="Clear Answers Before You Book"
                className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]"
              />
              <p className="mt-4 text-sm leading-relaxed text-[#667085] sm:text-base">
                Have a specific property question, custom timeline, or facility protocol? Speak
                directly with our team or request a tailored estimate online.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contact-us"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#061C35] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#073B70]"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={BUSINESS_CONFIG.contact.phoneHref}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#E4E7EC] bg-white px-5 py-2.5 text-sm font-semibold text-[#061C35] transition-colors hover:border-[#268C08]"
                >
                  <Phone className="h-4 w-4 text-[#268C08]" />
                  <span>{BUSINESS_CONFIG.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Animated Accordion */}
          <Reveal className="lg:col-span-7">
            <FaqAccordion items={HOME_FAQS} defaultOpenIndex={0} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
