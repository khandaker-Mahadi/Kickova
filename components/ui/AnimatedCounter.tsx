import { useEffect, useState, useRef } from 'react'
import { cn } from '@/utils/cn'

interface AnimatedCounterProps {
  end: number
  duration?: number
  suffix?: string
  className?: string
  label?: string
}

export function AnimatedCounter({ end, duration = 2000, suffix = '', className, label }: AnimatedCounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const counted = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || counted.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          const startTime = Date.now()
          const animate = () => {
            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * end))
            if (progress < 1) requestAnimationFrame(animate)
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [end, duration])

  return (
    <div ref={ref} className={cn('text-center', className)}>
      <div className="text-3xl md:text-4xl font-heading font-bold text-gradient">
        {count}{suffix}
      </div>
      {label && <div className="text-sm text-white/50 mt-1">{label}</div>}
    </div>
  )
}
