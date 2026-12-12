import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  FileText,
  Info,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import Breadcrumbs from './Breadcrumbs';
import PageTransition from '../animations/PageTransition';
import Reveal from '../animations/Reveal';
import TextReveal from '../animations/TextReveal';
import WaveSeparator from '../animations/WaveSeparator';
import { BUSINESS_CONFIG, getWhatsAppUrl } from '../../config/business';

export default function LegalPageLayout({
  breadcrumbLabel,
  badgeLabel,
  title,
  highlightWords = [],
  subtitle,
  lastUpdated = 'December 2026',
  reviewNotice,
  summaryCards = [],
  sections = [],
  siblingLink,
}) {
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [activeId, setActiveId] = useState(sections[0]?.id || '');

  useEffect(() => {
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-22% 0px -65% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    setMobileTocOpen(false);
    setActiveId(id);
    if (window.__primeLenis) {
      window.__primeLenis.scrollTo(target, { offset: -110 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#061C35] pt-28 text-white lg:pt-40">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid-dark opacity-45" />
        <div
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#268C08]/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-prime relative z-10 pb-14 sm:pb-16">
          <Breadcrumbs items={[{ name: breadcrumbLabel }]} onDark />

          <div className="mt-6 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8CD923]/30 bg-[#268C08]/20 px-3.5 py-1 text-xs font-bold tracking-wider text-[#8CD923] uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{badgeLabel}</span>
            </span>

            <h1 className="mt-4 font-display text-page-heading font-extrabold text-white">
              <TextReveal
                as="span"
                mode="words"
                immediate
                text={title}
                highlightWords={highlightWords}
              />
            </h1>

            <p className="mt-4 text-body-fluid text-slate-300">{subtitle}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-300">
              <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-medium">
                Last Updated: <strong className="text-white">{lastUpdated}</strong>
              </span>
              <span className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-medium">
                Applies to: <strong className="text-white">{BUSINESS_CONFIG.brandName}</strong>
              </span>
            </div>
          </div>
        </div>

        <WaveSeparator
          topColor="transparent"
          bottomColor="#F5F7FA"
          accentColor="#8CD923"
          showAccent
          animateOnScroll={false}
        />
      </section>

      {/* At-a-Glance Summary Strip */}
      {summaryCards.length > 0 && (
        <section className="bg-[#F5F7FA] pt-4 pb-8 sm:pt-6 sm:pb-12">
          <div className="container-prime">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {summaryCards.map((card, i) => {
                const Icon = card.icon || ShieldCheck;
                return (
                  <Reveal key={card.title} delay={i * 0.05}>
                    <div className="h-full rounded-2xl border border-[#E4E7EC] bg-white p-5 shadow-xs">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F9E7] text-[#268C08]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h2 className="mt-3.5 font-display text-base font-bold text-[#061C35]">
                        {card.title}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                        {card.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Main 2-Column Legal Document */}
      <section className="bg-[#F5F7FA] pb-16 sm:pb-24">
        <div className="container-prime">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Mobile Collapsible TOC */}
            <div className="lg:hidden">
              <div className="rounded-2xl border border-[#E4E7EC] bg-white p-4 shadow-xs">
                <button
                  type="button"
                  onClick={() => setMobileTocOpen((p) => !p)}
                  aria-expanded={mobileTocOpen}
                  className="flex min-h-[44px] w-full items-center justify-between text-left text-sm font-bold text-[#061C35]"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText className="h-4 w-4 text-[#268C08]" />
                    <span>Jump to Section ({sections.length})</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#268C08] transition-transform duration-200 ${
                      mobileTocOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileTocOpen && (
                  <nav aria-label="Document sections" className="mt-3 space-y-1 border-t border-[#E4E7EC] pt-3">
                    {sections.map((sec) => (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => scrollToSection(sec.id)}
                        className={`block w-full rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          activeId === sec.id
                            ? 'bg-[#F0F9E7] text-[#155D08]'
                            : 'text-[#667085] hover:bg-[#F5F7FA]'
                        }`}
                      >
                        {sec.number}. {sec.title}
                      </button>
                    ))}
                  </nav>
                )}
              </div>
            </div>

            {/* Desktop Sticky Navigation Sidebar */}
            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-28 space-y-5">
                <div className="rounded-3xl border border-[#E4E7EC] bg-white p-6 shadow-xs">
                  <h2 className="font-display text-xs font-bold tracking-[0.14em] text-[#268C08] uppercase">
                    On This Page
                  </h2>
                  <nav aria-label="Document sections" className="mt-4 space-y-1">
                    {sections.map((sec) => {
                      const active = activeId === sec.id;
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => scrollToSection(sec.id)}
                          className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all ${
                            active
                              ? 'bg-[#F0F9E7] font-semibold text-[#155D08]'
                              : 'text-[#667085] hover:bg-[#F5F7FA] hover:text-[#061C35]'
                          }`}
                        >
                          <span
                            className={`text-xs font-bold ${
                              active ? 'text-[#268C08]' : 'text-slate-400'
                            }`}
                          >
                            {sec.number}
                          </span>
                          <span className="truncate">{sec.title}</span>
                        </button>
                      );
                    })}
                  </nav>

                  {siblingLink && (
                    <div className="mt-5 border-t border-[#E4E7EC] pt-4">
                      <Link
                        to={siblingLink.to}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#073B70] hover:text-[#268C08]"
                      >
                        <span>Read {siblingLink.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </div>

                {/* Help Card */}
                <div className="rounded-3xl bg-[#061C35] p-6 text-white shadow-sm">
                  <h3 className="font-display text-base font-bold text-white">
                    Questions About Our Policies?
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Reach out to our coordination team for clarification on customer data handling
                    or service booking terms.
                  </p>
                  <div className="mt-4 space-y-2 text-xs">
                    <a
                      href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                      className="flex items-center gap-2 text-slate-200 hover:text-[#8CD923]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#8CD923]" />
                      <span className="break-all">{BUSINESS_CONFIG.contact.email}</span>
                    </a>
                    <a
                      href={BUSINESS_CONFIG.contact.phoneHref}
                      className="flex items-center gap-2 text-slate-200 hover:text-[#8CD923]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#8CD923]" />
                      <span>{BUSINESS_CONFIG.contact.phoneDisplay}</span>
                    </a>
                  </div>
                  <a
                    href={getWhatsAppUrl('Hello Vijay Laxmi Deep Cleaning, I have a question regarding your website policies.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#268C08] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#155D08]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Column: Structured Legal Sections */}
            <div className="space-y-6 lg:col-span-8">
              {reviewNotice && (
                <div className="flex items-start gap-3 rounded-2xl border border-[#268C08]/30 bg-[#F0F9E7] p-5 text-xs leading-relaxed text-[#155D08] sm:text-sm">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#268C08]" />
                  <div>
                    <strong className="font-bold">Client Approval Notice: </strong>
                    {reviewNotice}
                  </div>
                </div>
              )}

              {sections.map((sec) => {
                const Icon = sec.icon || FileText;
                return (
                  <article
                    key={sec.id}
                    id={sec.id}
                    className="scroll-mt-28 rounded-3xl border border-[#E4E7EC] bg-white p-6 shadow-xs transition-colors hover:border-[#268C08]/35 sm:p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#061C35] text-[#8CD923]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="block text-[11px] font-bold tracking-wider text-[#268C08] uppercase">
                            Section {sec.number}
                          </span>
                          <h2 className="font-display text-lg font-bold text-[#061C35] sm:text-xl">
                            {sec.title}
                          </h2>
                        </div>
                      </div>

                      {sec.requiresApproval && (
                        <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800">
                          Business Terms · Client Review
                        </span>
                      )}
                    </div>

                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#667085] sm:text-base">
                      {sec.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>

                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="mt-4 space-y-2 rounded-2xl border border-[#E4E7EC] bg-[#F5F7FA] p-4 sm:p-5">
                        {sec.bullets.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs text-[#101828] sm:text-sm"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#268C08]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                );
              })}

              {/* Bottom Assistance Card */}
              <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#E4E7EC] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#061C35]">
                    Need Further Clarification?
                  </h3>
                  <p className="mt-1 text-sm text-[#667085]">
                    Our team is happy to explain our enquiry handling or service terms before you book.
                  </p>
                </div>
                <Link
                  to="/contact-us"
                  className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#061C35] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#073B70]"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
