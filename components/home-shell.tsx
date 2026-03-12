'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { HeroGameCard } from '@/components/hero-game-card';
import { ScoreBugCard } from '@/components/score-bug-card';
import { SportFilterBar } from '@/components/sport-filter-bar';
import type { NormalizedGame, SportKey } from '@/lib/types';

type FilterValue = 'all' | SportKey;

type Props = {
  games: NormalizedGame[];
};

function pickHero(games: NormalizedGame[]): NormalizedGame | null {
  const live = games.filter((game) => game.isLive).sort((a, b) => b.attentionScore - a.attentionScore);
  if (live.length) return live[0];

  const upcoming = games.filter((game) => game.isUpcoming).sort((a, b) => b.attentionScore - a.attentionScore);
  return upcoming[0] ?? null;
}

function sectionTitle(title: string, subtitle: string) {
  return (
    <header className="mb-3 md:mb-4">
      <h2 className="font-display text-xl font-bold uppercase tracking-[0.08em] text-white md:text-2xl">{title}</h2>
      <p className="text-sm text-slate-400">{subtitle}</p>
    </header>
  );
}

export function HomeShell({ games }: Props) {
  const [filter, setFilter] = useState<FilterValue>('all');

  const filtered = useMemo(() => {
    const data = filter === 'all' ? games : games.filter((game) => game.sport === filter);
    return [...data].sort((a, b) => b.attentionScore - a.attentionScore);
  }, [filter, games]);

  const heroGame = useMemo(() => pickHero(filtered), [filtered]);

  const alsoGoodGames = useMemo(() => {
    if (!heroGame) return filtered.slice(0, 8);
    return filtered.filter((game) => game.id !== heroGame.id).slice(0, 8);
  }, [filtered, heroGame]);

  const startingSoon = useMemo(() => {
    const twoHours = Date.now() + 2 * 60 * 60 * 1000;

    return filtered
      .filter((game) => game.isUpcoming)
      .filter((game) => {
        const start = new Date(game.startTime).getTime();
        return start <= twoHours;
      })
      .slice(0, 8);
  }, [filtered]);

  return (
    <main className="relative z-10 pb-12">
      <div className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-x-0 top-0 h-[460px] bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.26),rgba(11,11,15,0.5)_45%,transparent_70%)] blur-2xl" />
          <div className="absolute -left-24 top-14 h-64 w-64 rounded-full bg-[#3b82f6]/24 blur-3xl" />
          <div className="absolute -right-20 top-20 h-72 w-72 rounded-full bg-[#00ff9c]/20 blur-3xl" />
        </div>

        <nav className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0b0f]/72 backdrop-blur-xl">
          <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-3 md:px-6">
            <div>
              <p className="font-display text-lg font-bold uppercase tracking-[0.18em] text-white">GameFlow</p>
              <p className="text-[11px] uppercase tracking-[0.15em] text-slate-400">What game should I watch right now?</p>
            </div>
            <div className="ml-auto w-[68%] md:w-auto">
              <SportFilterBar active={filter} onChange={setFilter} />
            </div>
          </div>
        </nav>

        <section className="mx-auto w-full max-w-7xl px-4 pt-7 md:px-6 md:pt-10">
          {sectionTitle('Best Game Right Now', 'The highest-ranked game by GameFlow attention score.')}
          {heroGame ? (
            <AnimatePresence mode="wait">
              <HeroGameCard key={heroGame.id} game={heroGame} />
            </AnimatePresence>
          ) : (
            <div className="glass-panel rounded-[20px] p-6 text-slate-300">No active games found from ESPN feeds right now.</div>
          )}
        </section>
      </div>

      <section className="mx-auto mt-10 w-full max-w-7xl px-4 md:px-6">
        {sectionTitle('Also Good Right Now', 'High-attention games ranked in real time.')}
        <div className="hide-scrollbar flex snap-x gap-4 overflow-x-auto pb-2">
          {alsoGoodGames.map((game, index) => (
            <div key={game.id} className="snap-start">
              <ScoreBugCard game={game} index={index} />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-10 w-full max-w-7xl px-4 md:px-6">
        {sectionTitle('Starting Soon', 'Pregame windows starting inside the next 2 hours.')}
        <div className="hide-scrollbar flex snap-x gap-4 overflow-x-auto pb-2">
          {startingSoon.map((game, index) => (
            <div key={game.id} className="snap-start">
              <ScoreBugCard game={game} index={index} />
            </div>
          ))}
          {!startingSoon.length ? (
            <div className="glass-panel w-full rounded-[18px] p-5 text-sm text-slate-300">No games starting in the next two hours.</div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
