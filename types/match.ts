import type { Team } from './team';

export interface Player {
  id: string;
  name: string;
  position: 'GK' | 'DF' | 'MF' | 'FW';
  number: number;
  age: number;
  club: string;
  nationality: string;
  teamId: string;
  imageUrl: string;
  goals: number;
  appearances: number;
  assists: number;
}

export interface MatchEvent {
  id: string;
  type: 'goal' | 'yellow_card' | 'red_card' | 'substitution' | 'penalty' | 'own_goal';
  minute: number;
  playerId: string;
  playerName: string;
  teamId: string;
  additionalInfo?: string;
}

export interface MatchStats {
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  shotsOnTarget: { home: number; away: number };
  corners: { home: number; away: number };
  fouls: { home: number; away: number };
  yellowCards: { home: number; away: number };
  redCards: { home: number; away: number };
  offsides: { home: number; away: number };
}

export interface LineupPlayer {
  playerId: string;
  name: string;
  position: string;
  number: number;
  formationX: number;
  formationY: number;
}

export interface Match {
  id: string;
  round: 'group' | 'round_32' | 'round_16' | 'quarter' | 'semi' | 'final';
  group?: string;
  stage: string;
  date: string;
  venue: string;
  stadiumId: string;
  homeTeam?: Team;
  awayTeam?: Team;
  homeScore: number | null;
  awayScore: number | null;
  status: 'scheduled' | 'live' | 'finished' | 'postponed';
  events: MatchEvent[];
  stats?: MatchStats;
  homeLineup?: LineupPlayer[];
  awayLineup?: LineupPlayer[];
  homeFormation?: string;
  awayFormation?: string;
}
