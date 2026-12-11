import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Wrench, ShieldCheck, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import TextReveal from '../animations/TextReveal';
import { useIsTouchDevice, usePrefersReducedMotion } from '../../utils/motionConfig';

gsap.registerPlugin(ScrollTrigger);

const STANDARDS_CARDS = [
  {
    code: '01',
    icon: Wrench,
    tag: 'Equipment Standard',
    title: 'HEPA Commercial Extraction',
    detail: 'Multi-stage dry and wet HEPA suction designed to capture fine trapped dust across upholstery, window channels, and carpets.',
    image: '/images/about-equipment.jpg',
  },
  {
    code: '02',
    icon: Sparkles,
    tag: 'Steam & Descaling',
    title: 'Targeted Grease & Scale Care',
    detail: 'High-temperature steam loosening and surface-safe descalers for kitchen hoods, grout lines, and chrome bath fittings.',
    image: '/images/ba/kitchen-after.jpg',
  },
  {
    code: '03',
    icon: Layers,
    tag: 'Zone Hygiene',
    title: 'Color-Coded Microfiber System',
    detail: 'Dedicated cloths and mops strictly separated across washrooms, kitchens, living spaces, and clinical lobbies.',
    image: '/images/services/hlt-hospital.jpg',
  },
  {
    code: '04',
    icon: ShieldCheck,
    tag: 'Surface Protection',
    title: 'Material-Specific Solutions',
    detail: 'Neutral-pH and non-abrasive pads tailored to natural marble, granite, engineered wood, stainless steel, and glass.',
    image: '/images/services/res-villa.jpg',
  },
  {
    code: '05',
    icon: CheckCircle2,
    tag: 'Quality Sign-Off',
    title: 'Supervisor Walkthrough',
    detail: 'Every residential, commercial, industrial, and healthcare job concludes with a structured checklist review.',
    image: '/images/about-team.jpg',
  },
];

export default function StandardsShowcaseSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const isTouch = useIsTouchDevice();
  const reduced = usePrefersReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (reduced || isTouch || !sectionRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackRef.current,
        { x: 24 },
        {
          x: -110,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced, isTouch]);

  const scrollByCard = (dir) => {
    const nextIdx = Math.max(0, Math.min(STANDARDS_CARDS.length - 1, activeSlide + dir));
    setActiveSlide(nextIdx);

    if (scrollContainerRef.current) {
      const cardWidth = 340;
      scrollContainerRef.current.scrollBy({
        left: dir * cardWidth,
        behavior: reduced ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Equipment and cleaning standards showcase"
      className="overflow-hidden border-y border-[#E4E7EC] bg-white py-14 sm:py-20"
    >
      <div className="container-prime">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-[0.16em] text-[#268C08] uppercase">
              Tools & Discipline
            </span>
            <TextReveal
              as="h2"
              mode="words"
              text="Engineered for Safe, Consistent Results"
              className="mt-2 font-display text-section-heading font-extrabold text-[#061C35]"
            />
          </div>

          {/* Keyboard-Accessible Navigation Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll standards showcase left"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] text-[#061C35] transition-colors hover:border-[#268C08] hover:bg-[#F0F9E7]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll standards showcase right"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4E7EC] bg-[#F5F7FA] text-[#061C35] transition-colors hover:border-[#268C08] hover:bg-[#F0F9E7]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Track (scroll-synced on desktop, horizontally swipeable everywhere) */}
      <div
        ref={scrollContainerRef}
        className="no-scrollbar mt-10 overflow-x-auto px-4 sm:px-8 lg:overflow-hidden"
      >
        <div
          ref={trackRef}
          className="mx-auto flex w-max gap-5 will-change-transform lg:max-w-none lg:px-12"
        >
          {STANDARDS_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.code}
                className="group flex w-[290px] shrink-0 flex-col overflow-hidden rounded-3xl border border-[#E4E7EC] bg-[#F5F7FA] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#268C08]/50 hover:bg-white hover:shadow-xl sm:w-[340px]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#061C35]">
                  <img
                    src={card.image}
                    alt={card.title}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061C35]/25 via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#061C35]/85 px-3 py-1 text-[11px] font-bold text-[#8CD923] backdrop-blur-sm">
                    {card.code} · {card.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0F9E7] text-[#268C08] transition-colors group-hover:bg-[#268C08] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#061C35]">{card.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#667085]">{card.detail}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
