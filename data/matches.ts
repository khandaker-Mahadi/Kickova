import type { Match } from '@/types'
import { teamsMap } from './teams'

function t(id: string) { return teamsMap.get(id)! }

export const matches: Match[] = [
  // ===== GROUP STAGE =====
  { id: 'g-a-1', round: 'group', group: 'A', stage: 'Group A', date: '2026-06-11T21:00:00Z', venue: 'Estadio Azteca', stadiumId: 'estadio-azteca', homeTeam: t('arg'), awayTeam: t('uru'), homeScore: 3, awayScore: 1, status: 'finished', homeFormation: '4-3-3', awayFormation: '4-4-2', stats: { possession: { home: 58, away: 42 }, shots: { home: 14, away: 8 }, shotsOnTarget: { home: 7, away: 3 }, corners: { home: 6, away: 4 }, fouls: { home: 10, away: 14 }, yellowCards: { home: 1, away: 2 }, redCards: { home: 0, away: 0 }, offsides: { home: 2, away: 3 } }, homeLineup: [
    { playerId: 'dibu', name: 'E. Martínez', position: 'GK', number: 1, formationX: 0, formationY: 0 },
    { playerId: 'molina', name: 'N. Molina', position: 'RB', number: 4, formationX: 0, formationY: 0 },
    { playerId: 'romero', name: 'C. Romero', position: 'CB', number: 13, formationX: 0, formationY: 0 },
    { playerId: 'otamendi', name: 'N. Otamendi', position: 'CB', number: 19, formationX: 0, formationY: 0 },
    { playerId: 'tagliafico', name: 'N. Tagliafico', position: 'LB', number: 3, formationX: 0, formationY: 0 },
    { playerId: 'depaul', name: 'R. De Paul', position: 'CM', number: 7, formationX: 0, formationY: 0 },
    { playerId: 'paredes', name: 'L. Paredes', position: 'CDM', number: 5, formationX: 0, formationY: 0 },
    { playerId: 'macallister', name: 'A. Mac Allister', position: 'CM', number: 20, formationX: 0, formationY: 0 },
    { playerId: 'messi', name: 'L. Messi', position: 'RW', number: 10, formationX: 0, formationY: 0 },
    { playerId: 'alvarez', name: 'J. Álvarez', position: 'ST', number: 9, formationX: 0, formationY: 0 },
    { playerId: 'dibala', name: 'P. Dybala', position: 'LW', number: 21, formationX: 0, formationY: 0 },
  ], awayLineup: [
    { playerId: 'rochet', name: 'S. Rochet', position: 'GK', number: 1, formationX: 0, formationY: 0 },
    { playerId: 'nandez', name: 'N. Nández', position: 'RB', number: 8, formationX: 0, formationY: 0 },
    { playerId: 'gimenez', name: 'J. Giménez', position: 'CB', number: 2, formationX: 0, formationY: 0 },
    { playerId: 'caceres', name: 'S. Cáceres', position: 'CB', number: 3, formationX: 0, formationY: 0 },
    { playerId: 'olivera', name: 'M. Olivera', position: 'LB', number: 16, formationX: 0, formationY: 0 },
    { playerId: 'ugarte', name: 'M. Ugarte', position: 'CDM', number: 5, formationX: 0, formationY: 0 },
    { playerId: 'bentancur', name: 'R. Bentancur', position: 'CM', number: 6, formationX: 0, formationY: 0 },
    { playerId: 'valverde', name: 'F. Valverde', position: 'CM', number: 15, formationX: 0, formationY: 0 },
    { playerId: 'pellistri', name: 'F. Pellistri', position: 'RW', number: 11, formationX: 0, formationY: 0 },
    { playerId: 'nunez', name: 'D. Núñez', position: 'ST', number: 9, formationX: 0, formationY: 0 },
    { playerId: 'araújo', name: 'F. Araújo', position: 'LW', number: 20, formationX: 0, formationY: 0 },
  ], events: [
    { id: 'e1', type: 'goal', minute: 12, playerId: 'messi', playerName: 'L. Messi', teamId: 'arg' },
    { id: 'e2', type: 'goal', minute: 34, playerId: 'valverde', playerName: 'F. Valverde', teamId: 'uru' },
    { id: 'e3', type: 'goal', minute: 56, playerId: 'messi', playerName: 'L. Messi', teamId: 'arg' },
    { id: 'e4', type: 'goal', minute: 78, playerId: 'alvarez', playerName: 'J. Álvarez', teamId: 'arg' },
    { id: 'e5', type: 'yellow_card', minute: 67, playerId: 'bentancur', playerName: 'R. Bentancur', teamId: 'uru' },
  ] },
  { id: 'g-a-2', round: 'group', group: 'A', stage: 'Group A', date: '2026-06-12T18:00:00Z', venue: 'Estadio Azteca', stadiumId: 'estadio-azteca', homeTeam: t('chi'), awayTeam: t('ven'), homeScore: 2, awayScore: 0, status: 'finished', events: [
    { id: 'e6', type: 'goal', minute: 23, playerId: 'sanchez', playerName: 'A. Sánchez', teamId: 'chi' },
    { id: 'e7', type: 'goal', minute: 67, playerId: 'vargas', playerName: 'E. Vargas', teamId: 'chi' },
  ] },
  { id: 'g-a-3', round: 'group', group: 'A', stage: 'Group A', date: '2026-06-16T21:00:00Z', venue: 'Estadio Akron', stadiumId: 'estadio-akron', homeTeam: t('arg'), awayTeam: t('chi'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-a-4', round: 'group', group: 'A', stage: 'Group A', date: '2026-06-17T18:00:00Z', venue: 'Estadio BBVA', stadiumId: 'estadio-bbva', homeTeam: t('uru'), awayTeam: t('ven'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-a-5', round: 'group', group: 'A', stage: 'Group A', date: '2026-06-22T21:00:00Z', venue: 'Estadio Azteca', stadiumId: 'estadio-azteca', homeTeam: t('arg'), awayTeam: t('ven'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-a-6', round: 'group', group: 'A', stage: 'Group A', date: '2026-06-22T21:00:00Z', venue: 'Estadio Akron', stadiumId: 'estadio-akron', homeTeam: t('uru'), awayTeam: t('chi'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },

  // Group B
  { id: 'g-b-1', round: 'group', group: 'B', stage: 'Group B', date: '2026-06-12T21:00:00Z', venue: 'MetLife Stadium', stadiumId: 'metlife', homeTeam: t('bra'), awayTeam: t('esp'), homeScore: 2, awayScore: 2, status: 'finished', events: [
    { id: 'e10', type: 'goal', minute: 15, playerId: 'vinicius', playerName: 'Vinicius Jr', teamId: 'bra' },
    { id: 'e11', type: 'goal', minute: 32, playerId: 'yamal', playerName: 'L. Yamal', teamId: 'esp' },
    { id: 'e12', type: 'goal', minute: 54, playerId: 'rodrygo', playerName: 'Rodrygo', teamId: 'bra' },
    { id: 'e13', type: 'goal', minute: 89, playerId: 'morata', playerName: 'Á. Morata', teamId: 'esp' },
  ] },
  { id: 'g-b-2', round: 'group', group: 'B', stage: 'Group B', date: '2026-06-13T18:00:00Z', venue: 'Gillette Stadium', stadiumId: 'gillette', homeTeam: t('ned'), awayTeam: t('jpn'), homeScore: 1, awayScore: 0, status: 'finished', events: [
    { id: 'e14', type: 'goal', minute: 41, playerId: 'gakpo', playerName: 'C. Gakpo', teamId: 'ned' },
  ] },
  { id: 'g-b-3', round: 'group', group: 'B', stage: 'Group B', date: '2026-06-17T21:00:00Z', venue: 'SoFi Stadium', stadiumId: 'sofi', homeTeam: t('bra'), awayTeam: t('ned'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-b-4', round: 'group', group: 'B', stage: 'Group B', date: '2026-06-18T18:00:00Z', venue: 'Levis Stadium', stadiumId: 'levis', homeTeam: t('esp'), awayTeam: t('jpn'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-b-5', round: 'group', group: 'B', stage: 'Group B', date: '2026-06-23T21:00:00Z', venue: 'Lumen Field', stadiumId: 'lumen', homeTeam: t('bra'), awayTeam: t('jpn'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-b-6', round: 'group', group: 'B', stage: 'Group B', date: '2026-06-23T21:00:00Z', venue: 'SoFi Stadium', stadiumId: 'sofi', homeTeam: t('esp'), awayTeam: t('ned'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },

  // Group C
  { id: 'g-c-1', round: 'group', group: 'C', stage: 'Group C', date: '2026-06-12T15:00:00Z', venue: 'AT&T Stadium', stadiumId: 'at&t', homeTeam: t('fra'), awayTeam: t('ger'), homeScore: 1, awayScore: 1, status: 'finished', events: [
    { id: 'e20', type: 'goal', minute: 28, playerId: 'mbappe', playerName: 'K. Mbappé', teamId: 'fra' },
    { id: 'e21', type: 'goal', minute: 63, playerId: 'musiala', playerName: 'J. Musiala', teamId: 'ger' },
  ] },
  { id: 'g-c-2', round: 'group', group: 'C', stage: 'Group C', date: '2026-06-13T21:00:00Z', venue: 'NRG Stadium', stadiumId: 'nrg', homeTeam: t('por'), awayTeam: t('mar'), homeScore: 2, awayScore: 0, status: 'finished', events: [
    { id: 'e22', type: 'goal', minute: 17, playerId: 'ronaldo', playerName: 'C. Ronaldo', teamId: 'por' },
    { id: 'e23', type: 'goal', minute: 55, playerId: 'leao', playerName: 'R. Leão', teamId: 'por' },
  ] },
  { id: 'g-c-3', round: 'group', group: 'C', stage: 'Group C', date: '2026-06-17T18:00:00Z', venue: 'Mercedes-Benz Stadium', stadiumId: 'mercedes-benz', homeTeam: t('fra'), awayTeam: t('por'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-c-4', round: 'group', group: 'C', stage: 'Group C', date: '2026-06-18T21:00:00Z', venue: 'AT&T Stadium', stadiumId: 'at&t', homeTeam: t('ger'), awayTeam: t('mar'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-c-5', round: 'group', group: 'C', stage: 'Group C', date: '2026-06-23T18:00:00Z', venue: 'Hard Rock Stadium', stadiumId: 'hard-rock', homeTeam: t('fra'), awayTeam: t('mar'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-c-6', round: 'group', group: 'C', stage: 'Group C', date: '2026-06-23T18:00:00Z', venue: 'NRG Stadium', stadiumId: 'nrg', homeTeam: t('ger'), awayTeam: t('por'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },

  // Group D
  { id: 'g-d-1', round: 'group', group: 'D', stage: 'Group D', date: '2026-06-13T15:00:00Z', venue: 'BC Place', stadiumId: 'bc-place', homeTeam: t('eng'), awayTeam: t('ita'), homeScore: 1, awayScore: 0, status: 'finished', events: [
    { id: 'e30', type: 'goal', minute: 73, playerId: 'kane', playerName: 'H. Kane', teamId: 'eng' },
  ] },
  { id: 'g-d-2', round: 'group', group: 'D', stage: 'Group D', date: '2026-06-14T18:00:00Z', venue: 'BMO Field', stadiumId: 'bmo-field', homeTeam: t('cro'), awayTeam: t('nga'), homeScore: 2, awayScore: 1, status: 'finished', events: [
    { id: 'e31', type: 'goal', minute: 8, playerId: 'modric', playerName: 'L. Modrić', teamId: 'cro' },
    { id: 'e32', type: 'goal', minute: 33, playerId: 'osimhen', playerName: 'V. Osimhen', teamId: 'nga' },
    { id: 'e33', type: 'goal', minute: 67, playerId: 'kovacic', playerName: 'M. Kovačić', teamId: 'cro' },
  ] },
  { id: 'g-d-3', round: 'group', group: 'D', stage: 'Group D', date: '2026-06-18T15:00:00Z', venue: 'BC Place', stadiumId: 'bc-place', homeTeam: t('eng'), awayTeam: t('cro'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-d-4', round: 'group', group: 'D', stage: 'Group D', date: '2026-06-19T21:00:00Z', venue: 'Hard Rock Stadium', stadiumId: 'hard-rock', homeTeam: t('ita'), awayTeam: t('nga'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-d-5', round: 'group', group: 'D', stage: 'Group D', date: '2026-06-24T21:00:00Z', venue: 'BMO Field', stadiumId: 'bmo-field', homeTeam: t('eng'), awayTeam: t('nga'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-d-6', round: 'group', group: 'D', stage: 'Group D', date: '2026-06-24T21:00:00Z', venue: 'BC Place', stadiumId: 'bc-place', homeTeam: t('ita'), awayTeam: t('cro'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },

  // Group E
  { id: 'g-e-1', round: 'group', group: 'E', stage: 'Group E', date: '2026-06-14T15:00:00Z', venue: 'SoFi Stadium', stadiumId: 'sofi', homeTeam: t('bel'), awayTeam: t('den'), homeScore: 3, awayScore: 1, status: 'finished', events: [
    { id: 'e40', type: 'goal', minute: 5, playerId: 'debruyne', playerName: 'K. De Bruyne', teamId: 'bel' },
    { id: 'e41', type: 'goal', minute: 22, playerId: 'lukaku', playerName: 'R. Lukaku', teamId: 'bel' },
    { id: 'e42', type: 'goal', minute: 44, playerId: 'eriksen', playerName: 'C. Eriksen', teamId: 'den' },
    { id: 'e43', type: 'goal', minute: 78, playerId: 'trossard', playerName: 'L. Trossard', teamId: 'bel' },
  ] },
  { id: 'g-e-2', round: 'group', group: 'E', stage: 'Group E', date: '2026-06-14T21:00:00Z', venue: 'Levi\'s Stadium', stadiumId: 'levis', homeTeam: t('sui'), awayTeam: t('kor'), homeScore: 1, awayScore: 1, status: 'finished', events: [
    { id: 'e44', type: 'goal', minute: 38, playerId: 'xaka', playerName: 'G. Xhaka', teamId: 'sui' },
    { id: 'e45', type: 'goal', minute: 61, playerId: 'son', playerName: 'Son H-M', teamId: 'kor' },
  ] },
  { id: 'g-e-3', round: 'group', group: 'E', stage: 'Group E', date: '2026-06-18T21:00:00Z', venue: 'Lumen Field', stadiumId: 'lumen', homeTeam: t('bel'), awayTeam: t('sui'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-e-4', round: 'group', group: 'E', stage: 'Group E', date: '2026-06-19T15:00:00Z', venue: 'Gillette Stadium', stadiumId: 'gillette', homeTeam: t('den'), awayTeam: t('kor'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-e-5', round: 'group', group: 'E', stage: 'Group E', date: '2026-06-24T18:00:00Z', venue: 'SoFi Stadium', stadiumId: 'sofi', homeTeam: t('bel'), awayTeam: t('kor'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'g-e-6', round: 'group', group: 'E', stage: 'Group E', date: '2026-06-24T18:00:00Z', venue: 'Lumen Field', stadiumId: 'lumen', homeTeam: t('den'), awayTeam: t('sui'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },

  // ===== KNOCKOUT STAGE =====
  // Round of 32
  { id: 'r32-1', round: 'round_32', stage: 'Round of 32', date: '2026-06-28T17:00:00Z', venue: 'MetLife Stadium', stadiumId: 'metlife', homeTeam: t('arg'), awayTeam: t('den'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'r32-2', round: 'round_32', stage: 'Round of 32', date: '2026-06-28T21:00:00Z', venue: 'AT&T Stadium', stadiumId: 'at&t', homeTeam: t('fra'), awayTeam: t('kor'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'r32-3', round: 'round_32', stage: 'Round of 32', date: '2026-06-29T17:00:00Z', venue: 'SoFi Stadium', stadiumId: 'sofi', homeTeam: t('eng'), awayTeam: t('sui'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'r32-4', round: 'round_32', stage: 'Round of 32', date: '2026-06-29T21:00:00Z', venue: 'Mercedes-Benz Stadium', stadiumId: 'mercedes-benz', homeTeam: t('bra'), awayTeam: t('crc'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'r32-5', round: 'round_32', stage: 'Round of 32', date: '2026-06-30T17:00:00Z', venue: 'Estadio Azteca', stadiumId: 'estadio-azteca', homeTeam: t('por'), awayTeam: t('usa'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'r32-6', round: 'round_32', stage: 'Round of 32', date: '2026-06-30T21:00:00Z', venue: 'BC Place', stadiumId: 'bc-place', homeTeam: t('bel'), awayTeam: t('cmr'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'r32-7', round: 'round_32', stage: 'Round of 32', date: '2026-07-01T17:00:00Z', venue: 'Hard Rock Stadium', stadiumId: 'hard-rock', homeTeam: t('ned'), awayTeam: t('col'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'r32-8', round: 'round_32', stage: 'Round of 32', date: '2026-07-01T21:00:00Z', venue: 'NRG Stadium', stadiumId: 'nrg', homeTeam: t('ger'), awayTeam: t('mex'), homeScore: null, awayScore: null, status: 'scheduled', events: [] },

  // Round of 16
  { id: 'r16-1', round: 'round_16', stage: 'Round of 16', date: '2026-07-04T17:00:00Z', venue: 'MetLife Stadium', stadiumId: 'metlife', homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'r16-2', round: 'round_16', stage: 'Round of 16', date: '2026-07-04T21:00:00Z', venue: 'AT&T Stadium', stadiumId: 'at&t', homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'r16-3', round: 'round_16', stage: 'Round of 16', date: '2026-07-05T17:00:00Z', venue: 'SoFi Stadium', stadiumId: 'sofi', homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'r16-4', round: 'round_16', stage: 'Round of 16', date: '2026-07-05T21:00:00Z', venue: 'Estadio Azteca', stadiumId: 'estadio-azteca', homeScore: null, awayScore: null, status: 'scheduled', events: [] },

  // Quarter-Finals
  { id: 'qf-1', round: 'quarter', stage: 'Quarter-Finals', date: '2026-07-09T17:00:00Z', venue: 'MetLife Stadium', stadiumId: 'metlife', homeScore: null, awayScore: null, status: 'scheduled', events: [] },
  { id: 'qf-2', round: 'quarter', stage: 'Quarter-Finals', date: '2026-07-09T21:00:00Z', venue: 'SoFi Stadium', stadiumId: 'sofi', homeScore: null, awayScore: null, status: 'scheduled', events: [] },

  // Semi-Finals
  { id: 'sf-1', round: 'semi', stage: 'Semi-Finals', date: '2026-07-14T20:00:00Z', venue: 'AT&T Stadium', stadiumId: 'at&t', homeScore: null, awayScore: null, status: 'scheduled', events: [] },

  // Final
  { id: 'final', round: 'final', stage: 'Final', date: '2026-07-19T18:00:00Z', venue: 'MetLife Stadium', stadiumId: 'metlife', homeScore: null, awayScore: null, status: 'scheduled', events: [] },
]

export const matchesMap = new Map(matches.map(m => [m.id, m]))

export const matchDays = [...new Set(matches.map(m => m.date.split('T')[0]))].sort()
