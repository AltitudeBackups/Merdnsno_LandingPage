import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type Props = {
  children: React.ReactNode
  className?: string
  delay?: number
  from?: 'up' | 'left' | 'right' | 'scale'
}

const OFFSETS = {
  up: { y: 28 },
  left: { x: -36 },
  right: { x: 36 },
  scale: { scale: 0.96 },
}

/** Entrance animation the first time something scrolls into view. */
export function Reveal({ children, className, delay = 0, from = 'up' }: Props) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, ...OFFSETS[from] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.28, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  )
}
