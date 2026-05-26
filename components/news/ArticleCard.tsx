import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { NewsArticle } from '@/types'
import { GlassCard } from '@/components/ui/GlassCard'
import { format, parseISO } from 'date-fns'

interface ArticleCardProps {
  article: NewsArticle
  featured?: boolean
  index?: number
}

export function ArticleCard({ article, featured = false, index = 0 }: ArticleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/news/${article.id}`} className="block group">
        <GlassCard className={`overflow-hidden ${featured ? 'md:col-span-2 md:row-span-2' : ''}`} hover>
          <div className="relative h-32 md:h-36 bg-gradient-to-br from-fifa-blue/10 to-fifa-green/10 flex items-center justify-center">
            <div className="text-3xl opacity-20 group-hover:opacity-30 transition-opacity">📰</div>
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/60 to-transparent" />
            {article.trending && (
              <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-[8px] font-bold border border-red-500/30">
                Trending
              </div>
            )}
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/50 uppercase tracking-wider">
                {article.category.replace('_', ' ')}
              </span>
              <span className="text-[10px] text-white/30">{format(parseISO(article.date), 'MMM d')}</span>
            </div>
            <h3 className={`font-bold text-white group-hover:text-fifa-blue transition-colors ${featured ? 'text-lg' : 'text-sm'}`}>
              {article.title}
            </h3>
            {featured && (
              <p className="mt-2 text-xs text-white/50 line-clamp-2">{article.excerpt}</p>
            )}
          </div>
        </GlassCard>
      </Link>
    </motion.div>
  )
}
