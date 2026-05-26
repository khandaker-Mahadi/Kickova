export interface Team {
  id: string;
  name: string;
  shortName: string;
  countryCode: string;
  flagUrl: string;
  logoUrl: string;
  fifaRanking: number;
  group: string;
  coach: string;
  keyPlayerId: string;
  colors: { primary: string; secondary: string };
}
