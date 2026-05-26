import { HeroSection } from '@/components/home/HeroSection'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { MatchCard } from '@/components/match/MatchCard'
import { HorizontalScroll, HScrollCard } from '@/components/home/HorizontalScroll'
import { TournamentStats } from '@/components/home/TournamentStats'
import { GroupTable } from '@/components/standings/GroupTable'
import { matches } from '@/data/matches'
import { standings } from '@/data/standings'
import { teams } from '@/data/teams'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const finishedMatches = matches.filter(m => m.status === 'finished').slice(0, 6)
const upcomingMatches = matches.filter(m => m.status === 'scheduled').slice(0, 6)
const featuredTeams = teams.filter(t => ['arg', 'bra', 'fra', 'eng', 'esp', 'ger', 'por', 'ned'].includes(t.id))
const hostCountries = [
  { name: 'United States', code: 'US', stadiums: 11, flag: 'https://flagsapi.com/US/flat/64.png' },
  { name: 'Canada', code: 'CA', stadiums: 2, flag: 'https://flagsapi.com/CA/flat/64.png' },
  { name: 'Mexico', code: 'MX', stadiums: 3, flag: 'https://flagsapi.com/MX/flat/64.png' },
]

export default function Home() {
  return (
    <div>
      <HeroSection />

      <div className="max-w-7xl mx-auto px-4 pb-20 space-y-20 -mt-20 relative z-10">
        <section>
          <SectionHeading subtitle="Live and recent results">Today's Matches</SectionHeading>
          <HorizontalScroll>
            {finishedMatches.map((match, i) => (
              <HScrollCard key={match.id} className="w-[280px] md:w-[320px]">
                <MatchCard match={match} index={i} />
              </HScrollCard>
            ))}
          </HorizontalScroll>
        </section>

        <section>
          <SectionHeading subtitle="Next matches on the schedule">Upcoming Matches</SectionHeading>
          <HorizontalScroll>
            {upcomingMatches.map((match, i) => (
              <HScrollCard key={match.id} className="w-[280px] md:w-[320px]">
                <MatchCard match={match} index={i} />
              </HScrollCard>
            ))}
          </HorizontalScroll>
          <div className="mt-6 text-center">
            <Link
              to="/matches"
              className="inline-flex items-center gap-2 text-sm text-fifa-blue hover:text-fifa-cyan transition-colors font-medium"
            >
              View All Matches &rarr;
            </Link>
          </div>
        </section>

        <section>
          <SectionHeading subtitle="Tournament at a glance">Tournament Stats</SectionHeading>
          <TournamentStats />
        </section>

        <section>
          <SectionHeading subtitle="Group stage standings">Group Standings</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {standings.slice(0, 6).map((group, i) => (
              <GroupTable key={group.group} standings={group.standings} groupName={`Group ${group.group}`} index={i} />
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link to="/standings" className="text-sm text-fifa-blue hover:text-fifa-cyan transition-colors font-medium">
              View All Groups &rarr;
            </Link>
          </div>
        </section>

        <section>
          <SectionHeading subtitle="Top-ranked nations">Featured Teams</SectionHeading>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {featuredTeams.map((team, i) => (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <GlassCard className="p-4 md:p-5 text-center">
                  <img
                    src={team.flagUrl}
                    alt={team.name}
                    className="w-12 h-9 md:w-16 md:h-12 mx-auto mb-3 rounded-lg object-cover shadow-lg"
                  />
                  <h3 className="text-sm md:text-base font-bold text-white">{team.shortName}</h3>
                  <p className="text-[10px] text-white/40">FIFA #{team.fifaRanking}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading subtitle="Three nations, one tournament">Host Countries</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {hostCountries.map((country, i) => (
              <motion.div
                key={country.code}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-6 md:p-8 text-center" glow="blue">
                  <img
                    src={country.flag}
                    alt={country.name}
                    className="w-16 h-12 mx-auto mb-4 rounded-lg object-cover shadow-lg"
                  />
                  <h3 className="text-lg font-heading font-bold text-white mb-1">{country.name}</h3>
                  <p className="text-sm text-white/50">{country.stadiums} Stadiums</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
