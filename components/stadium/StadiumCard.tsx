import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { Stadium } from '@/types'
import { GlassCard } from '@/components/ui/GlassCard'
import { FavoriteButton } from '@/components/ui/FavoriteButton'
import { HiMapPin, HiUsers } from 'react-icons/hi2'

interface StadiumCardProps {
  stadium: Stadium
  index?: number
}

export function StadiumCard({ stadium, index = 0 }: StadiumCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/stadiums/${stadium.id}`} className="block group">
        <GlassCard className="overflow-hidden relative" hover>
          <div className="absolute top-2 right-2 z-10">
            <FavoriteButton id={`stadium-${stadium.id}`} />
          </div>
          <div className="relative h-40 md:h-48 bg-gradient-to-br from-fifa-blue/10 to-fifa-green/10 flex items-center justify-center overflow-hidden">
            <div className="text-5xl opacity-20 group-hover:opacity-30 transition-opacity">🏟️</div>
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4">
              <h3 className="text-sm md:text-base font-heading font-bold text-white">{stadium.name}</h3>
            </div>
          </div>
          <div className="p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] text-white/50">
              <HiMapPin className="text-fifa-blue text-xs" />
              {stadium.city}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-white/50">
              <HiUsers className="text-fifa-blue text-xs" />
              {stadium.capacity.toLocaleString()} capacity
            </div>
            <div className="flex items-center gap-2 pt-1">
              <img
                src={`https://flagsapi.com/${stadium.countryCode}/flat/64.png`}
                alt={stadium.country}
                className="w-5 h-4 rounded object-cover"
              />
              <span className="text-[10px] text-white/40">{stadium.country}</span>
            </div>
          </div>
        </GlassCard>
      </Link>
    </motion.div>
  )
}
