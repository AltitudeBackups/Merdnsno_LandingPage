import React from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

/** Fine background lines that draw and drift as the page scrolls. */
export function ScrollLines() {
  const { scrollYProgress } = useScroll()
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 24 })
  const draw = useTransform(p, [0, 1], [0.15, 1])
  const shiftA = useTransform(p, [0, 1], [0, -260])
  const shiftB = useTransform(p, [0, 1], [0, 180])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.svg style={{ y: shiftA }} className="absolute -left-20 top-0 h-[140%] w-[70%]" viewBox="0 0 600 1200" fill="none">
        {[0, 1, 2].map((i) => (
          <motion.path
            key={i}
            d={`M ${-40 + i * 30} 0 C ${260 + i * 40} 220, ${-60 + i * 20} 520, ${300 + i * 30} 760 S ${80 + i * 30} 1100, ${420 + i * 30} 1200`}
            stroke="#1282a2"
            strokeOpacity={0.14 - i * 0.03}
            strokeWidth={1.2}
            style={{ pathLength: draw }}
          />
        ))}
      </motion.svg>
      <motion.svg style={{ y: shiftB }} className="absolute -right-24 top-[-20%] h-[140%] w-[60%]" viewBox="0 0 600 1200" fill="none">
        {[0, 1].map((i) => (
          <motion.path
            key={i}
            d={`M ${600 - i * 30} 0 C ${300 - i * 30} 260, ${640} 560, ${260 - i * 20} 820 S ${560} 1100, ${200} 1200`}
            stroke="#034078"
            strokeOpacity={0.1 - i * 0.03}
            strokeWidth={1.2}
            style={{ pathLength: draw }}
          />
        ))}
      </motion.svg>
    </div>
  )
}
