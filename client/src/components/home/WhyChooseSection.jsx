import { useState } from 'react';
import {
  ClipboardCheck,
  HeartHandshake,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Wrench,
} from 'lucide-react';
import TextReveal from '../animations/TextReveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { useIsTouchDevice } from '../../utils/motionConfig';

const WHY_FEATURES = [
  {
    icon: Users,
    title: 'Professional Cleaning Team',
    description:
      'Trained cleaning specialists working under clear site supervision and uniform standards.',
  },
  {
    icon: Wrench,
    title: 'Advanced Cleaning Equipment',
    description:
      'Commercial HEPA vacuums, floor scrubbers, steam detailers, and color-coded microfiber kits.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe Cleaning Practices',
    description:
      'Surface-tested agents and careful handling tailored to stone, wood, glass, and upholstery.',
  },
  {
    icon: ClipboardCheck,
    title: 'Systematic Work Process',
    description:
      'Area-wise top-to-bottom execution following structured checklists from start to handover.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Customised Cleaning Solutions',
    description:
      'Scopes and schedules built around your apartment size, business hours, or site requirements.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Focused Service',
    description:
      'Clear communication, punctual arrivals, and a joint walkthrough before closing every job.',
  },
];

function SpotlightFeatureCard({ icon: Icon, title, description }) {
  const isTouch = useIsTouchDevice();
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const onMove = (e) => {
    if (isTouch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8CD923]/50 hover:bg-white/[0.07]"
    >
      {!isTouch && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(140, 217, 35, 0.14), transparent 65%)`,
          }}
          aria-hidden="true"
        />
      )}

      <div className="relative z-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#8CD923]/30 bg-[#268C08]/20 text-[#8CD923] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#268C08] group-hover:text-white">
          <Icon className="h-6 w-6" strokeWidth={1.8} />
        </div>
        <h3 className="mt-5 font-display text-lg font-bold text-white transition-colors group-hover:text-[#8CD923] sm:text-xl">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
      </div>
    </div>
  );
}

export default function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden bg-[#061C35] py-16 text-white sm:py-24">
      {/* Subtle decorative accents */}
      <div
        className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-[#268C08]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#073B70]/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-prime relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#8CD923] uppercase">
            Why Choose Vijay Laxmi Deep Cleaning?
          </span>
          <TextReveal
            as="h2"
            mode="words"
            text="A Higher Standard of Clean"
            className="mt-2 font-display text-section-heading font-extrabold text-white"
          />
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Every space has unique surfaces, footfall, and scheduling needs. Our approach focuses
            on reliable execution, suitable tools, and transparent care.
          </p>
        </div>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_FEATURES.map((feat) => (
            <StaggerItem key={feat.title}>
              <SpotlightFeatureCard {...feat} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
