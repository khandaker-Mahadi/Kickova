import { cn } from '@/utils/cn'
import { useAnimatedInView } from '@/hooks/useAnimatedInView'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface SectionHeadingProps {
  children: ReactNode
  subtitle?: string
  className?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ children, subtitle, className, align = 'left' }: SectionHeadingProps) {
  const { ref, isInView } = useAnimatedInView()

  return (
    <div ref={ref} className={cn(
      'mb-8',
      align === 'center' && 'text-center',
      className
    )}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-2xl md:text-3xl font-heading font-bold text-white"
      >
        {children}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-2 text-white/50 text-sm md:text-base"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
