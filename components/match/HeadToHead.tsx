import type { Team } from '@/types'

interface MatchEvent {
  type: string
  minute: number
  playerName: string
  teamId: string
}

interface H2HEntry {
  date: string
  homeTeam: string
  awayTeam: string
  homeScore: number
  awayScore: number
}

interface HeadToHeadProps {
  team1: Team
  team2: Team
  events: MatchEvent[]
}

export function HeadToHead({ team1, team2 }: HeadToHeadProps) {
  const h2h: H2HEntry[] = [
    { date: '2022-12-18', homeTeam: team1.shortName, awayTeam: team2.shortName, homeScore: 3, awayScore: 3 },
    { date: '2018-06-30', homeTeam: team2.shortName, awayTeam: team1.shortName, homeScore: 4, awayScore: 3 },
    { date: '2014-07-09', homeTeam: team1.shortName, awayTeam: team2.shortName, homeScore: 1, awayScore: 0 },
  ]

  return (
    <div className="space-y-3">
      <h3 className="text-xs text-white/40 uppercase tracking-wider font-medium mb-3">Recent Meetings</h3>
      {h2h.map((match, i) => {
        const isTeam1Home = match.homeTeam === team1.shortName
        const homeScore = isTeam1Home ? match.homeScore : match.awayScore
        const awayScore = isTeam1Home ? match.awayScore : match.homeScore
        return (
          <div key={i} className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/[0.02] text-sm">
            <span className="text-[10px] text-white/30 w-16">{match.date}</span>
            <span className={`flex-1 text-right font-medium ${homeScore > awayScore ? 'text-fifa-green' : 'text-white/60'}`}>
              {isTeam1Home ? team1.shortName : team2.shortName}
            </span>
            <span className="text-white/70 font-mono text-xs px-2">{homeScore} - {awayScore}</span>
            <span className={`flex-1 font-medium ${awayScore > homeScore ? 'text-fifa-green' : 'text-white/60'}`}>
              {isTeam1Home ? team2.shortName : team1.shortName}
            </span>
          </div>
        )
      })}
    </div>
  )
}
