import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Wrench,
} from 'lucide-react';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/animations/PageTransition';
import Reveal from '../components/animations/Reveal';
import TextReveal from '../components/animations/TextReveal';
import ImageReveal from '../components/animations/ImageReveal';
import AnimatedTimeline from '../components/animations/AnimatedTimeline';
import { StaggerContainer, StaggerItem } from '../components/animations/StaggerContainer';
import { buildBreadcrumbSchema } from '../utils/seo';

const CORE_VALUES = [
  { icon: Award, title: 'Professionalism', desc: 'Uniformed teams, punctual scheduling, and respectful conduct at every site.' },
  { icon: ShieldCheck, title: 'Integrity', desc: 'Transparent scopes, clear exclusions, and honest communication before every booking.' },
  { icon: Sparkles, title: 'Quality', desc: 'Systematic room-by-room detailing rather than surface-level rush jobs.' },
  { icon: CheckCircle2, title: 'Reliability', desc: 'Structured checklists and supervisor checks so nothing important is overlooked.' },
  { icon: HeartHandshake, title: 'Customer Satisfaction', desc: 'Joint walkthroughs on completion to verify the space meets your expectations.' },
  { icon: Wrench, title: 'Responsible Cleaning Practices', desc: 'Surface-safe methods and segregated microfiber tools tailored to each material.' },
];

const EQUIPMENT_LIST = [
  {
    title: 'Commercial HEPA Vacuums',
    detail: 'High-filtration dry and wet extraction units for upholstery, mattresses, corners, and window channels.',
  },
  {
    title: 'Single-Disc & Walk-Behind Scrubbers',
    detail: 'Mechanised floor scrubbers matched to vitrified tile, stone lobbies, and industrial epoxy flooring.',
  },
  {
    title: 'Portable Steam Detailers',
    detail: 'Targeted high-temperature steam for kitchen grout lines, bathroom fittings, and grease loosening.',
  },
  {
    title: 'Color-Coded Microfiber Systems',
    detail: 'Dedicated cloths and flat mops separating washrooms, kitchens, glass, and clinical waiting zones.',
  },
];

