import { useCountdown } from '@/hooks/useCountdown'

interface CountdownTimerProps {
  targetDate: string
  className?: string
}

export function CountdownTimer({ targetDate, className }: CountdownTimerProps) {
  const { days, hours, minutes, seconds, expired } = useCountdown(targetDate)

  if (expired) return null

  return (
    <div className={`flex items-center gap-1 text-xs font-mono ${className || ''}`}>
      {days > 0 && <span className="text-white/70">{days}d</span>}
      <span className="text-white/70">{String(hours).padStart(2, '0')}h</span>
      <span className="text-white/70">{String(minutes).padStart(2, '0')}m</span>
      <span className="text-white/70">{String(seconds).padStart(2, '0')}s</span>
    </div>
  )
}
