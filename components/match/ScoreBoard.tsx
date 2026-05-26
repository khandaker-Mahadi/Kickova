import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import type { Team } from '@/types'

interface ScoreBoardProps {
  homeTeam?: Team
  awayTeam?: Team
  homeScore: number | null
  awayScore: number | null
  status: string
  stage: string
  venue: string
  date: string
}

export function ScoreBoard({ homeTeam, awayTeam, homeScore, awayScore, status, stage, venue }: ScoreBoardProps) {
  const isLive = status === 'live'
  const hasScore = homeScore !== null && awayScore !== null
  const hasTeams = homeTeam && awayTeam

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-6 md:p-10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,212,255,0.06),transparent_70%)]" />

      <div className="relative flex flex-col items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/40 uppercase tracking-wider">{stage}</span>
          {isLive && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-xs font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              LIVE
            </span>
          )}
        </div>

        {hasTeams ? (
          <div className="flex items-center justify-center gap-4 md:gap-10 w-full">
            <div className="flex flex-col items-center gap-3 flex-1">
              <img src={homeTeam!.flagUrl} alt={homeTeam!.name} className="w-12 h-9 md:w-16 md:h-12 rounded-lg object-cover shadow-lg" />
              <span className="text-sm md:text-lg font-bold text-white text-center">{homeTeam!.name}</span>
            </div>

            <div className="flex-shrink-0">
              {hasScore ? (
                <div className="flex items-center gap-3 md:gap-5">
                  <motion.span
                    key={homeScore}
                    initial={{ scale: 1.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={cn(
                      'text-5xl md:text-7xl font-heading font-black',
                      isLive ? 'text-fifa-green' : 'text-white'
                    )}
                  >
                    {homeScore}
                  </motion.span>
                  <span className="text-3xl md:text-5xl text-white/20 font-thin">-</span>
                  <motion.span
                    key={awayScore}
                    initial={{ scale: 1.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={cn(
                      'text-5xl md:text-7xl font-heading font-black',
                      isLive ? 'text-fifa-green' : 'text-white'
                    )}
                  >
                    {awayScore}
                  </motion.span>
                </div>
              ) : (
                <div className="text-center">
                  <div className="text-3xl md:text-5xl font-heading font-bold text-white/30">VS</div>
                  <div className="text-xs text-white/30 mt-1">Upcoming</div>
                </div>
              )}
            </div>

            <div className="flex flex-col items-center gap-3 flex-1">
              <img src={awayTeam!.flagUrl} alt={awayTeam!.name} className="w-12 h-9 md:w-16 md:h-12 rounded-lg object-cover shadow-lg" />
              <span className="text-sm md:text-lg font-bold text-white text-center">{awayTeam!.name}</span>
            </div>
          </div>
        ) : (
          <div className="py-8 text-center">
            <div className="text-3xl md:text-5xl font-heading font-bold text-white/30">TBD</div>
            <div className="text-xs text-white/30 mt-2">Knockout stage match</div>
          </div>
        )}

        <div className="flex items-center gap-3 text-white/40 text-xs md:text-sm">
          <span>{venue}</span>
        </div>
      </div>
    </div>
  )
}
