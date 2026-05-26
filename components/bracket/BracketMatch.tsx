import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/cn'
import type { BracketNode } from '@/types'
import { format, parseISO } from 'date-fns'
import { useState } from 'react'

interface BracketMatchProps {
  match: BracketNode
  isWinnerPath?: boolean
  onClick?: () => void
}

export function BracketMatch({ match, isWinnerPath = false, onClick }: BracketMatchProps) {
  const [showPopup, setShowPopup] = useState(false)
  const hasTeams = match.homeTeam && match.awayTeam
  const isFinished = match.status === 'finished'
  const isLive = match.status === 'live'

  return (
    <div
      className="relative"
      onMouseEnter={() => setShowPopup(true)}
      onMouseLeave={() => setShowPopup(false)}
    >
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        onClick={onClick}
        className={cn(
          'relative w-44 md:w-52 rounded-xl border cursor-pointer transition-all duration-300',
          isWinnerPath
            ? 'border-fifa-gold/40 bg-fifa-gold/[0.05] shadow-[0_0_25px_rgba(255,215,0,0.12)]'
            : isLive
              ? 'border-red-500/30 bg-red-500/[0.03]'
              : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
        )}
        whileHover={{ scale: 1.03, y: -2 }}
      >
        {isWinnerPath && (
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-fifa-gold/20 text-fifa-gold text-[8px] font-bold whitespace-nowrap">
            Winner Path
          </div>
        )}
        {isLive && (
          <div className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-red-500 text-white text-[8px] font-bold">
            LIVE
          </div>
        )}

        {hasTeams ? (
          <>
            <div className={cn(
              'flex items-center gap-2 px-3 py-2 border-b border-white/[0.06]',
              isWinnerPath && 'border-fifa-gold/20'
            )}>
              <img src={match.homeTeam!.flagUrl} alt="" className="w-4 h-3 rounded object-cover" />
              <span className="flex-1 text-xs font-semibold text-white/80 truncate">{match.homeTeam!.shortName}</span>
              <span className={cn(
                'text-sm font-heading font-bold',
                isFinished && match.homeScore! > match.awayScore! ? 'text-fifa-green' : 'text-white/50'
              )}>
                {match.homeScore ?? '-'}
              </span>
            </div>
            <div className={cn(
              'flex items-center gap-2 px-3 py-2',
              isWinnerPath && 'bg-fifa-gold/[0.03]'
            )}>
              <img src={match.awayTeam!.flagUrl} alt="" className="w-4 h-3 rounded object-cover" />
              <span className="flex-1 text-xs font-semibold text-white/80 truncate">{match.awayTeam!.shortName}</span>
              <span className={cn(
                'text-sm font-heading font-bold',
                isFinished && match.awayScore! > match.homeScore! ? 'text-fifa-green' : 'text-white/50'
              )}>
                {match.awayScore ?? '-'}
              </span>
            </div>
            {match.date && (
              <div className="px-3 py-1 border-t border-white/[0.04]">
                <span className="text-[9px] text-white/30">{format(parseISO(match.date), 'MMM d, HH:mm')}</span>
              </div>
            )}
          </>
        ) : (
          <div className="px-3 py-4 text-center">
            <span className="text-[10px] text-white/30 font-medium">To Be Decided</span>
            {match.date && (
              <div className="mt-1 text-[9px] text-white/20">{format(parseISO(match.date), 'MMM d')}</div>
            )}
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {showPopup && hasTeams && match.date && (
          <motion.div
            initial={{ opacity: 0, y: -5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 w-48 glass rounded-xl p-3 shadow-xl"
          >
            <div className="text-center">
              <p className="text-[11px] font-semibold text-white/80">{match.roundName}</p>
              <p className="text-[9px] text-white/40 mt-1">{match.venue}</p>
              <p className="text-[9px] text-white/40">{format(parseISO(match.date), 'MMMM d, yyyy · HH:mm')}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
