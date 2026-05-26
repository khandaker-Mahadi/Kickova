import type { Team } from './team';

export interface BracketNode {
  matchId: string;
  round: 'round_32' | 'round_16' | 'quarter' | 'semi' | 'final';
  roundName: string;
  position: number;
  homeTeam?: Team;
  awayTeam?: Team;
  homeScore?: number | null;
  awayScore?: number | null;
  winner?: Team;
  nextMatchId?: string;
  status: 'scheduled' | 'live' | 'finished';
  date?: string;
  venue?: string;
  children?: [BracketNode, BracketNode];
}

export interface BracketRound {
  name: string;
  key: string;
  matches: BracketNode[];
}
