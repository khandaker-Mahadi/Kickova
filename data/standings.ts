import type { GroupStandings } from '@/types'
import { teams } from './teams'

const results: Record<string, { home: string; away: string; h: number; a: number }> = {
  'g-a-1': { home: 'arg', away: 'uru', h: 3, a: 1 },
  'g-a-2': { home: 'chi', away: 'ven', h: 2, a: 0 },
  'g-b-1': { home: 'bra', away: 'esp', h: 2, a: 2 },
  'g-b-2': { home: 'ned', away: 'jpn', h: 1, a: 0 },
  'g-c-1': { home: 'fra', away: 'ger', h: 1, a: 1 },
  'g-c-2': { home: 'por', away: 'mar', h: 2, a: 0 },
  'g-d-1': { home: 'eng', away: 'ita', h: 1, a: 0 },
  'g-d-2': { home: 'cro', away: 'nga', h: 2, a: 1 },
  'g-e-1': { home: 'bel', away: 'den', h: 3, a: 1 },
  'g-e-2': { home: 'sui', away: 'kor', h: 1, a: 1 },
}

const groups = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']

function computeGroupStandings(group: string): GroupStandings {
  const groupTeams = teams.filter(t => t.group === group)
  const standings = groupTeams.map(team => {
    let played = 0, won = 0, drawn = 0, lost = 0, goalsFor = 0, goalsAgainst = 0

    Object.entries(results).forEach(([, r]) => {
      if (r.home === team.id) {
        played++
        goalsFor += r.h
        goalsAgainst += r.a
        if (r.h > r.a) won++
        else if (r.h === r.a) drawn++
        else lost++
      }
      if (r.away === team.id) {
        played++
        goalsFor += r.a
        goalsAgainst += r.h
        if (r.a > r.h) won++
        else if (r.a === r.h) drawn++
        else lost++
      }
    })

    return {
      teamId: team.id,
      teamName: team.name,
      shortName: team.shortName,
      flagUrl: team.flagUrl,
      logoUrl: team.logoUrl,
      group: team.group,
      played,
      won,
      drawn,
      lost,
      goalsFor,
      goalsAgainst,
      goalDifference: goalsFor - goalsAgainst,
      points: won * 3 + drawn,
      qualified: false,
    }
  })

  standings.sort((a, b) => b.points - a.points || b.goalDifference - a.goalDifference || b.goalsFor - a.goalsFor)

  standings.forEach((s, i) => { if (i < 2) s.qualified = true })

  return { group, standings }
}

export const standings: GroupStandings[] = groups.map(computeGroupStandings)

export const allStandings = standings.flatMap(s => s.standings)
