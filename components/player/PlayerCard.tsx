import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { Player } from '@/types'
import { GlassCard } from '@/components/ui/GlassCard'
import { FavoriteButton } from '@/components/ui/FavoriteButton'

interface PlayerCardProps {
  player: Player
  index?: number
}

export function PlayerCard({ player, index = 0 }: PlayerCardProps) {
  const initials = player.name.split(' ').map(n => n[0]).join('').slice(0, 2)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
    >
      <Link to={`/players/${player.id}`} className="block group">
        <GlassCard className="p-4 text-center relative" hover>
          <div className="absolute top-2 right-2">
            <FavoriteButton id={`player-${player.id}`} />
          </div>
          <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-3 rounded-full bg-gradient-to-br from-fifa-blue/20 to-fifa-green/20 flex items-center justify-center">
            <span className="text-lg md:text-xl font-heading font-bold text-gradient">{initials}</span>
          </div>
          <h3 className="text-sm font-bold text-white group-hover:text-fifa-blue transition-colors truncate">
            {player.name}
          </h3>
          <div className="mt-1 flex items-center justify-center gap-2">
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-white/50 font-mono">{player.position}</span>
            <span className="text-[10px] text-white/30">#{player.number}</span>
          </div>
          <div className="mt-2 flex items-center justify-center gap-3 text-[10px] text-white/40">
            <span>⚽ {player.goals}</span>
            <span>🎯 {player.assists}</span>
          </div>
        </GlassCard>
      </Link>
    </motion.div>
  )
}
