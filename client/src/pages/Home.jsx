import SeoHead from '../components/common/SeoHead';
import PageTransition from '../components/animations/PageTransition';
import HeroSection from '../components/home/HeroSection';
import TrustStatsSection from '../components/home/TrustStatsSection';
import ServicesBentoSection from '../components/home/ServicesBentoSection';
import AboutSplitSection from '../components/home/AboutSplitSection';
import WhyChooseSection from '../components/home/WhyChooseSection';
import StandardsShowcaseSection from '../components/home/StandardsShowcaseSection';
import BeforeAfterComparison from '../components/common/BeforeAfterComparison';
import AnimatedTimeline from '../components/animations/AnimatedTimeline';
import IndustriesGridSection from '../components/home/IndustriesGridSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import FaqSection from '../components/home/FaqSection';
import LatestBlogsSection from '../components/home/LatestBlogsSection';
import FinalCtaBanner from '../components/home/FinalCtaBanner';
import TextReveal from '../components/animations/TextReveal';
import Reveal from '../components/animations/Reveal';
import { buildLocalBusinessSchema } from '../utils/seo';

export default function Home() {
  return (
    <PageTransition>
      <SeoHead
        title="Professional Deep Cleaning Services"
        description="Expert deep cleaning solutions for homes, offices, hospitals, industries and commercial spaces by Vijay Laxmi Deep Cleaning. Cleaner Spaces. Healthier Living."
        schemas={[buildLocalBusinessSchema()]}
      />

      {/* Section 01: Cinematic Hero */}
      <HeroSection />

      {/* Section 02: Trust and Statistics */}
      <TrustStatsSection />

      {/* Section 03: Our Cleaning Services */}
      <ServicesBentoSection />

      {/* Section 04: About Vijay Laxmi Deep Cleaning */}
      <AboutSplitSection />

      {/* Section 05: Why Choose Vijay Laxmi Deep Cleaning? */}
      <WhyChooseSection />

      {/* Horizontal Equipment & Standards Showcase */}
      <StandardsShowcaseSection />

      {/* Section 06: Interactive Before and After */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-prime">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              The Difference
            </span>
            <TextReveal
              as="h2"
              mode="words"
              text="See the Vijay Laxmi Difference"
              className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]"
            />
            <Reveal delay={0.1}>
              <p className="mt-3 text-sm leading-relaxed text-[#667085] sm:text-base">
                Drag the comparison slider or use your keyboard arrows to inspect how targeted deep
                cleaning restores upholstery, kitchens, bathrooms, floors, and offices.
              </p>
            </Reveal>
          </div>

          <div className="mt-10">
            <BeforeAfterComparison />
          </div>
        </div>
      </section>

      {/* Section 07: Our Work Process */}
      <section className="border-t border-[#E4E7EC] bg-white py-16 sm:py-24">
        <div className="container-prime">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              Our Work Process
            </span>
            <TextReveal
              as="h2"
              mode="words"
              text="A Simple Process. Exceptional Attention to Detail."
              className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]"
            />
          </div>

          <div className="mt-12 sm:mt-14">
            <AnimatedTimeline />
          </div>
        </div>
      </section>

      {/* Section 08: Industries We Serve */}
      <IndustriesGridSection />

      {/* Section 09: Customer Testimonials */}
      <TestimonialsSection />

      {/* Section 10: Frequently Asked Questions */}
      <FaqSection />

      {/* Section 11: Latest Blog Articles */}
      <LatestBlogsSection />

      {/* Section 12: Final CTA Banner */}
      <FinalCtaBanner />
    </PageTransition>
  );
}
