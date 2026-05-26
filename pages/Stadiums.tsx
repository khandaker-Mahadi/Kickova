import { useMemo, useState } from 'react'
import { stadiums } from '@/data/stadiums'
import { StadiumCard } from '@/components/stadium/StadiumCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PageTransition } from '@/components/layout/PageTransition'
import { cn } from '@/utils/cn'

const hostCountries = [
  { code: 'US', name: 'United States', color: 'from-blue-500/20 to-blue-500/5' },
  { code: 'CA', name: 'Canada', color: 'from-red-500/20 to-red-500/5' },
  { code: 'MX', name: 'Mexico', color: 'from-green-500/20 to-green-500/5' },
]

export default function StadiumsPage() {
  const [activeCountry, setActiveCountry] = useState('all')

  const filteredStadiums = useMemo(() => {
    if (activeCountry === 'all') return stadiums
    return stadiums.filter(s => s.countryCode === activeCountry)
  }, [activeCountry])

  return (
    <PageTransition>
      <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
        <SectionHeading subtitle="16 world-class venues across North America">
          Stadiums
        </SectionHeading>

        <div className="flex gap-2 mb-8 overflow-x-auto hide-scrollbar">
          <button
            onClick={() => setActiveCountry('all')}
            className={cn(
              'px-4 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap',
              activeCountry === 'all' ? 'bg-fifa-blue/20 text-fifa-blue border border-fifa-blue/30' : 'text-white/50 hover:text-white bg-white/5 border border-white/10'
            )}
          >
            All Stadiums
          </button>
          {hostCountries.map(c => (
            <button
              key={c.code}
              onClick={() => setActiveCountry(c.code)}
              className={cn(
                'px-4 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap flex items-center gap-2',
                activeCountry === c.code ? 'bg-fifa-blue/20 text-fifa-blue border border-fifa-blue/30' : 'text-white/50 hover:text-white bg-white/5 border border-white/10'
              )}
            >
              <img src={`https://flagsapi.com/${c.code}/flat/64.png`} alt="" className="w-4 h-3 rounded object-cover" />
              {c.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStadiums.map((stadium, i) => (
            <StadiumCard key={stadium.id} stadium={stadium} index={i} />
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {hostCountries.map((country) => {
            const count = stadiums.filter(s => s.countryCode === country.code).length
            return (
              <div
                key={country.code}
                className={cn(
                  'rounded-2xl p-6 border border-white/[0.06] bg-gradient-to-br text-center',
                  country.color
                )}
              >
                <img
                  src={`https://flagsapi.com/${country.code}/flat/64.png`}
                  alt={country.name}
                  className="w-12 h-9 mx-auto mb-3 rounded-lg object-cover shadow-lg"
                />
                <h3 className="text-sm font-heading font-bold text-white">{country.name}</h3>
                <p className="text-xs text-white/50 mt-1">{count} stadiums</p>
              </div>
            )
          })}
        </div>
      </div>
    </PageTransition>
  )
}
