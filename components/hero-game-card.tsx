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
};

function TeamBlock({ team, score }: { team: NormalizedGame['homeTeam']; score: number }) {
  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-3 backdrop-blur-sm md:p-4">
      <div className="flex items-center gap-3">
        {team.logo ? (
          <Image src={team.logo} alt={team.name} width={42} height={42} className="h-10 w-10 rounded-full bg-white/10 object-contain md:h-11 md:w-11" />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/12 text-sm font-bold md:h-11 md:w-11">
            {team.abbreviation.slice(0, 2)}
          </div>
        )}

        <div className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-200">{team.abbreviation}</p>
          <p className="truncate text-sm text-slate-300 md:text-base">{team.name}</p>
        </div>

        <div className="ml-auto score-number text-5xl font-bold leading-none text-white md:text-6xl">{score}</div>
      </div>
    </div>
  );
}

export function HeroGameCard({ game }: Props) {
  const awayTint = game.awayTeam.color ?? '#3b82f6';
  const homeTint = game.homeTeam.color ?? '#00ff9c';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20, filter: 'blur(10px)', scale: 0.98 }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="glass-panel depth-card relative overflow-hidden rounded-[24px] p-5 md:p-7"
    >
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -left-16 top-10 h-56 w-56 rounded-full blur-3xl"
          style={{ backgroundColor: `${awayTint}4D` }}
        />
        <div
          className="absolute -right-10 bottom-5 h-60 w-60 rounded-full blur-3xl"
          style={{ backgroundColor: `${homeTint}59` }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.14),transparent_42%)]" />
      </div>

      <div className="relative z-10 space-y-4 md:space-y-6">
        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          {game.isLive ? <LiveIndicator /> : null}
          {game.isUpcoming ? <CountdownTimer startTime={game.startTime} /> : null}
          {game.status === 'halftime' ? (
            <span className="rounded-full border border-white/20 bg-white/12 px-3 py-1 text-xs font-semibold tracking-[0.12em] text-slate-200">
              INTERMISSION
            </span>
          ) : null}
          {game.isFinal ? (
            <span className="rounded-full border border-white/20 bg-white/12 px-3 py-1 text-xs font-semibold tracking-[0.12em] text-slate-200">FINAL</span>
          ) : null}
          <AttentionBadge game={game} />
          <NetworkBadge network={game.broadcast} />
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <TeamBlock team={game.awayTeam} score={game.awayScore} />
          <TeamBlock team={game.homeTeam} score={game.homeScore} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div>
            <p className="font-display text-lg font-bold uppercase tracking-[0.08em] text-white md:text-xl">{game.title}</p>
            <p className="text-sm text-slate-300">
              {game.periodLabel ?? game.league}
              {game.clock && game.isLive ? ` • ${game.clock}` : ''}
            </p>
            <p className="mt-1 text-xs text-slate-300">{game.attentionReasons.join(' • ')}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={game.watch.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-[#3b82f6]/45 bg-[#3b82f6]/18 px-4 py-2 text-sm font-semibold text-blue-100 transition hover:bg-[#3b82f6]/28"
            >
              {game.watch.label}
            </a>
            <a
              href={game.watch.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-[#00ff9c]/55 bg-[#00ff9c]/16 px-4 py-2 text-sm font-semibold text-[#8affcd] shadow-[0_0_40px_rgba(0,255,156,0.3)] transition hover:bg-[#00ff9c]/24"
            >
              Hop to Best Game
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
