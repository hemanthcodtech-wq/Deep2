import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Reveal from '../animations/Reveal';
import TextReveal from '../animations/TextReveal';
import ImageReveal from '../animations/ImageReveal';

const ABOUT_POINTS = [
  'Customer-focused service',
  'Professional cleaning approach',
  'Attention to detail',
  'Customised cleaning solutions',
];

export default function AboutSplitSection() {
  return (
    <section className="bg-[#F5F7FA] py-16 sm:py-24">
      <div className="container-prime">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Side: Split Image Composition */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8">
                <ImageReveal
                  src="/images/about-team.jpg"
                  alt="Vijay Laxmi Deep Cleaning professional cleaning crew"
                  className="aspect-[4/4.6] rounded-3xl shadow-lg"
                  variant="curtain"
                />
              </div>
              <div className="col-span-4 flex flex-col justify-end gap-4 pt-12">
                <ImageReveal
                  src="/images/about-equipment.jpg"
                  alt="Modern HEPA vacuums, steam cleaner, and microfiber kits"
                  className="aspect-[3/4] rounded-2xl shadow-md"
                  variant="horizontal"
                  delay={0.15}
                />
              </div>
            </div>

            {/* Overlapping Brand Statement Card */}
            <Reveal
              delay={0.2}
              className="relative z-10 -mt-10 ml-4 max-w-xs rounded-2xl border border-[#E4E7EC] bg-white p-5 shadow-xl sm:ml-8"
            >
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#268C08] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#8CD923]" />
                <span>Our Vision</span>
              </div>
              <p className="mt-1.5 font-display text-base font-bold text-[#061C35]">
                Cleaner Spaces. Healthier Living.
              </p>
              <p className="mt-1 text-xs text-[#667085]">
                Systematic deep cleaning across residential, commercial, industrial & healthcare spaces.
              </p>
            </Reveal>
          </div>

          {/* Right Side: Editorial Story */}
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              About Our Company
            </span>

            <TextReveal
              as="h2"
              mode="lines"
              lines={['Cleaner Spaces.', 'Healthier Living.']}
              highlightWords={['Healthier']}
              highlightClassName="text-[#268C08]"
              className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]"
            />

            <Reveal delay={0.1} className="mt-5 space-y-4 text-body-fluid text-[#667085]">
              <p>
                Vijay Laxmi Deep Cleaning was founded with a simple vision — to make spaces cleaner,
                healthier and more comfortable for everyone.
              </p>
              <p>
                We combine professional cleaning practices, appropriate equipment and a systematic
                approach to deliver cleaning solutions across residential, commercial, industrial
                and healthcare environments.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ABOUT_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 rounded-xl border border-[#E4E7EC] bg-white px-4 py-3 text-sm font-semibold text-[#061C35]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#268C08]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.24} className="mt-8">
              <Link
                to="/about-us"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#061C35] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#073B70]"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
