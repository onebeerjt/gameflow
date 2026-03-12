'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import type { NormalizedGame } from '@/lib/types';
import { AttentionBadge } from '@/components/attention-badge';
import { CountdownTimer } from '@/components/countdown-timer';
import { LiveIndicator } from '@/components/live-indicator';
import { NetworkBadge } from '@/components/network-badge';

type Props = {
  game: NormalizedGame;
  index?: number;
};

function TeamRow({
  name,
  abbreviation,
  logo,
  score
}: {
  name: string;
  abbreviation: string;
  logo?: string;
  score: number;
}) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-3">
      <div className="flex min-w-0 items-center gap-2.5">
        {logo ? (
          <Image src={logo} alt={name} width={24} height={24} className="h-6 w-6 rounded-full bg-white/10 object-contain" />
        ) : (
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/12 text-[10px] font-bold">{abbreviation.slice(0, 2)}</div>
        )}
        <p className="truncate text-sm font-semibold uppercase tracking-wide text-slate-100">{abbreviation}</p>
      </div>
      <div className="score-number text-2xl font-bold leading-none text-white">{score}</div>
    </div>
  );
}

export function ScoreBugCard({ game, index = 0 }: Props) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className="glass-panel depth-card relative w-[310px] shrink-0 overflow-hidden rounded-[18px] p-4 md:w-[330px]"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.12] via-transparent to-black/25" />

      <div className="relative z-10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {game.isLive ? <LiveIndicator /> : game.isUpcoming ? <CountdownTimer startTime={game.startTime} compact /> : null}
          </div>
          <AttentionBadge game={game} />
        </div>

        <div className="space-y-2">
          <TeamRow
            name={game.awayTeam.name}
            abbreviation={game.awayTeam.abbreviation}
            logo={game.awayTeam.logo}
            score={game.awayScore}
          />
          <TeamRow
            name={game.homeTeam.name}
            abbreviation={game.homeTeam.abbreviation}
            logo={game.homeTeam.logo}
            score={game.homeScore}
          />
        </div>

        <div className="flex items-center justify-between gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span className="rounded-md border border-white/15 bg-white/5 px-2 py-1 font-semibold">
              {game.status === 'halftime' ? 'HALFTIME' : game.isFinal ? 'FINAL' : game.periodLabel ?? game.league}
            </span>
            {game.clock && game.isLive ? <span className="font-semibold text-slate-200">{game.clock}</span> : null}
          </div>
          <NetworkBadge network={game.broadcast} />
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <p className="line-clamp-1 text-xs text-slate-300">{game.attentionReasons.join(' • ')}</p>
          <a
            href={game.watch.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-[#00ff9c]/45 bg-[#00ff9c]/14 px-3 py-1.5 text-xs font-semibold text-[#8affcd] transition hover:bg-[#00ff9c]/20"
          >
            Watch
          </a>
        </div>
      </div>
    </motion.article>
  );
}
