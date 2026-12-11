import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Wrench } from 'lucide-react';
import { SERVICE_CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getServicesByCategory } from '../data/services';
import ServiceCard from '../components/services/ServiceCard';
import Breadcrumbs from '../components/common/Breadcrumbs';
import FaqAccordion from '../components/common/FaqAccordion';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/animations/PageTransition';
import Reveal from '../components/animations/Reveal';
import TextReveal from '../components/animations/TextReveal';
import FinalCtaBanner from '../components/home/FinalCtaBanner';
import NotFound from './NotFound';
import { buildBreadcrumbSchema } from '../utils/seo';

export default function ServiceCategory({ categorySlug: propCategory }) {
  const { category: paramCategory } = useParams();
  const slug = propCategory || paramCategory;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return <NotFound />;
  }

  const services = getServicesByCategory(category.slug);
  const relatedCategories = SERVICE_CATEGORIES.filter((c) => c.slug !== category.slug);

  return (
    <PageTransition>
      <SeoHead
        title={category.name}
        description={category.heroDescription}
        image={category.image}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: category.shortName, path: `/services/${category.slug}` },
          ]),
        ]}
      />

      {/* 1 & 2: Category Hero & Breadcrumb */}
      <section className="relative overflow-hidden bg-[#061C35] pt-28 pb-16 text-white lg:pt-40 lg:pb-24">
        <img
          src={category.image}
          alt={category.name}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061C35] via-[#061C35]/80 to-[#061C35]/40" />

        <div className="container-prime relative z-10">
          <Breadcrumbs
            items={[
              { name: 'Services', path: '/services' },
              { name: category.shortName },
            ]}
            onDark
          />

          <div className="mt-6 max-w-3xl">
            <span className="inline-block rounded-full bg-[#268C08]/25 px-3.5 py-1 text-xs font-bold tracking-wider text-[#8CD923] uppercase">
              Sector {category.number}
            </span>
            <h1 className="mt-3 font-display text-page-heading font-extrabold text-white">
              <TextReveal as="span" mode="words" immediate text={category.name} />
            </h1>
            <p className="mt-4 text-body-fluid text-slate-200">{category.heroDescription}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={`/get-a-quote?category=${category.slug}`}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#268C08] px-6 py-3 text-sm font-semibold text-white hover:bg-[#155D08]"
              >
                <span>Request {category.shortName} Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                <span>Talk to Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3: Category Overview */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-prime">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
                Sector Overview
              </span>
              <h2 className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]">
                Tailored Approach for {category.shortName}
              </h2>
              <p className="mt-4 text-body-fluid text-[#667085]">{category.overview}</p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#E4E7EC] shadow-md">
                <img
                  src={category.image}
                  alt={category.name}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4: Available Cleaning Services */}
      <section className="bg-[#F5F7FA] py-14 sm:py-20">
        <div className="container-prime">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              Available Services
            </span>
            <h2 className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]">
              {category.shortName} Solutions
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((srv) => (
              <ServiceCard key={srv.id} service={srv} />
            ))}
          </div>
        </div>
      </section>

      {/* 5 & 7: Benefits & Equipment */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-prime grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-[#E4E7EC] bg-[#F5F7FA] p-7 sm:p-9">
            <h2 className="font-display text-2xl font-bold text-[#061C35]">Key Benefits</h2>
            <ul className="mt-5 space-y-3.5">
              {category.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-[#101828] sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#268C08]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="rounded-3xl border border-[#E4E7EC] bg-[#061C35] p-7 text-white sm:p-9">
            <div className="flex items-center gap-2.5 text-[#8CD923]">
              <Wrench className="h-5 w-5" />
              <span className="text-xs font-bold tracking-wider uppercase">
                Equipment & Approach
              </span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              Tools & Surface-Safe Methods
            </h2>
            <ul className="mt-5 space-y-3.5">
              {category.equipment.map((eq) => (
                <li key={eq} className="flex items-start gap-3 text-sm text-slate-200 sm:text-base">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#8CD923]" />
                  <span>{eq}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 6: Cleaning Process */}
      <section className="bg-[#F5F7FA] py-14 sm:py-20">
        <div className="container-prime">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              Execution Workflow
            </span>
            <h2 className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]">
              Our {category.shortName} Process
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {category.process.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-[#E4E7EC] bg-white p-6 shadow-sm"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F9E7] font-display text-sm font-bold text-[#268C08]">
                  {step.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#061C35]">{step.title}</h3>
                <p className="mt-2 text-sm text-[#667085]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8: Category FAQs */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-prime max-w-4xl">
          <h2 className="font-display text-section-heading font-extrabold text-[#061C35]">
            {category.shortName} FAQs
          </h2>
          <div className="mt-8">
            <FaqAccordion items={category.faqs} />
          </div>
        </div>
      </section>

      {/* 9: Related Categories */}
      <section className="border-t border-[#E4E7EC] bg-[#F5F7FA] py-14 sm:py-16">
        <div className="container-prime">
          <h2 className="font-display text-2xl font-bold text-[#061C35]">
            Explore Other Cleaning Categories
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedCategories.map((rel) => (
              <Link
                key={rel.id}
                to={`/services/${rel.slug}`}
                className="group rounded-2xl border border-[#E4E7EC] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#268C08]/40 hover:shadow-md"
              >
                <span className="text-xs font-bold text-[#268C08]">{rel.number}</span>
                <h3 className="mt-1 font-display text-lg font-bold text-[#061C35] group-hover:text-[#268C08]">
                  {rel.name}
                </h3>
                <p className="mt-2 text-sm text-[#667085]">{rel.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10: Quotation CTA */}
      <FinalCtaBanner />
    </PageTransition>
  );
}
