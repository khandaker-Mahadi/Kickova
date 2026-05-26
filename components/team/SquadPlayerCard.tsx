import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { Player } from '@/types'

interface SquadPlayerCardProps {
  player: Player
  index: number
}

export function SquadPlayerCard({ player, index }: SquadPlayerCardProps) {
  const initials = player.name.split(' ').map(n => n[0]).join('').slice(0, 2)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.02 }}
    >
      <Link
        to={`/players/${player.id}`}
        className="group block relative rounded-2xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-xl p-4 transition-all duration-300 hover:border-fifa-blue/30 hover:bg-white/[0.06] hover:shadow-[0_0_30px_rgba(0,212,255,0.1)] hover:scale-[1.02]"
      >
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-fifa-blue/15 to-fifa-green/10 flex items-center justify-center ring-1 ring-white/[0.06] group-hover:ring-fifa-blue/30 transition-all duration-300">
              <span className="text-base md:text-lg font-heading font-bold text-gradient">{initials}</span>
            </div>
            {player.role === 'starter' && (
              <div className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-fifa-green/20 border border-fifa-green/40 flex items-center justify-center">
                <span className="text-[8px] text-fifa-green">XI</span>
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-bold text-white truncate group-hover:text-fifa-blue transition-colors">
              {player.name}
            </h3>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.06] text-fifa-blue font-semibold tracking-wider">
                {player.position}
              </span>
              {player.number > 0 && (
                <span className="text-[10px] text-white/30 font-mono">#{player.number}</span>
              )}
              {player.age > 0 && (
                <span className="text-[10px] text-white/30">{player.age}</span>
              )}
              {player.role && (
                <span className={`text-[9px] px-1.5 py-0.25 rounded-full font-medium ${
                  player.role === 'starter'
                    ? 'bg-fifa-green/10 text-fifa-green'
                    : 'bg-white/[0.04] text-white/40'
                }`}>
                  {player.role === 'starter' ? 'Starter' : 'Sub'}
                </span>
              )}
            </div>
            {player.club && (
              <p className="text-[11px] text-white/40 mt-1 truncate">{player.club}</p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
