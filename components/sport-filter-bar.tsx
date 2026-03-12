'use client';

import type { SportKey } from '@/lib/types';

type FilterValue = 'all' | SportKey;

type Props = {
  active: FilterValue;
  onChange: (value: FilterValue) => void;
};

const FILTERS: { label: string; value: FilterValue }[] = [
  { label: 'All', value: 'all' },
  { label: 'NBA', value: 'nba' },
  { label: 'NFL', value: 'nfl' },
  { label: 'MLB', value: 'mlb' },
  { label: 'NHL', value: 'nhl' },
  { label: 'Soccer', value: 'soccer' }
];

export function SportFilterBar({ active, onChange }: Props) {
  return (
    <div className="hide-scrollbar flex gap-2 overflow-x-auto pb-1">
      {FILTERS.map((filter) => {
        const selected = active === filter.value;

        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => onChange(filter.value)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
              selected
                ? 'border-[#00ff9c]/65 bg-[#00ff9c]/16 text-[#9bffd5] shadow-[0_0_22px_rgba(0,255,156,0.3)]'
                : 'border-white/20 bg-white/[0.03] text-slate-300 hover:border-white/35'
            }`}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
