import { isPrimetime } from '@/lib/date';
import type { NormalizedGame } from '@/lib/types';

const BIG_MARKETS = new Set([
  'Lakers',
  'Warriors',
  'Celtics',
  'Knicks',
  'Cowboys',
  'Giants',
  'Yankees',
  'Dodgers',
  'Cubs',
  'Rangers',
  'Bruins',
  'Maple Leafs'
]);

const RIVALRIES = new Set([
  'Lakers|Celtics',
  'Yankees|Red Sox',
  'Cubs|Cardinals',
  'Cowboys|Eagles',
  'Packers|Bears',
  'Rangers|Islanders',
  'Arsenal|Tottenham'
]);

function rivalryKey(a: string, b: string): string {
  return [a, b].sort().join('|');
}

function parseClockSeconds(clock?: string): number | null {
  if (!clock) return null;
  const clean = clock.replace("'", '').trim();

  if (/^\d+:\d+$/.test(clean)) {
    const [m, s] = clean.split(':').map(Number);
    return m * 60 + s;
  }

  if (/^\d+$/.test(clean)) {
    return Number(clean) * 60;
  }

  return null;
}

function getLateGameBonus(game: Omit<NormalizedGame, 'attentionScore' | 'attentionReasons' | 'watch'>): { score: number; reason?: string } {
  if (!game.isLive) return { score: 0 };

  const clockSeconds = parseClockSeconds(game.clock);

  if (game.sport === 'nba' && game.period && game.period >= 4) {
    if (clockSeconds !== null && clockSeconds <= 240) return { score: 22, reason: 'Crunch time' };
    return { score: 12, reason: 'Late fourth quarter' };
  }

  if (game.sport === 'nfl' && game.period && game.period >= 4) {
    if (clockSeconds !== null && clockSeconds <= 300) return { score: 22, reason: 'Final drive window' };
    return { score: 14, reason: 'Fourth quarter battle' };
  }

  if (game.sport === 'mlb' && game.period && game.period >= 7) {
    return { score: 12, reason: 'Late innings' };
  }

  if (game.sport === 'nhl' && game.period && game.period >= 3) {
    if (clockSeconds !== null && clockSeconds <= 300) return { score: 18, reason: 'Final minutes' };
    return { score: 10, reason: 'Third period intensity' };
  }

  if (game.sport === 'soccer' && clockSeconds !== null && clockSeconds >= 70 * 60) {
    return { score: 14, reason: 'Late match drama' };
  }

  return { score: 0 };
}

function getCloseGameBonus(game: Omit<NormalizedGame, 'attentionScore' | 'attentionReasons' | 'watch'>): { score: number; reason?: string } {
  if (!game.isLive) return { score: 0 };

  const diff = Math.abs(game.homeScore - game.awayScore);
  if (diff === 0) return { score: 22, reason: 'Tied game' };
  if (diff <= 3) return { score: 16, reason: 'Close game late' };
  if (diff <= 7) return { score: 8, reason: 'Within striking distance' };

  return { score: 0 };
}

function hasPostseasonSignal(game: Omit<NormalizedGame, 'attentionScore' | 'attentionReasons' | 'watch'>): boolean {
  const text = `${game.title} ${game.periodLabel ?? ''}`.toLowerCase();
  return text.includes('playoff') || text.includes('postseason') || text.includes('wild card') || text.includes('finals');
}

export function scoreGame(game: Omit<NormalizedGame, 'attentionScore' | 'attentionReasons' | 'watch'>): {
  score: number;
  reasons: string[];
} {
  let score = 0;
  const reasons: string[] = [];

  if (game.isLive) {
    score += 48;
    reasons.push('Live now');
  } else if (game.isUpcoming) {
    score += 20;
  }

  const close = getCloseGameBonus(game);
  score += close.score;
  if (close.reason) reasons.push(close.reason);

  const late = getLateGameBonus(game);
  score += late.score;
  if (late.reason) reasons.push(late.reason);

  if (isPrimetime(game.startTime)) {
    score += 8;
    reasons.push('Primetime matchup');
  }

  if (hasPostseasonSignal(game)) {
    score += 14;
    reasons.push('Postseason stakes');
  }

  const awayMarket = BIG_MARKETS.has(game.awayTeam.name);
  const homeMarket = BIG_MARKETS.has(game.homeTeam.name);
  if (awayMarket || homeMarket) {
    score += homeMarket && awayMarket ? 10 : 5;
    reasons.push('Big market teams');
  }

  const key = rivalryKey(game.awayTeam.name, game.homeTeam.name);
  if (RIVALRIES.has(key)) {
    score += 12;
    reasons.push('Historic rivalry');
  }

  return {
    score,
    reasons: reasons.slice(0, 3)
  };
}
