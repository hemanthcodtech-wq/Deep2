import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Factory, HeartPulse, Home } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../data/categories';
import Reveal from '../animations/Reveal';
import TextReveal from '../animations/TextReveal';
import { useIsTouchDevice } from '../../utils/motionConfig';

const CATEGORY_ICONS = {
  Home,
  Building2,
  Factory,
  HeartPulse,
};

function BentoServiceCard({ cat, spanClass, delay }) {
  const Icon = CATEGORY_ICONS[cat.iconName] || Home;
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
    <Reveal delay={delay} className={spanClass}>
      <Link
        to={`/services/${cat.slug}`}
        data-cursor="Explore"
        onMouseMove={onMove}
        onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
        className="group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-[#E4E7EC] bg-[#061C35] text-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8CD923]/60 hover:shadow-[0_24px_55px_-18px_rgba(6,28,53,0.45)] sm:min-h-[380px]"
      >
        {/* Full-width Background Image */}
        <img
          src={cat.image}
          alt={cat.name}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061C35]/95 via-[#061C35]/40 via-[42%] to-transparent transition-opacity duration-300" />

        {/* Interactive Cursor Spotlight */}
        {!isTouch && (
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spot.active ? 1 : 0,
              background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(140, 217, 35, 0.16), transparent 65%)`,
            }}
            aria-hidden="true"
          />
        )}

        {/* Top Row: Number & Icon */}
        <div className="relative z-10 flex items-center justify-between p-6 sm:p-7">
          <span className="rounded-full border border-white/25 bg-[#061C35]/75 px-3 py-1 font-display text-xs font-bold tracking-wider text-[#8CD923] backdrop-blur-sm transition-colors group-hover:border-[#8CD923]/50 group-hover:bg-[#061C35]/90">
            {cat.number}
          </span>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#268C08] text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#8CD923] group-hover:text-[#061C35]">
            <Icon className="h-6 w-6" />
          </span>
        </div>

        {/* Bottom Content */}
        <div className="relative z-10 p-6 pt-0 sm:p-7 sm:pt-0">
          <h3 className="font-display text-card-heading font-bold text-white transition-colors group-hover:text-[#8CD923]">
            {cat.name}
          </h3>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-200">{cat.tagline}</p>
          <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#8CD923]">
            <span>Explore Service</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export default function ServicesBentoSection() {
  const desktopSpans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="container-prime">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              What We Do
            </span>
            <TextReveal
              as="h2"
              mode="words"
              text="Professional Cleaning for Every Space"
              className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]"
            />
          </div>
          <Reveal delay={0.1} className="max-w-md">
            <p className="text-sm leading-relaxed text-[#667085] sm:text-base">
              Discover comprehensive deep cleaning solutions designed around the unique
              requirements of your property, workplace or facility.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {SERVICE_CATEGORIES.map((cat, idx) => (
            <BentoServiceCard
              key={cat.id}
              cat={cat}
              spanClass={desktopSpans[idx] || 'lg:col-span-6'}
              delay={idx * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
