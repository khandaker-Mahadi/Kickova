import { motion } from 'framer-motion'
import { standings } from '@/data/standings'
import { GroupTable } from '@/components/standings/GroupTable'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PageTransition } from '@/components/layout/PageTransition'
import { Link } from 'react-router-dom'

export default function Standings() {
  return (
    <PageTransition>
      <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <SectionHeading subtitle="Group stage standings">
            Standings
          </SectionHeading>
          <Link
            to="/bracket"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-xs font-medium text-white/60 hover:text-white hover:border-white/20 transition-all"
          >
            View Bracket &rarr;
          </Link>
        </div>

        <div className="space-y-6">
          {standings.map((group, i) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GroupTable standings={group.standings} groupName={`Group ${group.group}`} index={i} />
            </motion.div>
          ))}
        </div>

        <div className="mt-8 p-4 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
          <div className="flex items-center gap-4 text-xs text-white/40">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-fifa-green/50" />
              Top 2 qualify
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-fifa-blue/50" />
              Third place
            </span>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
