import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { matches, matchDays } from '@/data/matches'
import { groups } from '@/data/groups'
import { MatchCard } from '@/components/match/MatchCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PageTransition } from '@/components/layout/PageTransition'
import { cn } from '@/utils/cn'
import { format, parseISO } from 'date-fns'

export default function MatchSchedule() {
  const [activeDate, setActiveDate] = useState(matchDays[0])
  const [filterGroup, setFilterGroup] = useState('all')
  const [filterStage, setFilterStage] = useState('all')

  const filteredMatches = useMemo(() => {
    return matches.filter(m => {
      const matchDate = m.date.split('T')[0]
      if (activeDate && matchDate !== activeDate) return false
      if (filterGroup !== 'all' && m.group !== filterGroup) return false
      if (filterStage !== 'all' && m.round !== filterStage) return false
      return true
    })
  }, [activeDate, filterGroup, filterStage])

  return (
    <PageTransition>
      <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
        <SectionHeading subtitle="Complete tournament schedule">
          Match Schedule
        </SectionHeading>

        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <div className="flex gap-1 overflow-x-auto hide-scrollbar -mx-4 px-4 pb-2 md:pb-0 md:mx-0 md:px-0">
              {matchDays.map(day => (
                <button
                  key={day}
                  onClick={() => setActiveDate(day)}
                  className={cn(
                    'flex-shrink-0 px-4 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap',
                    activeDate === day
                      ? 'bg-fifa-blue/20 text-fifa-blue border border-fifa-blue/30'
                      : 'text-white/50 hover:text-white hover:bg-white/5 border border-transparent'
                  )}
                >
                  {format(parseISO(day), 'MMM d')}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <select
                value={filterGroup}
                onChange={e => setFilterGroup(e.target.value)}
                className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white/70 text-xs font-medium outline-none focus:border-fifa-blue/30 appearance-none cursor-pointer"
              >
                <option value="all">All Groups</option>
                {groups.map(g => (
                  <option key={g} value={g}>Group {g}</option>
                ))}
              </select>
              <select
                value={filterStage}
                onChange={e => setFilterStage(e.target.value)}
                className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white/70 text-xs font-medium outline-none focus:border-fifa-blue/30 appearance-none cursor-pointer"
              >
                <option value="all">All Stages</option>
                <option value="group">Group Stage</option>
                <option value="round_32">Round of 32</option>
                <option value="round_16">Round of 16</option>
                <option value="quarter">Quarter-Finals</option>
                <option value="semi">Semi-Finals</option>
                <option value="final">Final</option>
              </select>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeDate}-${filterGroup}-${filterStage}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filteredMatches.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                  {filteredMatches.map((match, i) => (
                    <MatchCard key={match.id} match={match} index={i} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="text-4xl mb-4">🏟️</div>
                  <p className="text-white/40 text-sm">No matches found for this date and filter combination.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  )
}
