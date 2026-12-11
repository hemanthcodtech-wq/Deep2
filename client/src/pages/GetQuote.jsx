import Breadcrumbs from '../components/common/Breadcrumbs';
import QuoteWizard from '../components/forms/QuoteWizard';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/animations/PageTransition';
import TextReveal from '../components/animations/TextReveal';
import { ShieldCheck, Clock, ClipboardCheck } from 'lucide-react';
import { buildBreadcrumbSchema } from '../utils/seo';

export default function GetQuote() {
  return (
    <PageTransition>
      <SeoHead
        title="Request a Quote"
        description="Request a tailored deep cleaning quotation for your home, office, industrial plant, or healthcare facility."
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Get a Quote', path: '/get-a-quote' },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="bg-[#061C35] pt-28 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="container-prime">
          <Breadcrumbs items={[{ name: 'Request a Quote' }]} onDark />
          <div className="mt-6 max-w-3xl">
            <h1 className="font-display text-page-heading font-extrabold text-white">
              <TextReveal
                as="span"
                mode="words"
                immediate
                text="Request a Custom Quote"
                highlightWords={['Quote']}
              />
            </h1>
            <p className="mt-4 text-body-fluid text-slate-300">
              Tell us about your property size, category, and preferred schedule. We prepare clear,
              scope-specific quotations with zero hidden charges.
            </p>
          </div>
        </div>
      </section>

      {/* Multi-Step Form */}
      <section className="bg-[#F5F7FA] py-12 sm:py-20">
        <div className="container-prime max-w-4xl">
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: ClipboardCheck, label: 'Tailored Scope', sub: 'Matched to property type & size' },
              { icon: Clock, label: 'Flexible Slots', sub: 'Daytime, weekend & after-hours' },
              { icon: ShieldCheck, label: 'Transparent Estimate', sub: 'No surprises or hidden fees' },
            ].map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-[#E4E7EC] bg-white p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0F9E7] text-[#268C08]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-[#061C35]">{label}</div>
                  <div className="text-xs text-[#667085]">{sub}</div>
                </div>
              </div>
            ))}
          </div>

          <QuoteWizard />
        </div>
      </section>
    </PageTransition>
  );
}
