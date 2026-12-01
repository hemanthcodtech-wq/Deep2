import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  Phone,
  Wrench,
} from 'lucide-react';
import { getRelatedServices, getServiceByParams } from '../data/services';
import Breadcrumbs from '../components/common/Breadcrumbs';
import FaqAccordion from '../components/common/FaqAccordion';
import BeforeAfterComparison from '../components/common/BeforeAfterComparison';
import ServiceCard from '../components/services/ServiceCard';
import ContactForm from '../components/forms/ContactForm';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/animations/PageTransition';
import TextReveal from '../components/animations/TextReveal';
import NotFound from './NotFound';
import { BUSINESS_CONFIG } from '../config/business';
import { buildBreadcrumbSchema, buildServiceSchema } from '../utils/seo';

export default function ServiceDetails() {
  const { category, slug } = useParams();
  const service = getServiceByParams(category, slug);

  if (!service) {
    return <NotFound />;
  }

  const relatedServices = getRelatedServices(service, 3);

  return (
    <PageTransition>
      <SeoHead
        title={service.name}
        description={service.shortDescription}
        image={service.image}
        schemas={[
          buildServiceSchema(service),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.categoryName, path: `/services/${service.category}` },
            { name: service.shortName, path: `/services/${service.category}/${service.slug}` },
          ]),
        ]}
      />

      {/* Service Hero */}
      <section className="relative overflow-hidden bg-[#061C35] pt-28 pb-16 text-white lg:pt-40 lg:pb-20">
        <img
          src={service.image}
          alt={service.name}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061C35] via-[#061C35]/80 to-[#061C35]/45" />

        <div className="container-prime relative z-10">
          <Breadcrumbs
            items={[
              { name: 'Services', path: '/services' },
              { name: service.categoryName, path: `/services/${service.category}` },
              { name: service.shortName },
            ]}
            onDark
          />

          <div className="mt-6 max-w-3xl">
            <span className="inline-block rounded-full bg-[#268C08]/25 px-3.5 py-1 text-xs font-bold tracking-wider text-[#8CD923] uppercase">
              {service.categoryName}
            </span>
            <h1 className="mt-3 font-display text-page-heading font-extrabold text-white">
              <TextReveal as="span" mode="words" immediate text={service.name} />
            </h1>
            <p className="mt-4 text-body-fluid text-slate-200">{service.shortDescription}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={`/get-a-quote?service=${service.slug}`}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#268C08] px-6 py-3 text-sm font-semibold text-white hover:bg-[#155D08]"
              >
                <span>Get a Quote for {service.shortName}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={BUSINESS_CONFIG.contact.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                <Phone className="h-4 w-4 text-[#8CD923]" />
                <span>Call {BUSINESS_CONFIG.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Desktop Quote Sidebar */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-prime">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Details Column */}
            <div className="space-y-12 lg:col-span-8">
              {/* Service Introduction */}
              <div>
                <div className="overflow-hidden rounded-3xl border border-[#E4E7EC]">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                <h2 className="mt-8 font-display text-2xl font-bold text-[#061C35] sm:text-3xl">
                  Service Overview
                </h2>
                <p className="mt-3 text-body-fluid text-[#667085]">{service.intro}</p>
              </div>

              {/* What is Included */}
              <div className="rounded-3xl border border-[#E4E7EC] bg-[#F5F7FA] p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-[#061C35] sm:text-2xl">
                  What Is Included
                </h2>
                <ul className="mt-5 space-y-3">
                  {service.whatIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#101828] sm:text-base">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#268C08]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Areas Covered & Cleaning Checklist */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-[#E4E7EC] bg-white p-6">
                  <div className="flex items-center gap-2 text-[#268C08]">
                    <MapPin className="h-5 w-5" />
                    <h3 className="font-display text-lg font-bold text-[#061C35]">Areas Covered</h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.areasCovered.map((area) => (
                      <span
                        key={area}
                        className="rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] px-3 py-1.5 text-xs font-semibold text-[#061C35]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E4E7EC] bg-white p-6">
                  <div className="flex items-center gap-2 text-[#268C08]">
                    <ClipboardCheck className="h-5 w-5" />
                    <h3 className="font-display text-lg font-bold text-[#061C35]">
                      Cleaning Checklist
                    </h3>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {service.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#667085] sm:text-sm">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#268C08]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Service Exclusions */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
                <div className="flex items-center gap-2 text-amber-800">
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <h3 className="font-display text-lg font-bold">
                    Scope Boundaries & Exclusions
                  </h3>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-amber-950/90">
                  {service.exclusions.map((ex) => (
                    <li key={ex} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cleaning Process */}
              <div>
                <h2 className="font-display text-2xl font-bold text-[#061C35]">
                  Cleaning Process
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {service.process.map((st) => (
                    <div
                      key={st.step}
                      className="rounded-2xl border border-[#E4E7EC] bg-white p-5"
                    >
                      <span className="font-display text-sm font-bold text-[#268C08]">
                        Step {st.step}
                      </span>
                      <h3 className="mt-1 font-display text-base font-bold text-[#061C35]">
                        {st.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#667085]">{st.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits & Equipment */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-[#E4E7EC] bg-[#F0F9E7]/60 p-6">
                  <h3 className="font-display text-lg font-bold text-[#061C35]">Key Benefits</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#101828]">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#268C08]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#E4E7EC] bg-[#061C35] p-6 text-white">
                  <div className="flex items-center gap-2 text-[#8CD923]">
                    <Wrench className="h-5 w-5" />
                    <h3 className="font-display text-lg font-bold text-white">
                      Equipment & Approach
                    </h3>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                    {service.equipment.map((eq) => (
                      <li key={eq} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8CD923]" />
                        <span>{eq}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Before & After Gallery */}
              <div>
                <h2 className="font-display text-2xl font-bold text-[#061C35]">
                  Cleaning Standard Comparison
                </h2>
                <p className="mt-1 mb-5 text-sm text-[#667085]">
                  Interactive illustrative comparison of typical deep cleaning outcomes.
                </p>
                <BeforeAfterComparison />
              </div>

              {/* FAQs */}
              {service.faqs?.length > 0 && (
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#061C35]">
                    Frequently Asked Questions
                  </h2>
                  <div className="mt-5">
                    <FaqAccordion items={service.faqs} />
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky Quotation Sidebar (Desktop) */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-3xl border border-[#E4E7EC] bg-[#F5F7FA] p-6 shadow-sm">
                <span className="text-xs font-bold tracking-wider text-[#268C08] uppercase">
                  Request a Quotation
                </span>
                <h2 className="mt-1 font-display text-xl font-bold text-[#061C35]">
                  Enquire About {service.shortName}
                </h2>
                <p className="mt-1.5 mb-5 text-xs text-[#667085]">
                  Share your property size and location for a tailored scope and quote.
                </p>
                <ContactForm
                  defaultCategory={service.category}
                  defaultService={service.slug}
                  compact
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="border-t border-[#E4E7EC] bg-[#F5F7FA] py-14 sm:py-16">
          <div className="container-prime">
            <h2 className="font-display text-2xl font-bold text-[#061C35]">
              Related {service.categoryName} Services
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((rel) => (
                <ServiceCard key={rel.id} service={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
