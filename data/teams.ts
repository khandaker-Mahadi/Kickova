import type { Team } from '@/types'

export const teams: Team[] = [
  // Group A
  { id: 'arg', name: 'Argentina', shortName: 'ARG', countryCode: 'AR', flagUrl: 'https://flagsapi.com/AR/flat/64.png', logoUrl: '', fifaRanking: 1, group: 'A', coach: 'Lionel Scaloni', keyPlayerId: 'messi', colors: { primary: '#75AADB', secondary: '#FFFFFF' } },
  { id: 'uru', name: 'Uruguay', shortName: 'URU', countryCode: 'UY', flagUrl: 'https://flagsapi.com/UY/flat/64.png', logoUrl: '', fifaRanking: 11, group: 'A', coach: 'Marcelo Bielsa', keyPlayerId: 'valverde', colors: { primary: '#0038A8', secondary: '#FFFFFF' } },
  { id: 'chi', name: 'Chile', shortName: 'CHI', countryCode: 'CL', flagUrl: 'https://flagsapi.com/CL/flat/64.png', logoUrl: '', fifaRanking: 22, group: 'A', coach: 'Ricardo Gareca', keyPlayerId: 'sanchez', colors: { primary: '#D52B1E', secondary: '#003DA5' } },
  { id: 'ven', name: 'Venezuela', shortName: 'VEN', countryCode: 'VE', flagUrl: 'https://flagsapi.com/VE/flat/64.png', logoUrl: '', fifaRanking: 33, group: 'A', coach: 'Fernando Batista', keyPlayerId: 'rondon', colors: { primary: '#FCD116', secondary: '#00247D' } },
  // Group B
  { id: 'bra', name: 'Brazil', shortName: 'BRA', countryCode: 'BR', flagUrl: 'https://flagsapi.com/BR/flat/64.png', logoUrl: '', fifaRanking: 5, group: 'B', coach: 'Dorival Jr', keyPlayerId: 'vinicius', colors: { primary: '#F7A800', secondary: '#009C3B' } },
  { id: 'esp', name: 'Spain', shortName: 'ESP', countryCode: 'ES', flagUrl: 'https://flagsapi.com/ES/flat/64.png', logoUrl: '', fifaRanking: 8, group: 'B', coach: 'Luis de la Fuente', keyPlayerId: 'yamal', colors: { primary: '#C60B1E', secondary: '#FFC400' } },
  { id: 'ned', name: 'Netherlands', shortName: 'NED', countryCode: 'NL', flagUrl: 'https://flagsapi.com/NL/flat/64.png', logoUrl: '', fifaRanking: 7, group: 'B', coach: 'Ronald Koeman', keyPlayerId: 'gakpo', colors: { primary: '#FF6600', secondary: '#FFFFFF' } },
  { id: 'jpn', name: 'Japan', shortName: 'JPN', countryCode: 'JP', flagUrl: 'https://flagsapi.com/JP/flat/64.png', logoUrl: '', fifaRanking: 18, group: 'B', coach: 'Hajime Moriyasu', keyPlayerId: 'mitoma', colors: { primary: '#BC002D', secondary: '#FFFFFF' } },
  // Group C
  { id: 'fra', name: 'France', shortName: 'FRA', countryCode: 'FR', flagUrl: 'https://flagsapi.com/FR/flat/64.png', logoUrl: '', fifaRanking: 2, group: 'C', coach: 'Didier Deschamps', keyPlayerId: 'mbappe', colors: { primary: '#002395', secondary: '#ED2939' } },
  { id: 'ger', name: 'Germany', shortName: 'GER', countryCode: 'DE', flagUrl: 'https://flagsapi.com/DE/flat/64.png', logoUrl: '', fifaRanking: 16, group: 'C', coach: 'Julian Nagelsmann', keyPlayerId: 'musiala', colors: { primary: '#000000', secondary: '#DD0000' } },
  { id: 'por', name: 'Portugal', shortName: 'POR', countryCode: 'PT', flagUrl: 'https://flagsapi.com/PT/flat/64.png', logoUrl: '', fifaRanking: 6, group: 'C', coach: 'Roberto Martínez', keyPlayerId: 'ronaldo', colors: { primary: '#006600', secondary: '#FF0000' } },
  { id: 'mar', name: 'Morocco', shortName: 'MAR', countryCode: 'MA', flagUrl: 'https://flagsapi.com/MA/flat/64.png', logoUrl: '', fifaRanking: 13, group: 'C', coach: 'Walid Regragui', keyPlayerId: 'hakimi', colors: { primary: '#C1272D', secondary: '#006233' } },
  // Group D
  { id: 'eng', name: 'England', shortName: 'ENG', countryCode: 'GB-ENG', flagUrl: 'https://flagsapi.com/GB/flat/64.png', logoUrl: '', fifaRanking: 4, group: 'D', coach: 'Thomas Tuchel', keyPlayerId: 'kane', colors: { primary: '#FFFFFF', secondary: '#C8102E' } },
  { id: 'ita', name: 'Italy', shortName: 'ITA', countryCode: 'IT', flagUrl: 'https://flagsapi.com/IT/flat/64.png', logoUrl: '', fifaRanking: 9, group: 'D', coach: 'Luciano Spalletti', keyPlayerId: 'donnarumma', colors: { primary: '#009246', secondary: '#CE2B37' } },
  { id: 'cro', name: 'Croatia', shortName: 'CRO', countryCode: 'HR', flagUrl: 'https://flagsapi.com/HR/flat/64.png', logoUrl: '', fifaRanking: 10, group: 'D', coach: 'Zlatko Dalić', keyPlayerId: 'modric', colors: { primary: '#ED1C24', secondary: '#FFFFFF' } },
  { id: 'nga', name: 'Nigeria', shortName: 'NGA', countryCode: 'NG', flagUrl: 'https://flagsapi.com/NG/flat/64.png', logoUrl: '', fifaRanking: 30, group: 'D', coach: 'José Peseiro', keyPlayerId: 'osimhen', colors: { primary: '#008751', secondary: '#FFFFFF' } },
  // Group E
  { id: 'bel', name: 'Belgium', shortName: 'BEL', countryCode: 'BE', flagUrl: 'https://flagsapi.com/BE/flat/64.png', logoUrl: '', fifaRanking: 3, group: 'E', coach: 'Domenico Tedesco', keyPlayerId: 'debruyne', colors: { primary: '#000000', secondary: '#FDDA24' } },
  { id: 'den', name: 'Denmark', shortName: 'DEN', countryCode: 'DK', flagUrl: 'https://flagsapi.com/DK/flat/64.png', logoUrl: '', fifaRanking: 19, group: 'E', coach: 'Kasper Hjulmand', keyPlayerId: 'eriksen', colors: { primary: '#C8102E', secondary: '#FFFFFF' } },
  { id: 'sui', name: 'Switzerland', shortName: 'SUI', countryCode: 'CH', flagUrl: 'https://flagsapi.com/CH/flat/64.png', logoUrl: '', fifaRanking: 15, group: 'E', coach: 'Murat Yakin', keyPlayerId: 'xaka', colors: { primary: '#FF0000', secondary: '#FFFFFF' } },
  { id: 'kor', name: 'South Korea', shortName: 'KOR', countryCode: 'KR', flagUrl: 'https://flagsapi.com/KR/flat/64.png', logoUrl: '', fifaRanking: 23, group: 'E', coach: 'Hong Myung-bo', keyPlayerId: 'son', colors: { primary: '#E60000', secondary: '#003478' } },
  // Group F
  { id: 'col', name: 'Colombia', shortName: 'COL', countryCode: 'CO', flagUrl: 'https://flagsapi.com/CO/flat/64.png', logoUrl: '', fifaRanking: 12, group: 'F', coach: 'Néstor Lorenzo', keyPlayerId: 'diaz', colors: { primary: '#FFCC00', secondary: '#003893' } },
  { id: 'mex', name: 'Mexico', shortName: 'MEX', countryCode: 'MX', flagUrl: 'https://flagsapi.com/MX/flat/64.png', logoUrl: '', fifaRanking: 14, group: 'F', coach: 'Jaime Lozano', keyPlayerId: 'jimenez', colors: { primary: '#006847', secondary: '#CE1126' } },
  { id: 'usa', name: 'United States', shortName: 'USA', countryCode: 'US', flagUrl: 'https://flagsapi.com/US/flat/64.png', logoUrl: '', fifaRanking: 17, group: 'F', coach: 'Mauricio Pochettino', keyPlayerId: 'pulisic', colors: { primary: '#3C3B6E', secondary: '#B22234' } },
  { id: 'crc', name: 'Costa Rica', shortName: 'CRC', countryCode: 'CR', flagUrl: 'https://flagsapi.com/CR/flat/64.png', logoUrl: '', fifaRanking: 42, group: 'F', coach: 'Gustavo Alfaro', keyPlayerId: 'navas', colors: { primary: '#002B7F', secondary: '#EF3340' } },
  // Group G
  { id: 'can', name: 'Canada', shortName: 'CAN', countryCode: 'CA', flagUrl: 'https://flagsapi.com/CA/flat/64.png', logoUrl: '', fifaRanking: 49, group: 'G', coach: 'Jesse Marsch', keyPlayerId: 'davies', colors: { primary: '#FF0000', secondary: '#FFFFFF' } },
  { id: 'ecu', name: 'Ecuador', shortName: 'ECU', countryCode: 'EC', flagUrl: 'https://flagsapi.com/EC/flat/64.png', logoUrl: '', fifaRanking: 27, group: 'G', coach: 'Félix Sánchez', keyPlayerId: 'caicedo', colors: { primary: '#FFE600', secondary: '#0060A9' } },
  { id: 'sen', name: 'Senegal', shortName: 'SEN', countryCode: 'SN', flagUrl: 'https://flagsapi.com/SN/flat/64.png', logoUrl: '', fifaRanking: 21, group: 'G', coach: 'Aliou Cissé', keyPlayerId: 'mane', colors: { primary: '#00853F', secondary: '#FDEF42' } },
  { id: 'aus', name: 'Australia', shortName: 'AUS', countryCode: 'AU', flagUrl: 'https://flagsapi.com/AU/flat/64.png', logoUrl: '', fifaRanking: 39, group: 'G', coach: 'Graham Arnold', keyPlayerId: 'ryu', colors: { primary: '#FFCC00', secondary: '#0066CC' } },
  // Group H
  { id: 'alg', name: 'Algeria', shortName: 'ALG', countryCode: 'DZ', flagUrl: 'https://flagsapi.com/DZ/flat/64.png', logoUrl: '', fifaRanking: 30, group: 'H', coach: 'Djamel Belmadi', keyPlayerId: 'mahrez', colors: { primary: '#006233', secondary: '#FFFFFF' } },
  { id: 'civ', name: "Côte d'Ivoire", shortName: 'CIV', countryCode: 'CI', flagUrl: 'https://flagsapi.com/CI/flat/64.png', logoUrl: '', fifaRanking: 38, group: 'H', coach: 'Emerse Faé', keyPlayerId: 'haller', colors: { primary: '#FFAA00', secondary: '#009E60' } },
  { id: 'cmr', name: 'Cameroon', shortName: 'CMR', countryCode: 'CM', flagUrl: 'https://flagsapi.com/CM/flat/64.png', logoUrl: '', fifaRanking: 43, group: 'H', coach: 'Rigobert Song', keyPlayerId: 'aboubakar', colors: { primary: '#007A5E', secondary: '#CE1126' } },
  { id: 'egy', name: 'Egypt', shortName: 'EGY', countryCode: 'EG', flagUrl: 'https://flagsapi.com/EG/flat/64.png', logoUrl: '', fifaRanking: 36, group: 'H', coach: 'Hossam Hassan', keyPlayerId: 'salah', colors: { primary: '#CE1126', secondary: '#FFFFFF' } },
  // Group I
  { id: 'par', name: 'Paraguay', shortName: 'PAR', countryCode: 'PY', flagUrl: 'https://flagsapi.com/PY/flat/64.png', logoUrl: '', fifaRanking: 45, group: 'I', coach: 'Daniel Garnero', keyPlayerId: 'almiron', colors: { primary: '#D52B1E', secondary: '#003DA5' } },
  { id: 'per', name: 'Peru', shortName: 'PER', countryCode: 'PE', flagUrl: 'https://flagsapi.com/PE/flat/64.png', logoUrl: '', fifaRanking: 31, group: 'I', coach: 'Jorge Fossati', keyPlayerId: 'lapadula', colors: { primary: '#D91023', secondary: '#FFFFFF' } },
  { id: 'bol', name: 'Bolivia', shortName: 'BOL', countryCode: 'BO', flagUrl: 'https://flagsapi.com/BO/flat/64.png', logoUrl: '', fifaRanking: 79, group: 'I', coach: 'Antonio Carlos Zago', keyPlayerId: 'moreno', colors: { primary: '#FFCC00', secondary: '#006633' } },
  { id: 'pan', name: 'Panama', shortName: 'PAN', countryCode: 'PA', flagUrl: 'https://flagsapi.com/PA/flat/64.png', logoUrl: '', fifaRanking: 55, group: 'I', coach: 'Thomas Christiansen', keyPlayerId: 'carrasquilla', colors: { primary: '#FFFFFF', secondary: '#005293' } },
  // Group J
  { id: 'tun', name: 'Tunisia', shortName: 'TUN', countryCode: 'TN', flagUrl: 'https://flagsapi.com/TN/flat/64.png', logoUrl: '', fifaRanking: 32, group: 'J', coach: 'Jalel Kadri', keyPlayerId: 'khazri', colors: { primary: '#E70013', secondary: '#FFFFFF' } },
  { id: 'mlt', name: 'Mali', shortName: 'MLI', countryCode: 'ML', flagUrl: 'https://flagsapi.com/ML/flat/64.png', logoUrl: '', fifaRanking: 47, group: 'J', coach: 'Éric Chelle', keyPlayerId: 'doumbia', colors: { primary: '#14B53A', secondary: '#FCD116' } },
  { id: 'zaf', name: 'South Africa', shortName: 'RSA', countryCode: 'ZA', flagUrl: 'https://flagsapi.com/ZA/flat/64.png', logoUrl: '', fifaRanking: 54, group: 'J', coach: 'Hugo Broos', keyPlayerId: 'zwane', colors: { primary: '#007A4D', secondary: '#FFB612' } },
  { id: 'irq', name: 'Iraq', shortName: 'IRQ', countryCode: 'IQ', flagUrl: 'https://flagsapi.com/IQ/flat/64.png', logoUrl: '', fifaRanking: 63, group: 'J', coach: 'Jesús Casas', keyPlayerId: 'hadi', colors: { primary: '#007B3D', secondary: '#CE1126' } },
  // Group K
  { id: 'pol', name: 'Poland', shortName: 'POL', countryCode: 'PL', flagUrl: 'https://flagsapi.com/PL/flat/64.png', logoUrl: '', fifaRanking: 26, group: 'K', coach: 'Michał Probierz', keyPlayerId: 'lewandowski', colors: { primary: '#DC143C', secondary: '#FFFFFF' } },
  { id: 'srb', name: 'Serbia', shortName: 'SRB', countryCode: 'RS', flagUrl: 'https://flagsapi.com/RS/flat/64.png', logoUrl: '', fifaRanking: 29, group: 'K', coach: 'Dragan Stojković', keyPlayerId: 'vlahovic', colors: { primary: '#C6363C', secondary: '#FFFFFF' } },
  { id: 'swe', name: 'Sweden', shortName: 'SWE', countryCode: 'SE', flagUrl: 'https://flagsapi.com/SE/flat/64.png', logoUrl: '', fifaRanking: 25, group: 'K', coach: 'Jon Dahl Tomasson', keyPlayerId: 'isak', colors: { primary: '#FFDA00', secondary: '#006AA7' } },
  { id: 'ukr', name: 'Ukraine', shortName: 'UKR', countryCode: 'UA', flagUrl: 'https://flagsapi.com/UA/flat/64.png', logoUrl: '', fifaRanking: 24, group: 'K', coach: 'Serhiy Rebrov', keyPlayerId: 'mudryk', colors: { primary: '#FFD700', secondary: '#005BBB' } },
  // Group L
  { id: 'irn', name: 'Iran', shortName: 'IRN', countryCode: 'IR', flagUrl: 'https://flagsapi.com/IR/flat/64.png', logoUrl: '', fifaRanking: 20, group: 'L', coach: 'Amir Ghalenoei', keyPlayerId: 'taremi', colors: { primary: '#239F40', secondary: '#FFFFFF' } },
  { id: 'sau', name: 'Saudi Arabia', shortName: 'KSA', countryCode: 'SA', flagUrl: 'https://flagsapi.com/SA/flat/64.png', logoUrl: '', fifaRanking: 53, group: 'L', coach: 'Roberto Mancini', keyPlayerId: 'dawsari', colors: { primary: '#006C35', secondary: '#FFFFFF' } },
  { id: 'qat', name: 'Qatar', shortName: 'QAT', countryCode: 'QA', flagUrl: 'https://flagsapi.com/QA/flat/64.png', logoUrl: '', fifaRanking: 46, group: 'L', coach: 'Tintín Márquez', keyPlayerId: 'afif', colors: { primary: '#8A1538', secondary: '#FFFFFF' } },
  { id: 'jrd', name: 'Jordan', shortName: 'JOR', countryCode: 'JO', flagUrl: 'https://flagsapi.com/JO/flat/64.png', logoUrl: '', fifaRanking: 71, group: 'L', coach: 'Hussein Ammouta', keyPlayerId: 'tamari', colors: { primary: '#CE1126', secondary: '#FFFFFF' } },
]

export const teamsMap = new Map(teams.map(t => [t.id, t]))
