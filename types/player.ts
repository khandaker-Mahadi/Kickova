export type PositionCode = 'GK' | 'DF' | 'MF' | 'FW'

export interface Player {
  id: string;
  name: string;
  position: PositionCode;
  number: number;
  age: number;
  club: string;
  nationality: string;
  teamId: string;
  imageUrl: string;
  goals: number;
  appearances: number;
  assists: number;
  role?: 'starter' | 'substitute';
  height?: number;
  weight?: number;
  preferredFoot?: 'left' | 'right' | 'both';
}

export interface Squad {
  teamId: string;
  players: Player[];
}
