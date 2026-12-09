import { ArrowUpRight } from 'lucide-react';
import type { IndustryItem } from '../types';

interface IndustrySwitcherTabsProps {
  industries: IndustryItem[];
  activeSlug?: string;
  onSelect: (industry: IndustryItem) => void;
}

export function IndustrySwitcherTabs({
  industries,
  activeSlug,
  onSelect,
}: IndustrySwitcherTabsProps) {
  return (
    <div
      role="navigation"
      aria-label="Chuyển đổi nhanh giữa các ngành nghề"
      className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
    >
      {industries.map((item, idx) => {
        const isActive = activeSlug === item.slug;
        const hasExternalDirect = Boolean(item.externalUrl && item.openExternalDirectly);
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item)}
            className={`group inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-medium border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
              isActive
                ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                : 'bg-white text-neutral-700 border-neutral-200 hover:bg-blue-700 hover:text-white hover:border-blue-700 hover:-translate-y-0.5'
            }`}
          >
            <span
              className={`font-mono text-xs tabular-nums transition-colors duration-150 ${
                isActive ? 'text-blue-100' : 'text-neutral-400 group-hover:text-blue-100'
              }`}
            >
              {String(idx + 1).padStart(2, '0')}
            </span>
            <span>{item.shortName}</span>
            {hasExternalDirect && (
              <ArrowUpRight className="w-3.5 h-3.5 opacity-75 group-hover:opacity-100" />
            )}
          </button>
        );
      })}
    </div>
  );
}