export default function About() {
  return (
    <PageTransition>
      <SeoHead
        title="About Us"
        description="Learn about Vijay Laxmi Deep Cleaning — a professional deep cleaning partner for homes, businesses, industries, and healthcare facilities."
        image="/images/about-team.jpg"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about-us' },
          ]),
        ]}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#061C35] pt-28 pb-16 text-white lg:pt-40 lg:pb-24">
        <img
          src="/images/service-commercial.jpg"
          alt="Modern clean corporate architecture"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061C35] via-[#061C35]/80 to-[#061C35]/45" />

        <div className="container-prime relative z-10">
          <Breadcrumbs items={[{ name: 'About Us' }]} onDark />
          <div className="mt-6 max-w-3xl">
            <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#8CD923] uppercase">
              Who We Are
            </span>
            <h1 className="mt-2 font-display text-page-heading font-extrabold text-white">
              <TextReveal
                as="span"
                mode="words"
                immediate
                text="About Vijay Laxmi Deep Cleaning"
                highlightWords={['Deep', 'Cleaning']}
              />
            </h1>
            <p className="mt-4 text-body-fluid text-slate-200">
              A professional deep cleaning partner for homes, businesses and critical facilities.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-prime grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ImageReveal
              src="/images/about-team.jpg"
              alt="Vijay Laxmi Deep Cleaning trained cleaning team"
              className="aspect-[4/3] rounded-3xl shadow-lg"
              variant="curtain"
            />
          </div>

          <div className="lg:col-span-6">
            <span className="text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              Our Story
            </span>
            <h2 className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]">
              Built Around Care, Discipline & Clean Design
            </h2>
            <Reveal className="mt-5 space-y-4 text-body-fluid text-[#667085]">
              <p>
                Vijay Laxmi Deep Cleaning was founded with a simple vision — to make spaces cleaner,
                healthier and more comfortable for everyone.
              </p>
              <p>
                Our approach combines professional cleaning practices, appropriate equipment and
                systematic work procedures to meet the cleaning requirements of different spaces.
              </p>
            </Reveal>

            {/* Mission & Vision Cards */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E4E7EC] bg-[#F5F7FA] p-5">
                <div className="flex items-center gap-2 text-[#268C08]">
                  <Target className="h-5 w-5" />
                  <h3 className="font-display text-base font-bold text-[#061C35]">Our Mission</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                  To deliver reliable, safe and professional deep cleaning services that help create
                  cleaner, healthier and more productive environments.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E4E7EC] bg-[#F0F9E7]/70 p-5">
                <div className="flex items-center gap-2 text-[#268C08]">
                  <Eye className="h-5 w-5" />
                  <h3 className="font-display text-base font-bold text-[#061C35]">Our Vision</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                  To become a trusted name in professional cleaning services through quality,
                  consistency, innovation and customer satisfaction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#F5F7FA] py-16 sm:py-24">
        <div className="container-prime">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              Our Principles
            </span>
            <h2 className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]">
              Our Core Values
            </h2>
          </div>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map(({ icon: Icon, title, desc }) => (
              <StaggerItem key={title}>
                <div className="h-full rounded-2xl border border-[#E4E7EC] bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-[#268C08]/40">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F9E7] text-[#268C08]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#061C35]">{title}</h3>
                  <p className="mt-1.5 text-sm text-[#667085]">{desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Our Team */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-prime grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              <Users className="h-4 w-4" />
              <span>Our Team</span>
            </div>
            <h2 className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]">
              Trained Specialists Led by Site Supervisors
            </h2>
            <p className="mt-4 text-body-fluid text-[#667085]">
              Every Vijay Laxmi Deep Cleaning crew is deployed with clear role assignments—combining
              dusting, kitchen and bath detailing, upholstery care, and mechanised floor scrubbing
              under supervisor oversight.
            </p>
            <p className="mt-3 text-sm text-[#667085]">
              Teams arrive in clean company uniforms equipped with appropriate safety gear and
              zone-separated tools tailored to residential, commercial, industrial, or healthcare
              sites.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#E4E7EC] shadow-md">
              <img
                src="/images/hero-specialist.jpg"
                alt="Vijay Laxmi Deep Cleaning uniformed field specialist"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Work Process */}
      <section className="border-t border-[#E4E7EC] bg-[#F5F7FA] py-16 sm:py-24">
        <div className="container-prime">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              Methodology
            </span>
            <h2 className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]">
              Our 4-Step Work Process
            </h2>
          </div>
          <div className="mt-12">
            <AnimatedTimeline />
          </div>
        </div>
      </section>

      {/* Equipment & Approach */}
      <section className="bg-[#061C35] py-16 text-white sm:py-24">
        <div className="container-prime grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ImageReveal
              src="/images/about-equipment.jpg"
              alt="Commercial HEPA vacuum, steam detailer, and microfiber tools"
              className="aspect-[4/3] rounded-3xl border border-white/15"
              variant="horizontal"
            />
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-bold tracking-[0.16em] text-[#8CD923] uppercase">
              Equipment & Approach
            </span>
            <h2 className="mt-2 font-display text-section-heading font-extrabold text-white">
              Right Tools for Every Surface
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              We match equipment and cleaning agents to the surface being treated—avoiding harsh
              abrasives on stone, wood, chrome, or upholstery.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {EQUIPMENT_LIST.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <h3 className="font-display text-base font-bold text-[#8CD923]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white py-16 text-center sm:py-20">
        <div className="container-prime max-w-2xl">
          <h2 className="font-display text-section-heading font-extrabold text-[#061C35]">
            Cleaner Spaces. <span className="text-[#268C08]">Healthier Living.</span>
          </h2>
          <p className="mt-3 text-body-fluid text-[#667085]">
            Ready to schedule a residential, commercial, industrial, or healthcare deep clean?
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <Link
              to="/contact-us"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#268C08] px-7 py-3 text-sm font-semibold text-white hover:bg-[#155D08]"
            >
              <span>Connect With Our Team</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
