import { Layers, ClipboardCheck, Wrench, CalendarClock, Award, Users, Briefcase, Smile } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import AnimatedCounter from '../animations/AnimatedCounter';
import Reveal from '../animations/Reveal';

const PILLAR_ICONS = {
  sectors: Layers,
  process: ClipboardCheck,
  equipment: Wrench,
  scheduling: CalendarClock,
};

const CONFIRMED_STAT_ICONS = {
  projects: Briefcase,
  satisfaction: Smile,
  team: Users,
  experience: Award,
};

export default function TrustStatsSection() {
  const { isConfirmed, confirmedPillars, referencePlaceholders } = BUSINESS_CONFIG.stats;

  return (
    <section aria-label="Service highlights and statistics" className="relative z-20 pt-2 pb-10 lg:-mt-10 lg:pt-0 md:pb-16">
      <div className="container-prime">
        <Reveal y={20}>
          <div className="rounded-3xl border border-[#E4E7EC] bg-white p-4 shadow-[0_20px_50px_-15px_rgba(6,28,53,0.12)] sm:p-6 lg:p-8">
            {isConfirmed ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#E4E7EC]">
                {referencePlaceholders.map((stat, idx) => {
                  const Icon = CONFIRMED_STAT_ICONS[stat.id] || Award;
                  return (
                    <div
                      key={stat.id}
                      className={`flex flex-col items-center gap-1.5 p-3.5 text-center sm:items-start sm:p-5 sm:text-left ${
                        idx % 2 === 1 ? 'border-l border-[#E4E7EC] lg:border-l-0' : ''
                      } ${idx >= 2 ? 'border-t border-[#E4E7EC] lg:border-t-0' : ''}`}
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F9E7] text-[#268C08]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <AnimatedCounter
                        value={stat.value}
                        suffix={stat.suffix}
                        delay={idx * 0.1}
                        className="font-display text-2xl font-extrabold text-[#061C35] sm:text-3xl lg:text-4xl"
                      />
                      <span className="text-xs font-semibold text-[#667085] sm:text-sm">
                        {stat.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#E4E7EC]">
                {confirmedPillars.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[pillar.id] || Layers;
                  return (
                    <div
                      key={pillar.id}
                      className={`flex flex-col items-start gap-2 p-3 sm:p-5 ${
                        idx % 2 === 1 ? 'border-l border-[#E4E7EC] lg:border-l-0' : ''
                      } ${idx >= 2 ? 'border-t border-[#E4E7EC] lg:border-t-0' : ''}`}
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F9E7] text-[#268C08]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="font-display text-2xl font-extrabold text-[#061C35] sm:text-3xl">
                        {pillar.isNumericConfirmed ? (
                          <AnimatedCounter value={pillar.value} suffix={pillar.suffix} />
                        ) : (
                          <span>{pillar.valueText}</span>
                        )}
                      </div>
                      <div className="text-xs font-bold text-[#061C35] sm:text-sm">
                        {pillar.label}
                      </div>
                      <p className="text-[11px] leading-snug text-[#667085] sm:text-xs">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
