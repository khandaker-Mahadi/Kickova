import { useParams, Link } from 'react-router-dom'
import { teamsMap } from '@/data/teams'
import { teamSquads } from '@/data/squad'
import { matches } from '@/data/matches'
import { PageTransition } from '@/components/layout/PageTransition'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { TeamSquad } from '@/components/team/TeamSquad'
import { MatchCard } from '@/components/match/MatchCard'

export default function TeamDetails() {
  const { id } = useParams<{ id: string }>()
  const team = teamsMap.get(id || '')
  const squad = teamSquads[id || '']

  if (!team) {
    return (
      <PageTransition>
        <div className="pt-24 pb-20 px-4 text-center">
          <h1 className="text-2xl font-heading font-bold text-white mb-2">Team Not Found</h1>
          <Link to="/teams" className="text-fifa-blue hover:underline text-sm">Back to Teams</Link>
        </div>
      </PageTransition>
    )
  }

  const teamMatches = matches.filter(m =>
    (m.homeTeam && m.homeTeam.id === team.id) || (m.awayTeam && m.awayTeam.id === team.id)
  ).slice(0, 5)

  return (
    <PageTransition>
      <div className="pt-24 pb-20 px-4 max-w-6xl mx-auto">
        <Link to="/teams" className="inline-flex items-center gap-1 text-xs text-white/40 hover:text-white mb-6 transition-colors">
          &larr; Back to Teams
        </Link>

        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-8 md:p-12 mb-8">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,212,255,0.06),transparent_70%)]" />
          <div className="relative flex flex-col md:flex-row items-center gap-6">
            <img src={team.flagUrl} alt={team.name} className="w-20 h-15 md:w-28 md:h-20 rounded-xl object-cover shadow-lg" />
            <div className="text-center md:text-left">
              <h1 className="text-2xl md:text-4xl font-heading font-black text-white">{team.name}</h1>
              <div className="flex items-center justify-center md:justify-start gap-3 mt-2">
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/60">FIFA #{team.fifaRanking}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/60">Group {team.group}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-fifa-blue/10 text-fifa-blue">
                  {squad?.players.length || 0} Players
                </span>
              </div>
              <p className="text-sm text-white/50 mt-2">Coach: {team.coach}</p>
            </div>
          </div>
        </div>

        <div className="mb-10">
          <TeamSquad players={squad?.players || []} />
        </div>

        <div className="space-y-4">
          <SectionHeading subtitle="Recent and upcoming">Matches</SectionHeading>
          {teamMatches.length > 0 ? (
            teamMatches.map((match, i) => <MatchCard key={match.id} match={match} index={i} />)
          ) : (
            <GlassCard className="p-6 text-center">
              <p className="text-sm text-white/40">No matches available for this team.</p>
            </GlassCard>
          )}
        </div>
      </div>
    </PageTransition>
  )
}
