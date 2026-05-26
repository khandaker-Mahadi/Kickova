import { useState, useMemo } from 'react'
import { players } from '@/data/players'
import { teams } from '@/data/teams'
import { PlayerCard } from '@/components/player/PlayerCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PageTransition } from '@/components/layout/PageTransition'
import { cn } from '@/utils/cn'

const positions = ['all', 'GK', 'DF', 'MF', 'FW'] as const

export default function Players() {
  const [search, setSearch] = useState('')
  const [filterPos, setFilterPos] = useState<string>('all')
  const [filterTeam, setFilterTeam] = useState<string>('all')

  const filteredPlayers = useMemo(() => {
    return players.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
      const matchesPos = filterPos === 'all' || p.position === filterPos
      const matchesTeam = filterTeam === 'all' || p.teamId === filterTeam
      return matchesSearch && matchesPos && matchesTeam
    })
  }, [search, filterPos, filterTeam])

  return (
    <PageTransition>
      <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
        <SectionHeading subtitle="Star players of the tournament">
          Players
        </SectionHeading>

        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search players..."
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-fifa-blue/30 focus:bg-white/10 transition-all placeholder:text-white/30"
          />
          <select
            value={filterTeam}
            onChange={e => setFilterTeam(e.target.value)}
            className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 text-xs outline-none focus:border-fifa-blue/30 appearance-none cursor-pointer"
          >
            <option value="all">All Teams</option>
            {teams.map(t => (
              <option key={t.id} value={t.id}>{t.shortName}</option>
            ))}
          </select>
        </div>

        <div className="flex gap-2 mb-8 overflow-x-auto hide-scrollbar">
          {positions.map(pos => (
            <button
              key={pos}
              onClick={() => setFilterPos(pos)}
              className={cn(
                'px-4 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap',
                filterPos === pos ? 'bg-fifa-blue/20 text-fifa-blue border border-fifa-blue/30' : 'text-white/50 hover:text-white bg-white/5 border border-white/10'
              )}
            >
              {pos === 'all' ? 'All Positions' : pos === 'GK' ? 'Goalkeepers' : pos === 'DF' ? 'Defenders' : pos === 'MF' ? 'Midfielders' : 'Forwards'}
            </button>
          ))}
        </div>

        {filteredPlayers.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
            {filteredPlayers.map((p, i) => (
              <PlayerCard key={p.id} player={p} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-white/40 text-sm">No players found matching your filters.</p>
          </div>
        )}
      </div>
    </PageTransition>
  )
}
