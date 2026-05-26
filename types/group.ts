export interface Standing {
  teamId: string;
  teamName: string;
  shortName: string;
  flagUrl: string;
  logoUrl: string;
  group: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  qualified: boolean;
}

export interface GroupStandings {
  group: string;
  standings: Standing[];
}
