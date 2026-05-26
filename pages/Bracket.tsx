import { PageTransition } from '@/components/layout/PageTransition'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { BracketView } from '@/components/bracket/BracketView'

export default function BracketPage() {
  return (
    <PageTransition>
      <div className="pt-24 pb-20">
        <div className="px-4 max-w-7xl mx-auto mb-8">
          <SectionHeading subtitle="Knockout stage progression">
            Tournament Bracket
          </SectionHeading>
        </div>

        <div className="bg-grid">
          <div className="py-6 md:py-10">
            <BracketView />
          </div>
        </div>

        <div className="px-4 max-w-7xl mx-auto mt-8">
          <div className="p-4 md:p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-center">
              {[
                { round: 'Round of 32', teams: 32, desc: '32 teams compete' },
                { round: 'Round of 16', teams: 16, desc: '16 advance' },
                { round: 'Quarter-Finals', teams: 8, desc: '8 remain' },
                { round: 'Semi-Finals', teams: 4, desc: '4 battle' },
                { round: 'Final', teams: 2, desc: 'Champion crowned' },
              ].map((stage, i) => (
                <div key={stage.round} className="relative">
                  <div className="text-xs font-heading font-bold text-white/60 mb-1">{stage.round}</div>
                  <div className="text-2xl font-heading font-black text-gradient">{stage.teams}</div>
                  <div className="text-[10px] text-white/30">{stage.desc}</div>
                  {i < 4 && (
                    <div className="hidden md:block absolute -right-2 top-1/2 -translate-y-1/2 text-white/10 text-lg">&rarr;</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
