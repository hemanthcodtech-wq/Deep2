import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';

export default function ServiceCard({ service }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#268C08]/50 hover:shadow-[0_20px_40px_-15px_rgba(6,28,53,0.14)]">
      {/* Subtle top hover accent line */}
      <div
        className="pointer-events-none absolute top-0 right-0 left-0 z-20 h-1 scale-x-0 bg-gradient-to-r from-[#268C08] via-[#8CD923] to-[#073B70] transition-transform duration-300 group-hover:scale-x-100"
        style={{ transformOrigin: 'left center' }}
        aria-hidden="true"
      />

      <Link
        to={`/services/${service.category}/${service.slug}`}
        data-cursor="View"
        className="relative block w-full shrink-0 aspect-[16/10] overflow-hidden bg-[#F5F7FA]"
      >
        <img
          src={service.image}
          alt={service.name}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061C35]/35 via-transparent to-transparent" />

        <span className="absolute top-3.5 left-3.5 rounded-full bg-[#061C35]/85 px-3 py-1 text-[11px] font-semibold text-[#8CD923] backdrop-blur-sm">
          {service.categoryName}
        </span>

        {service.areasCovered?.length > 0 && (
          <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#061C35] backdrop-blur-sm">
            <Layers className="h-3.5 w-3.5 text-[#268C08]" />
            <span>{service.areasCovered.length} Zones Covered</span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="font-display text-lg font-bold text-[#061C35] transition-colors group-hover:text-[#268C08] sm:text-xl">
            <Link to={`/services/${service.category}/${service.slug}`}>
              {service.shortName}
            </Link>
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#667085]">
            {service.shortDescription}
          </p>

          <ul className="mt-4 space-y-2 rounded-xl bg-[#F5F7FA] p-3.5">
            {service.highlights.slice(0, 3).map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-xs font-medium text-[#101828]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#268C08]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 pt-1">
          <Link
            to={`/services/${service.category}/${service.slug}`}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E4E7EC] bg-white px-3 py-2 text-xs font-semibold text-[#061C35] transition-colors hover:border-[#073B70]/40 hover:bg-[#F5F7FA] sm:text-sm"
          >
            View Details
          </Link>
          <Link
            to={`/get-a-quote?service=${service.slug}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#268C08] px-3 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#155D08] sm:text-sm"
          >
            <span>Enquire Now</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
