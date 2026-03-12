import { scoreGame } from '@/lib/attention';
import type { GameStatus, NormalizedGame, SportKey, TeamInfo } from '@/lib/types';
import { resolveWatchDestination } from '@/lib/watch';

type EspnResponse = {
  events?: EspnEvent[];
};

type EspnEvent = {
  id: string;
  name: string;
  shortName?: string;
  date: string;
  competitions?: EspnCompetition[];
  status?: {
    type?: {
      state?: 'pre' | 'in' | 'post';
      description?: string;
      detail?: string;
      shortDetail?: string;
    };
  };
  season?: {
    type?: number;
  };
};

type EspnCompetition = {
  status?: {
    displayClock?: string;
    period?: number;
    type?: {
      detail?: string;
      shortDetail?: string;
      description?: string;
      state?: 'pre' | 'in' | 'post';
    };
  };
  competitors?: EspnCompetitor[];
  broadcasts?: { names?: string[] }[];
  notes?: { headline?: string }[];
};

type EspnCompetitor = {
  homeAway: 'home' | 'away';
  score?: string;
  team?: {
    id?: string;
    displayName?: string;
    shortDisplayName?: string;
    abbreviation?: string;
    logos?: { href?: string }[];
    color?: string;
  };
};

const SCOREBOARD_SOURCES: { sport: SportKey; league: string; path: string }[] = [
  { sport: 'nba', league: 'NBA', path: 'basketball/nba' },
  { sport: 'nfl', league: 'NFL', path: 'football/nfl' },
  { sport: 'mlb', league: 'MLB', path: 'baseball/mlb' },
  { sport: 'nhl', league: 'NHL', path: 'hockey/nhl' },
  { sport: 'soccer', league: 'Premier League', path: 'soccer/eng.1' },
  { sport: 'soccer', league: 'MLS', path: 'soccer/usa.1' }
];

function statusFromEvent(event: EspnEvent, competition?: EspnCompetition): GameStatus {
  const state = competition?.status?.type?.state ?? event.status?.type?.state;
  const short = (competition?.status?.type?.shortDetail ?? event.status?.type?.shortDetail ?? '').toLowerCase();

  if (state === 'in' && (short.includes('halftime') || short.includes('intermission') || short.includes('end of'))) {
    return 'halftime';
  }

  if (state === 'in') return 'live';
  if (state === 'post') return 'final';
  return 'upcoming';
}

function normalizeTeam(competitor: EspnCompetitor | undefined): TeamInfo {
  return {
    id: competitor?.team?.id ?? '',
    name: competitor?.team?.displayName ?? 'Unknown Team',
    shortName: competitor?.team?.shortDisplayName ?? competitor?.team?.displayName ?? 'Unknown',
    abbreviation: competitor?.team?.abbreviation ?? 'TBD',
    logo: competitor?.team?.logos?.[0]?.href,
    color: competitor?.team?.color ? `#${competitor.team.color}` : undefined
  };
}

function periodLabel(sport: SportKey, period?: number): string | undefined {
  if (!period) return undefined;

  if (sport === 'nba' || sport === 'nfl') return `Q${period}`;
  if (sport === 'nhl') return `P${period}`;
  if (sport === 'mlb') return `Inning ${period}`;
  if (sport === 'soccer') return `Min ${period}`;

  return undefined;
}

function normalizeEvent(source: { sport: SportKey; league: string }, event: EspnEvent): NormalizedGame | null {
  const competition = event.competitions?.[0];
  if (!competition) return null;

  const homeCompetitor = competition.competitors?.find((team) => team.homeAway === 'home');
  const awayCompetitor = competition.competitors?.find((team) => team.homeAway === 'away');
  if (!homeCompetitor || !awayCompetitor) return null;

  const status = statusFromEvent(event, competition);
  const isLive = status === 'live' || status === 'halftime';
  const isUpcoming = status === 'upcoming';
  const isFinal = status === 'final';

  const normalizedBase = {
    id: event.id,
    sport: source.sport,
    league: source.league,
    title: event.shortName ?? event.name,
    status,
    startTime: event.date,
    homeTeam: normalizeTeam(homeCompetitor),
    awayTeam: normalizeTeam(awayCompetitor),
    homeScore: Number(homeCompetitor.score ?? 0),
    awayScore: Number(awayCompetitor.score ?? 0),
    clock: competition.status?.displayClock,
    period: competition.status?.period,
    periodLabel: periodLabel(source.sport, competition.status?.period),
    broadcast: competition.broadcasts?.[0]?.names?.[0],
    isLive,
    isUpcoming,
    isFinal
  };

  const postseasonHint = competition.notes?.some((note) => note.headline?.toLowerCase().includes('playoff'));
  const adjustedTitle = postseasonHint ? `${normalizedBase.title} Playoff` : normalizedBase.title;

  const scored = scoreGame({ ...normalizedBase, title: adjustedTitle });

  return {
    ...normalizedBase,
    title: adjustedTitle,
    watch: resolveWatchDestination({ ...normalizedBase, attentionReasons: scored.reasons, attentionScore: scored.score }),
    attentionScore: scored.score,
    attentionReasons: scored.reasons
  };
}

async function fetchScoreboard(source: { sport: SportKey; league: string; path: string }): Promise<NormalizedGame[]> {
  const url = `https://site.api.espn.com/apis/site/v2/sports/${source.path}/scoreboard`;

  const response = await fetch(url, {
    next: { revalidate: 30 }
  });

  if (!response.ok) {
    return [];
  }

  const data = (await response.json()) as EspnResponse;
  const events = data.events ?? [];

  return events
    .map((event) => normalizeEvent(source, event))
    .filter((game): game is NormalizedGame => Boolean(game));
}

export async function fetchAllGames(): Promise<NormalizedGame[]> {
  const settled = await Promise.allSettled(SCOREBOARD_SOURCES.map(fetchScoreboard));

  return settled
    .flatMap((result) => (result.status === 'fulfilled' ? result.value : []))
    .sort((a, b) => b.attentionScore - a.attentionScore);
}
