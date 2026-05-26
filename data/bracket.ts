import type { BracketRound } from '@/types'
import { teamsMap } from './teams'

function t(id: string) { return teamsMap.get(id) }

export const bracketRounds: BracketRound[] = [
  {
    name: 'Round of 32',
    key: 'round_32',
    matches: [
      { matchId: 'r32-1', round: 'round_32', roundName: 'Round of 32', position: 0, homeTeam: t('arg'), awayTeam: t('den'), homeScore: null, awayScore: null, nextMatchId: 'r16-1', status: 'scheduled', date: '2026-06-28T17:00:00Z', venue: 'MetLife Stadium' },
      { matchId: 'r32-2', round: 'round_32', roundName: 'Round of 32', position: 1, homeTeam: t('fra'), awayTeam: t('kor'), homeScore: null, awayScore: null, nextMatchId: 'r16-1', status: 'scheduled', date: '2026-06-28T21:00:00Z', venue: 'AT&T Stadium' },
      { matchId: 'r32-3', round: 'round_32', roundName: 'Round of 32', position: 2, homeTeam: t('eng'), awayTeam: t('sui'), homeScore: null, awayScore: null, nextMatchId: 'r16-2', status: 'scheduled', date: '2026-06-29T17:00:00Z', venue: 'SoFi Stadium' },
      { matchId: 'r32-4', round: 'round_32', roundName: 'Round of 32', position: 3, homeTeam: t('bra'), awayTeam: t('crc'), homeScore: null, awayScore: null, nextMatchId: 'r16-2', status: 'scheduled', date: '2026-06-29T21:00:00Z', venue: 'Mercedes-Benz Stadium' },
      { matchId: 'r32-5', round: 'round_32', roundName: 'Round of 32', position: 4, homeTeam: t('por'), awayTeam: t('usa'), homeScore: null, awayScore: null, nextMatchId: 'r16-3', status: 'scheduled', date: '2026-06-30T17:00:00Z', venue: 'Estadio Azteca' },
      { matchId: 'r32-6', round: 'round_32', roundName: 'Round of 32', position: 5, homeTeam: t('bel'), awayTeam: t('cmr'), homeScore: null, awayScore: null, nextMatchId: 'r16-3', status: 'scheduled', date: '2026-06-30T21:00:00Z', venue: 'BC Place' },
      { matchId: 'r32-7', round: 'round_32', roundName: 'Round of 32', position: 6, homeTeam: t('ned'), awayTeam: t('col'), homeScore: null, awayScore: null, nextMatchId: 'r16-4', status: 'scheduled', date: '2026-07-01T17:00:00Z', venue: 'Hard Rock Stadium' },
      { matchId: 'r32-8', round: 'round_32', roundName: 'Round of 32', position: 7, homeTeam: t('ger'), awayTeam: t('mex'), homeScore: null, awayScore: null, nextMatchId: 'r16-4', status: 'scheduled', date: '2026-07-01T21:00:00Z', venue: 'NRG Stadium' },
    ],
  },
  {
    name: 'Round of 16',
    key: 'round_16',
    matches: [
      { matchId: 'r16-1', round: 'round_16', roundName: 'Round of 16', position: 0, homeTeam: undefined, awayTeam: undefined, homeScore: null, awayScore: null, nextMatchId: 'qf-1', status: 'scheduled', date: '2026-07-04T17:00:00Z', venue: 'MetLife Stadium' },
      { matchId: 'r16-2', round: 'round_16', roundName: 'Round of 16', position: 1, homeTeam: undefined, awayTeam: undefined, homeScore: null, awayScore: null, nextMatchId: 'qf-1', status: 'scheduled', date: '2026-07-04T21:00:00Z', venue: 'AT&T Stadium' },
      { matchId: 'r16-3', round: 'round_16', roundName: 'Round of 16', position: 2, homeTeam: undefined, awayTeam: undefined, homeScore: null, awayScore: null, nextMatchId: 'qf-2', status: 'scheduled', date: '2026-07-05T17:00:00Z', venue: 'SoFi Stadium' },
      { matchId: 'r16-4', round: 'round_16', roundName: 'Round of 16', position: 3, homeTeam: undefined, awayTeam: undefined, homeScore: null, awayScore: null, nextMatchId: 'qf-2', status: 'scheduled', date: '2026-07-05T21:00:00Z', venue: 'Estadio Azteca' },
    ],
  },
  {
    name: 'Quarter-Finals',
    key: 'quarter',
    matches: [
      { matchId: 'qf-1', round: 'quarter', roundName: 'Quarter-Finals', position: 0, homeTeam: undefined, awayTeam: undefined, homeScore: null, awayScore: null, nextMatchId: 'sf-1', status: 'scheduled', date: '2026-07-09T17:00:00Z', venue: 'MetLife Stadium' },
      { matchId: 'qf-2', round: 'quarter', roundName: 'Quarter-Finals', position: 1, homeTeam: undefined, awayTeam: undefined, homeScore: null, awayScore: null, nextMatchId: 'sf-1', status: 'scheduled', date: '2026-07-09T21:00:00Z', venue: 'SoFi Stadium' },
    ],
  },
  {
    name: 'Semi-Finals',
    key: 'semi',
    matches: [
      { matchId: 'sf-1', round: 'semi', roundName: 'Semi-Finals', position: 0, homeTeam: undefined, awayTeam: undefined, homeScore: null, awayScore: null, nextMatchId: 'final', status: 'scheduled', date: '2026-07-14T20:00:00Z', venue: 'AT&T Stadium' },
    ],
  },
  {
    name: 'Final',
    key: 'final',
    matches: [
      { matchId: 'final', round: 'final', roundName: 'Final', position: 0, homeTeam: undefined, awayTeam: undefined, homeScore: null, awayScore: null, nextMatchId: undefined, status: 'scheduled', date: '2026-07-19T18:00:00Z', venue: 'MetLife Stadium' },
    ],
  },
]
