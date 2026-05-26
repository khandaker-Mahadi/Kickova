import { useState, useMemo } from 'react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PageTransition } from '@/components/layout/PageTransition'
import { GlassCard } from '@/components/ui/GlassCard'
import { cn } from '@/utils/cn'

const newsArticles = [
  { id: 'n1', title: 'Messi Confirms This Will Be His Final World Cup', excerpt: 'The Argentine captain has stated that the 2026 tournament will be his last chance at World Cup glory.', category: 'news', date: '2026-05-20', trending: true },
  { id: 'n2', title: 'Brazil vs Spain: Group B Clash Preview', excerpt: 'Two of the tournament favorites meet in what promises to be an electrifying group stage encounter.', category: 'match_preview', date: '2026-05-18', trending: true },
  { id: 'n3', title: 'Mbappé Fit and Ready for Opening Match', excerpt: 'France\'s star forward has fully recovered from his minor knock and is expected to start.', category: 'injury', date: '2026-05-22', trending: false },
  { id: 'n4', title: 'Canada Names Strongest-Ever World Cup Squad', excerpt: 'The host nation has announced a 26-man squad featuring Davies, David, and Eustaquio.', category: 'news', date: '2026-05-15', trending: false },
  { id: 'n5', title: 'USMNT Prepares for Group F Showdown', excerpt: 'Pochettino\'s squad looks to make a deep run on home soil for the first time since 1994.', category: 'match_preview', date: '2026-05-19', trending: false },
  { id: 'n6', title: 'World Cup Trophy Tour Begins in Mexico City', excerpt: 'The iconic golden trophy begins its journey across host cities before the tournament kickoff.', category: 'news', date: '2026-05-10', trending: true },
]

const categories = [
  { label: 'All', value: 'all' },
  { label: 'News', value: 'news' },
  { label: 'Match Previews', value: 'match_preview' },
  { label: 'Injury Updates', value: 'injury' },
]

export default function News() {
  const [category, setCategory] = useState('all')

  const filtered = useMemo(() => {
    if (category === 'all') return newsArticles
    return newsArticles.filter(a => a.category === category)
  }, [category])

  return (
    <PageTransition>
      <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto">
        <SectionHeading subtitle="Latest tournament updates">
          News
        </SectionHeading>

        <div className="flex gap-2 mb-8 overflow-x-auto hide-scrollbar">
          {categories.map(c => (
            <button
              key={c.value}
              onClick={() => setCategory(c.value)}
              className={cn(
                'px-4 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap',
                category === c.value ? 'bg-fifa-blue/20 text-fifa-blue border border-fifa-blue/30' : 'text-white/50 hover:text-white bg-white/5 border border-white/10'
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.length > 0 ? filtered.map((article) => (
            <GlassCard key={article.id} className="p-5" hover>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fifa-blue/20 to-fifa-green/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">📰</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-white/50 uppercase tracking-wider">
                      {article.category.replace('_', ' ')}
                    </span>
                    {article.trending && <span className="text-[10px] text-red-400 font-bold">Trending</span>}
                    <span className="text-[10px] text-white/30 ml-auto">{article.date}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">{article.title}</h3>
                  <p className="text-xs text-white/50 line-clamp-2">{article.excerpt}</p>
                </div>
              </div>
            </GlassCard>
          )) : (
            <div className="col-span-2 text-center py-16">
              <p className="text-white/40 text-sm">No articles found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  )
}
