import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items = [], onDark = false }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
      <Link
        to="/"
        className={`inline-flex items-center gap-1 transition-colors ${
          onDark ? 'text-slate-300 hover:text-[#8CD923]' : 'text-[#667085] hover:text-[#268C08]'
        }`}
      >
        <Home className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>

      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.path || item.name} className="inline-flex items-center gap-1.5">
            <ChevronRight
              className={`h-3.5 w-3.5 ${onDark ? 'text-slate-500' : 'text-slate-400'}`}
            />
            {isLast || !item.path ? (
              <span
                aria-current="page"
                className={`font-medium ${onDark ? 'text-[#8CD923]' : 'text-[#061C35]'}`}
              >
                {item.name}
              </span>
            ) : (
              <Link
                to={item.path}
                className={`transition-colors ${
                  onDark ? 'text-slate-300 hover:text-[#8CD923]' : 'text-[#667085] hover:text-[#268C08]'
                }`}
              >
                {item.name}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
