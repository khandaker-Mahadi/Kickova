import { cn } from '@/utils/cn'
import type { ReactNode } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  glow?: 'blue' | 'green' | 'gold' | 'none'
}

export function GlassCard({ children, className, hover = true, glow = 'none' }: GlassCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-xl',
        hover && 'transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.06]',
        glow === 'blue' && 'hover:shadow-[0_0_30px_rgba(0,212,255,0.12)]',
        glow === 'green' && 'hover:shadow-[0_0_30px_rgba(0,255,136,0.12)]',
        glow === 'gold' && 'hover:shadow-[0_0_30px_rgba(255,215,0,0.12)]',
        className
      )}
    >
      {children}
    </div>
  )
}
