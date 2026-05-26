import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { Team } from '@/types'
import { GlassCard } from '@/components/ui/GlassCard'
import { FavoriteButton } from '@/components/ui/FavoriteButton'

interface TeamCardProps {
  team: Team
  index?: number
}

export function TeamCard({ team, index = 0 }: TeamCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
    >
      <Link to={`/teams/${team.id}`} className="block group">
        <GlassCard className="p-4 md:p-5 text-center relative" glow="blue">
          <div className="absolute top-3 right-3">
            <FavoriteButton id={`team-${team.id}`} />
          </div>
          <div className="relative mb-3 flex items-center justify-center">
            <img
              src={team.flagUrl}
              alt={team.name}
              className="w-16 h-12 md:w-20 md:h-14 rounded-xl object-cover shadow-lg transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <h3 className="text-sm md:text-base font-bold text-white group-hover:text-fifa-blue transition-colors">
            {team.shortName}
          </h3>
          <div className="mt-1 flex items-center justify-center gap-2 text-[10px] text-white/40">
            <span className="bg-white/5 px-2 py-0.5 rounded-full">#{team.fifaRanking}</span>
            <span className="bg-white/5 px-2 py-0.5 rounded-full">Group {team.group}</span>
          </div>
          <p className="mt-2 text-[10px] text-white/30">{team.coach}</p>
        </GlassCard>
      </Link>
    </motion.div>
  )
}
