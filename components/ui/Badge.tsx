import { cn } from '@/utils/cn'

interface BadgeProps {
  children: string
  variant?: 'live' | 'finished' | 'upcoming' | 'default'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    live: 'bg-red-500/20 text-red-400 border-red-500/30 animate-pulse',
    finished: 'bg-white/10 text-white/70 border-white/10',
    upcoming: 'bg-fifa-blue/10 text-fifa-blue border-fifa-blue/20',
    default: 'bg-white/5 text-white/60 border-white/10',
  }

  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
      variants[variant],
      className
    )}>
      {variant === 'live' && <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5 animate-pulse" />}
      {children}
    </span>
  )
}
