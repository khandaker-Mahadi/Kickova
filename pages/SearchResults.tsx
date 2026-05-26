import { useSearchParams, Link } from 'react-router-dom'
import { useMemo } from 'react'
import { teams } from '@/data/teams'
import { players } from '@/data/players'
import { matches } from '@/data/matches'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PageTransition } from '@/components/layout/PageTransition'
import { TeamCard } from '@/components/team/TeamCard'
import { PlayerCard } from '@/components/player/PlayerCard'
import { MatchCard } from '@/components/match/MatchCard'
import { GlassCard } from '@/components/ui/GlassCard'

export default function SearchResults() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const q = query.toLowerCase()

  const results = useMemo(() => {
    if (!q) return { teams: [], players: [], matches: [] }
    return {
      teams: teams.filter(t => t.name.toLowerCase().includes(q) || t.shortName.toLowerCase().includes(q)),
      players: players.filter(p => p.name.toLowerCase().includes(q)),
      matches: matches.filter(m =>
        (m.homeTeam && m.homeTeam.name.toLowerCase().includes(q)) ||
        (m.awayTeam && m.awayTeam.name.toLowerCase().includes(q)) ||
        m.venue.toLowerCase().includes(q) ||
        m.stage.toLowerCase().includes(q)
      ),
    }
  }, [q])

  const total = results.teams.length + results.players.length + results.matches.length

  return (
    <PageTransition>
      <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
        <SectionHeading subtitle={query ? `Found ${total} result${total !== 1 ? 's' : ''} for "${query}"` : 'Enter a search query'}>
          Search Results
        </SectionHeading>

        {!query ? (
          <GlassCard className="p-8 text-center">
            <p className="text-white/40 text-sm">Use the search bar in the navigation to find teams, players, and matches.</p>
          </GlassCard>
        ) : (
          <div className="space-y-10">
            {results.teams.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-heading font-bold text-white/70 uppercase tracking-wider">Teams ({results.teams.length})</h2>
                  <Link to="/teams" className="text-[10px] text-fifa-blue hover:underline">View All</Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {results.teams.slice(0, 6).map((team, i) => (
                    <TeamCard key={team.id} team={team} index={i} />
                  ))}
                </div>
              </section>
            )}

            {results.players.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-heading font-bold text-white/70 uppercase tracking-wider">Players ({results.players.length})</h2>
                  <Link to="/players" className="text-[10px] text-fifa-blue hover:underline">View All</Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {results.players.slice(0, 5).map((player, i) => (
                    <PlayerCard key={player.id} player={player} index={i} />
                  ))}
                </div>
              </section>
            )}

            {results.matches.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-heading font-bold text-white/70 uppercase tracking-wider">Matches ({results.matches.length})</h2>
                  <Link to="/matches" className="text-[10px] text-fifa-blue hover:underline">View All</Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {results.matches.slice(0, 6).map((match, i) => (
                    <MatchCard key={match.id} match={match} index={i} />
                  ))}
                </div>
              </section>
            )}

            {total === 0 && (
              <GlassCard className="p-8 text-center">
                <p className="text-white/40 text-sm">No results found for "{query}". Try a different search term.</p>
              </GlassCard>
            )}
          </div>
        )}
      </div>
    </PageTransition>
  )
}
