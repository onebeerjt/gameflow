import type { NormalizedGame, SportKey, WatchDestination } from '@/lib/types';

const LEAGUE_WATCH_URLS: Record<SportKey, string> = {
  nba: 'https://www.nba.com/watch',
  nfl: 'https://www.nfl.com/watch/',
  mlb: 'https://www.mlb.com/live-stream-games',
  nhl: 'https://www.nhl.com/info/where-to-watch',
  soccer: 'https://www.mlssoccer.com/season-pass/'
};

function query(game: Pick<NormalizedGame, 'homeTeam' | 'awayTeam'>): string {
  return encodeURIComponent(`${game.awayTeam.name} vs ${game.homeTeam.name}`);
}

export function resolveWatchDestination(game: Omit<NormalizedGame, 'watch'>): WatchDestination {
  const lowerBroadcast = game.broadcast?.toLowerCase() ?? '';
  const q = query(game);

  if (lowerBroadcast.includes('espn') || lowerBroadcast.includes('abc')) {
    return {
      label: 'Watch on ESPN',
      provider: 'ESPN',
      url: `https://www.espn.com/search/_/q/${q}`
    };
  }

  if (lowerBroadcast.includes('apple')) {
    return {
      label: 'Watch on Apple TV',
      provider: 'Apple TV',
      url: `https://tv.apple.com/search?term=${q}`
    };
  }

  if (lowerBroadcast.includes('tnt') || lowerBroadcast.includes('fox') || lowerBroadcast.includes('cbs') || lowerBroadcast.includes('nbc')) {
    return {
      label: 'Open in YouTube TV',
      provider: 'YouTube TV',
      url: `https://tv.youtube.com/search/${q}`
    };
  }

  if (game.sport === 'soccer') {
    return {
      label: 'Watch on Fubo',
      provider: 'Fubo',
      url: `https://www.fubo.tv/search?q=${q}`
    };
  }

  return {
    label: 'Official Watch Options',
    provider: 'League Pass',
    url: LEAGUE_WATCH_URLS[game.sport]
  };
}
