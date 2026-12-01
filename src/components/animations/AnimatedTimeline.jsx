import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageSquareText, ClipboardCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { usePrefersReducedMotion } from '../../utils/motionConfig';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_STEPS = [
  {
    number: '01',
    title: 'Understand Your Needs',
    description: 'Discuss your property and cleaning requirements.',
    icon: MessageSquareText,
  },
  {
    number: '02',
    title: 'Plan and Prepare',
    description: 'Prepare a suitable cleaning plan, equipment and team.',
    icon: ClipboardCheck,
  },
  {
    number: '03',
    title: 'Deep Cleaning',
    description: 'Perform systematic area-wise cleaning according to the agreed scope.',
    icon: Sparkles,
  },
  {
    number: '04',
    title: 'Final Check and Feedback',
    description: 'Review the completed work and collect customer feedback.',
    icon: CheckCircle2,
  },
];

export default function AnimatedTimeline({ steps = DEFAULT_STEPS, variant = 'light' }) {
  const containerRef = useRef(null);
  const desktopLineRef = useRef(null);
  const mobileLineRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setActiveIndex(steps.length - 1);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const cards = el.querySelectorAll('.timeline-step-card');

      if (desktopLineRef.current) {
        gsap.fromTo(
          desktopLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 72%',
              end: 'bottom 58%',
              scrub: 0.6,
              onUpdate: (self) => {
                const idx = Math.min(
                  steps.length - 1,
                  Math.floor(self.progress * steps.length)
                );
                setActiveIndex(idx);
              },
            },
          }
        );
      }

      if (mobileLineRef.current) {
        gsap.fromTo(
          mobileLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 75%',
              end: 'bottom 55%',
              scrub: 0.5,
            },
          }
        );
      }

      gsap.fromTo(
        cards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [steps.length, reduced]);

  const isDark = variant === 'dark';

  return (
    <div ref={containerRef} className="relative">
      {/* Desktop horizontal connecting track */}
      <div
        className="pointer-events-none absolute top-9 left-[12.5%] right-[12.5%] hidden h-[2px] lg:block"
        aria-hidden="true"
      >
        <div className={`h-full w-full ${isDark ? 'bg-white/15' : 'bg-[#E4E7EC]'}`} />
        <div
          ref={desktopLineRef}
          style={{ transformOrigin: 'left center' }}
          className="absolute inset-0 bg-gradient-to-r from-[#268C08] via-[#8CD923] to-[#268C08]"
        />
      </div>

      {/* Mobile vertical connecting track */}
      <div
        className="pointer-events-none absolute top-6 bottom-6 left-7 w-[2px] lg:hidden"
        aria-hidden="true"
      >
        <div className={`h-full w-full ${isDark ? 'bg-white/15' : 'bg-[#E4E7EC]'}`} />
        <div
          ref={mobileLineRef}
          style={{ transformOrigin: 'top center' }}
          className="absolute inset-0 bg-gradient-to-b from-[#268C08] to-[#8CD923]"
        />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
        {steps.map((step, index) => {
          const Icon = step.icon || Sparkles;
          const isActive = index <= activeIndex;

          return (
            <div
              key={step.number || index}
              className={`timeline-step-card relative flex items-start gap-5 rounded-2xl p-2 pl-1 transition-all duration-300 lg:flex-col lg:items-center lg:p-4 lg:text-center ${
                isActive
                  ? isDark
                    ? 'lg:bg-white/[0.04]'
                    : 'lg:bg-[#F0F9E7]/45'
                  : ''
              }`}
            >
              <div
                className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 lg:h-[72px] lg:w-[72px] ${
                  isActive
                    ? 'border-[#268C08] bg-[#268C08] text-white shadow-lg shadow-[#268C08]/20'
                    : isDark
                    ? 'border-white/20 bg-[#073B70] text-white/80'
                    : 'border-[#E4E7EC] bg-white text-[#061C35]'
                }`}
              >
                <Icon className="h-6 w-6 lg:h-7 lg:w-7" strokeWidth={1.8} />
                <span
                  className={`absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                    isActive
                      ? 'bg-[#8CD923] text-[#061C35]'
                      : 'bg-[#061C35] text-white'
                  }`}
                >
                  {step.number || `0${index + 1}`}
                </span>
              </div>

              <div className="pt-1 lg:pt-2">
                <h3
                  className={`font-display text-lg font-bold md:text-xl ${
                    isDark ? 'text-white' : 'text-[#061C35]'
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed md:text-[15px] ${
                    isDark ? 'text-slate-300' : 'text-[#667085]'
                  }`}
                >
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
