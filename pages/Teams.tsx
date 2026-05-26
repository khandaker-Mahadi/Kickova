import { useState, useMemo } from 'react'
import { teams } from '@/data/teams'
import { groups } from '@/data/groups'
import { TeamCard } from '@/components/team/TeamCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PageTransition } from '@/components/layout/PageTransition'
import { cn } from '@/utils/cn'

export default function Teams() {
  const [search, setSearch] = useState('')
  const [filterGroup, setFilterGroup] = useState('all')

  const filteredTeams = useMemo(() => {
    return teams.filter(team => {
      const matchesSearch = team.name.toLowerCase().includes(search.toLowerCase()) ||
        team.shortName.toLowerCase().includes(search.toLowerCase())
      const matchesGroup = filterGroup === 'all' || team.group === filterGroup
      return matchesSearch && matchesGroup
    })
  }, [search, filterGroup])

  return (
    <PageTransition>
      <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
        <SectionHeading subtitle="All 48 participating nations">
          Teams
        </SectionHeading>

        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search teams..."
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-fifa-blue/30 focus:bg-white/10 transition-all placeholder:text-white/30"
          />
          <div className="flex gap-2 overflow-x-auto hide-scrollbar">
            <button
              onClick={() => setFilterGroup('all')}
              className={cn(
                'px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all',
                filterGroup === 'all' ? 'bg-fifa-blue/20 text-fifa-blue border border-fifa-blue/30' : 'text-white/50 hover:text-white bg-white/5 border border-white/10'
              )}
            >
              All
            </button>
            {groups.map(g => (
              <button
                key={g}
                onClick={() => setFilterGroup(g)}
                className={cn(
                  'px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all',
                  filterGroup === g ? 'bg-fifa-blue/20 text-fifa-blue border border-fifa-blue/30' : 'text-white/50 hover:text-white bg-white/5 border border-white/10'
                )}
              >
                Group {g}
              </button>
            ))}
          </div>
        </div>

        {filteredTeams.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
            {filteredTeams.map((team, i) => (
              <TeamCard key={team.id} team={team} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-white/40 text-sm">No teams found matching your search.</p>
          </div>
        )}
      </div>
    </PageTransition>
  )
}
