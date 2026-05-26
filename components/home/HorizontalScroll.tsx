import { useRef } from 'react'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface HorizontalScrollProps {
  children: ReactNode
  className?: string
}

export function HorizontalScroll({ children, className = '' }: HorizontalScrollProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <div className={`relative ${className}`}>
      <div
        ref={scrollRef}
        className="flex gap-3 md:gap-4 overflow-x-auto pb-4 hide-scrollbar snap-x snap-mandatory"
        style={{ scrollBehavior: 'smooth' }}
      >
        {children}
      </div>
    </div>
  )
}

export function HScrollCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      className={`snap-start flex-shrink-0 ${className}`}
    >
      {children}
    </motion.div>
  )
}
