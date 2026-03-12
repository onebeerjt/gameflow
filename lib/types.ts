export type SportKey = 'nba' | 'nfl' | 'mlb' | 'nhl' | 'soccer';

export type GameStatus = 'live' | 'upcoming' | 'final' | 'halftime';

export type TeamInfo = {
  id: string;
  name: string;
  shortName: string;
  abbreviation: string;
  logo?: string;
  color?: string;
};

export type WatchDestination = {
  label: string;
  url: string;
  provider: 'ESPN' | 'YouTube TV' | 'Fubo' | 'Apple TV' | 'League Pass';
};

export type NormalizedGame = {
  id: string;
  sport: SportKey;
  league: string;
  title: string;
  status: GameStatus;
  startTime: string;
  homeTeam: TeamInfo;
  awayTeam: TeamInfo;
  homeScore: number;
  awayScore: number;
  clock?: string;
  period?: number;
  periodLabel?: string;
  broadcast?: string;
  watch: WatchDestination;
  attentionScore: number;
  attentionReasons: string[];
  isLive: boolean;
  isUpcoming: boolean;
  isFinal: boolean;
};
