import { cn } from '@/utils/cn'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div className={cn(
      'rounded-xl bg-white/[0.04] shimmer',
      className
    )} />
  )
}
