import { cn } from '@/utils/cn'
import { format } from 'date-fns'
import { HiClock, HiMapPin } from 'react-icons/hi2'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Match } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { FavoriteButton } from '@/components/ui/FavoriteButton'
import { useCountdown } from '@/hooks/useCountdown'

interface MatchCardProps {
  match: Match
  index?: number
}

export function MatchCard({ match, index = 0 }: MatchCardProps) {
  const isLive = match.status === 'live'
  const isFinished = match.status === 'finished'
  const countdown = useCountdown(match.date)
  const hasTeams = match.homeTeam && match.awayTeam

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/match/${match.id}`} className="block group">
        <div className={cn(
          'relative rounded-2xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-xl p-4 md:p-5',
          'transition-all duration-300',
          'hover:border-fifa-blue/20 hover:bg-white/[0.06]',
          isLive && 'border-red-500/20 hover:border-red-500/30',
          isLive && 'shadow-[0_0_30px_rgba(255,0,0,0.05)]'
        )}>
          {isLive && (
            <div className="absolute -top-2 -right-2">
              <div className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                LIVE
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-3">
            <Badge variant={isLive ? 'live' : isFinished ? 'finished' : 'upcoming'}>
              {`${match.stage}${match.group ? ` · ${match.group}` : ''}`}
            </Badge>
            <div className="flex items-center gap-2">
              <FavoriteButton id={match.id} />
              <span className="text-white/30 text-xs">
                {format(new Date(match.date), 'MMM d')}
              </span>
            </div>
          </div>

          {hasTeams ? (
            <>
              <div className="flex items-center gap-3 md:gap-4">
                <div className="flex flex-col items-center gap-1.5 flex-1 min-w-0">
                  <img
                    src={match.homeTeam!.flagUrl}
                    alt={match.homeTeam!.name}
                    className="w-8 h-6 md:w-10 md:h-7 rounded object-cover shadow-lg"
                  />
                  <span className="text-xs md:text-sm font-semibold text-white/90 truncate max-w-full">
                    {match.homeTeam!.shortName}
                  </span>
                </div>

                <div className="flex-shrink-0 text-center">
                  {isFinished || (isLive && match.homeScore !== null) ? (
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        'text-2xl md:text-3xl font-heading font-bold',
                        isLive && 'text-fifa-green'
                      )}>
                        {match.homeScore}
                      </span>
                      <span className="text-white/30 text-sm">-</span>
                      <span className={cn(
                        'text-2xl md:text-3xl font-heading font-bold',
                        isLive && 'text-fifa-green'
                      )}>
                        {match.awayScore}
                      </span>
                    </div>
                  ) : (
                    <div className="text-center">
                      <div className="text-xl md:text-2xl font-heading font-bold text-white/50">
                        {format(new Date(match.date), 'HH:mm')}
                      </div>
                      <div className="text-[10px] text-white/30">VS</div>
                    </div>
                  )}
                  {isLive && match.homeScore !== null && (
                    <div className="text-[10px] text-red-400 font-semibold mt-0.5">LIVE</div>
                  )}
                </div>

                <div className="flex flex-col items-center gap-1.5 flex-1 min-w-0">
                  <img
                    src={match.awayTeam!.flagUrl}
                    alt={match.awayTeam!.name}
                    className="w-8 h-6 md:w-10 md:h-7 rounded object-cover shadow-lg"
                  />
                  <span className="text-xs md:text-sm font-semibold text-white/90 truncate max-w-full">
                    {match.awayTeam!.shortName}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3 mt-3 text-white/30 text-[10px]">
                <span className="flex items-center gap-1">
                  <HiMapPin className="text-xs" />
                  {match.venue}
                </span>
                <span className="flex items-center gap-1">
                  <HiClock className="text-xs" />
                  {format(new Date(match.date), 'HH:mm')}
                </span>
              </div>
            </>
          ) : (
            <div className="py-6 text-center">
              <div className="text-sm text-white/40">TBD · Knockout Stage</div>
              <div className="text-xs text-white/30 mt-1">{format(new Date(match.date), 'MMM d, HH:mm')}</div>
              <div className="text-[10px] text-white/20 mt-1">{match.venue}</div>
            </div>
          )}

          {!isFinished && !isLive && match.status === 'scheduled' && !countdown.expired && hasTeams && (
            <div className="mt-2 flex items-center justify-center gap-2 text-[10px] text-fifa-blue">
              <span className="w-1 h-1 rounded-full bg-fifa-blue" />
              {countdown.days > 0 && <span>{countdown.days}d</span>}
              <span>{countdown.hours}h</span>
              <span>{countdown.minutes}m</span>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
