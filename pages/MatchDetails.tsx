import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { matchesMap } from '@/data/matches'
import { stadiumsMap } from '@/data/stadiums'
import { ScoreBoard } from '@/components/match/ScoreBoard'
import { PageTransition } from '@/components/layout/PageTransition'
import { GlassCard } from '@/components/ui/GlassCard'
import { cn } from '@/utils/cn'
import { format, parseISO } from 'date-fns'
import { FormationView } from '@/components/match/FormationView'
import { HeadToHead } from '@/components/match/HeadToHead'
import { MatchStatsDisplay } from '@/components/match/MatchStats'

export default function MatchDetails() {
  const { id } = useParams<{ id: string }>()
  const match = matchesMap.get(id || '')

  if (!match) {
    return (
      <PageTransition>
        <div className="pt-24 pb-20 px-4 text-center">
          <h1 className="text-2xl font-heading font-bold text-white mb-2">Match Not Found</h1>
          <Link to="/matches" className="text-fifa-blue hover:underline text-sm">Back to Matches</Link>
        </div>
      </PageTransition>
    )
  }

  const stadium = stadiumsMap.get(match.stadiumId)
  const isLive = match.status === 'live'
  const isFinished = match.status === 'finished'

  return (
    <PageTransition>
      <div className="pt-24 pb-20 px-4 max-w-5xl mx-auto">
        <Link to="/matches" className="inline-flex items-center gap-1 text-xs text-white/40 hover:text-white mb-6 transition-colors">
          &larr; Back to Matches
        </Link>

        <ScoreBoard
          homeTeam={match.homeTeam}
          awayTeam={match.awayTeam}
          homeScore={match.homeScore}
          awayScore={match.awayScore}
          status={match.status}
          stage={match.stage}
          venue={match.venue}
          date={match.date}
        />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <GlassCard className="p-4 md:col-span-1">
            <div className="text-center">
              <h3 className="text-xs text-white/40 uppercase tracking-wider mb-1 font-medium">Match Info</h3>
              <div className="space-y-2">
                <div className="text-sm text-white/70">
                  <span className="text-white/40">Venue: </span>
                  {match.venue}
                </div>
                <div className="text-sm text-white/70">
                  <span className="text-white/40">Date: </span>
                  {format(parseISO(match.date), 'MMMM d, yyyy')}
                </div>
                <div className="text-sm text-white/70">
                  <span className="text-white/40">Time: </span>
                  {format(parseISO(match.date), 'HH:mm')}
                </div>
                {stadium && (
                  <div className="text-sm text-white/70">
                    <span className="text-white/40">Capacity: </span>
                    {stadium.capacity.toLocaleString()}
                  </div>
                )}
              </div>
            </div>
          </GlassCard>

          {match.events.length > 0 && (
            <GlassCard className="p-4 md:col-span-2">
              <h3 className="text-xs text-white/40 uppercase tracking-wider mb-3 font-medium">Match Events</h3>
              <div className="space-y-2">
                {match.events
                  .sort((a, b) => a.minute - b.minute)
                  .map((event, i) => {
                    const isHome = match.homeTeam && event.teamId === match.homeTeam.id
                    return (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-center gap-3 text-sm"
                      >
                        <span className="text-white/40 font-mono text-xs w-8 text-right">{event.minute}&apos;</span>
                        <span className={cn(
                          'w-5 h-5 rounded-full flex items-center justify-center text-[10px]',
                          event.type === 'goal' ? 'bg-fifa-green/20 text-fifa-green' :
                          event.type === 'yellow_card' ? 'bg-yellow-500/20 text-yellow-400' :
                          event.type === 'red_card' ? 'bg-red-500/20 text-red-400' :
                          'bg-white/10 text-white/50'
                        )}>
                          {event.type === 'goal' ? '⚽' :
                           event.type === 'yellow_card' ? 'YC' :
                           event.type === 'red_card' ? 'RC' : '🔄'}
                        </span>
                        <span className={cn(
                          'font-medium',
                          isHome ? 'text-white/90' : 'text-white/70'
                        )}>
                          {event.playerName}
                        </span>
                      </motion.div>
                    )
                  })}
              </div>
            </GlassCard>
          )}
        </div>

        {match.stats && (isFinished || isLive) && (
          <GlassCard className="p-4 md:p-6 mt-6">
            <h3 className="text-xs text-white/40 uppercase tracking-wider mb-4 font-medium">Match Statistics</h3>
            <MatchStatsDisplay stats={match.stats} />
          </GlassCard>
        )}

        {match.homeLineup && match.awayLineup && match.homeTeam && match.awayTeam && (
          <div className="mt-6">
            <h3 className="text-xs text-white/40 uppercase tracking-wider mb-4 font-medium">Lineups</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <img src={match.homeTeam.flagUrl} alt="" className="w-5 h-4 rounded object-cover" />
                  <span className="text-sm font-semibold text-white/70">{match.homeTeam.shortName}</span>
                  <span className="text-[10px] text-white/30 ml-auto">{match.homeFormation || '4-3-3'}</span>
                </div>
                <FormationView formation={match.homeFormation} players={match.homeLineup} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <img src={match.awayTeam.flagUrl} alt="" className="w-5 h-4 rounded object-cover" />
                  <span className="text-sm font-semibold text-white/70">{match.awayTeam.shortName}</span>
                  <span className="text-[10px] text-white/30 ml-auto">{match.awayFormation || '4-4-2'}</span>
                </div>
                <FormationView formation={match.awayFormation} players={match.awayLineup} />
              </div>
            </div>
          </div>
        )}

        {match.homeTeam && match.awayTeam && (
          <GlassCard className="p-4 md:p-6 mt-6">
            <HeadToHead team1={match.homeTeam} team2={match.awayTeam} events={match.events} />
          </GlassCard>
        )}

        {!match.stats && !match.homeLineup && (isFinished || isLive) && (
          <GlassCard className="p-6 mt-6 text-center">
            <p className="text-sm text-white/40">
              Detailed statistics and lineups will be available soon.
            </p>
          </GlassCard>
        )}
      </div>
    </PageTransition>
  )
}
