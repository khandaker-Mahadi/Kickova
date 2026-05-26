import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Player } from '@/types'
import { SquadPlayerCard } from './SquadPlayerCard'
import { cn } from '@/utils/cn'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Skeleton } from '@/components/ui/Skeleton'

const positionGroups = ['GK', 'DF', 'MF', 'FW'] as const
type PositionCode = (typeof positionGroups)[number]
const positionLabels: Record<PositionCode, string> = {
  GK: 'Goalkeepers',
  DF: 'Defenders',
  MF: 'Midfielders',
  FW: 'Forwards',
}

interface TeamSquadProps {
  players: Player[]
  isLoading?: boolean
}

function SquadSkeleton() {
  return (
    <div className="space-y-8">
      {[1, 2, 3, 4].map((group) => (
        <div key={group}>
          <Skeleton className="h-4 w-28 mb-3" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[1, 2, 3].map((card) => (
              <div key={card} className="flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4">
                <Skeleton className="w-14 h-14 rounded-full shrink-0" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export function TeamSquad({ players, isLoading }: TeamSquadProps) {
  const [search, setSearch] = useState('')
  const [filterPos, setFilterPos] = useState<PositionCode | 'all'>('all')

  const filteredPlayers = useMemo(() => {
    const q = search.toLowerCase().trim()
    return players.filter(p => {
      const matchSearch = !q || p.name.toLowerCase().includes(q) || p.position.toLowerCase().includes(q) || p.club.toLowerCase().includes(q)
      const matchPos = filterPos === 'all' || p.position === filterPos
      return matchSearch && matchPos
    })
  }, [players, search, filterPos])

  const groupedPlayers = useMemo(() => {
    const groups: Record<string, Player[]> = { GK: [], DF: [], MF: [], FW: [] }
    for (const p of filteredPlayers) {
      if (groups[p.position]) groups[p.position].push(p)
    }
    return groups
  }, [filteredPlayers])

  const hasPlayers = filteredPlayers.length > 0

  return (
    <div>
      <SectionHeading subtitle="Full squad roster for the tournament">
        Team Squad
      </SectionHeading>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, position, or club..."
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-fifa-blue/30 focus:bg-white/10 transition-all placeholder:text-white/25"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white text-xs"
            >
              &times;
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto hide-scrollbar">
        <button
          onClick={() => setFilterPos('all')}
          className={cn(
            'px-3.5 py-1.5 rounded-lg text-[11px] font-medium transition-all whitespace-nowrap',
            filterPos === 'all'
              ? 'bg-fifa-blue/20 text-fifa-blue border border-fifa-blue/30'
              : 'text-white/50 hover:text-white bg-white/5 border border-white/10'
          )}
        >
          All ({players.length})
        </button>
        {positionGroups.map(pos => (
          <button
            key={pos}
            onClick={() => setFilterPos(pos)}
            className={cn(
              'px-3.5 py-1.5 rounded-lg text-[11px] font-medium transition-all whitespace-nowrap',
              filterPos === pos
                ? 'bg-fifa-blue/20 text-fifa-blue border border-fifa-blue/30'
                : 'text-white/50 hover:text-white bg-white/5 border border-white/10'
            )}
          >
            {positionLabels[pos]} ({players.filter(p => p.position === pos).length})
          </button>
        ))}
      </div>

      {isLoading ? (
        <SquadSkeleton />
      ) : hasPlayers ? (
        <div className="space-y-8">
          {positionGroups.map(pos => {
            const group = groupedPlayers[pos]
            if (!group || group.length === 0) return null
            return (
              <div key={pos}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-bold font-heading uppercase tracking-[0.15em] text-white/40">{positionLabels[pos]}</span>
                  <div className="h-px flex-1 bg-gradient-to-r from-white/[0.06] to-transparent" />
                  <span className="text-[10px] text-white/20 font-mono">{group.length}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <AnimatePresence mode="popLayout">
                    {group.map((player, idx) => (
                      <SquadPlayerCard key={player.id} player={player} index={idx} />
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <p className="text-white/40 text-sm">No players match your search.</p>
        </motion.div>
      )}
    </div>
  )
}
