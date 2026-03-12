import type { NormalizedGame } from '@/lib/types';

type Props = {
  game: NormalizedGame;
};

export function AttentionBadge({ game }: Props) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#f5c451]/40 bg-[#f5c451]/12 px-2.5 py-1 text-xs font-semibold text-[#f8d374] shadow-[0_0_24px_rgba(245,196,81,0.28)]">
      <span className="score-number text-sm leading-none">{game.attentionScore}</span>
      <span className="tracking-wide">ATTN</span>
    </div>
  );
}
