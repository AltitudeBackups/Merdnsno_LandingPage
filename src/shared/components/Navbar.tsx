import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

import { Logo } from './Logo'
import { TagButton } from './TagButton'
import { NAV_ITEMS, NavTarget } from '../site'

type Props = {
  active: string
  onNav: (target: NavTarget) => void
  onCta: () => void
}

/**
 * A floating dock rather than a line bar: the logo sits as its own tab,
 * links live in a capsule with a sliding active pill, the CTA is a round chip.
 */
export function Navbar({ active, onNav, onCta }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (t: NavTarget) => {
    setOpen(false)
    onNav(t)
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <button
            onClick={() => go({ page: 'home', section: 'home' })}
            className={`pointer-events-auto rounded-2xl px-3 py-2 transition-[background-color,box-shadow] duration-200 ${
              scrolled ? 'bg-paper/90 shadow-[0_6px_24px_-12px_rgba(3,64,120,0.35)] backdrop-blur-md' : ''
            }`}
            aria-label="Merdnsno home"
          >
            <Logo />
          </button>

          <nav
            className={`pointer-events-auto hidden items-center gap-1 rounded-full border p-1.5 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200 lg:flex ${
              scrolled
                ? 'border-line bg-paper/90 shadow-[0_10px_30px_-14px_rgba(3,64,120,0.4)]'
                : 'border-navy/10 bg-paper/60'
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => go(item.target)}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                    isActive ? 'text-paper' : 'text-navy hover:text-teal'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-navy"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </button>
              )
            })}
          </nav>

          <div className="pointer-events-auto flex items-center gap-2">
            <TagButton onClick={onCta} label="Merqon X.1" className="hidden sm:inline-flex" />
            <button
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full bg-navy text-paper lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-navy px-6 pb-8 pt-5 lg:hidden"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex items-center justify-between">
              <Logo light />
              <button
                onClick={() => setOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full bg-paper text-navy"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mt-12 flex flex-1 flex-col gap-1">
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item.id}
                  onClick={() => go(item.target)}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.04, duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                  className={`flex items-baseline justify-between border-b border-paper/10 py-4 text-left font-display text-3xl font-semibold ${
                    active === item.id ? 'text-teal' : 'text-paper'
                  }`}
                >
                  {item.label}
                  <span className="font-mono text-xs text-paper/40">0{i + 1}</span>
                </motion.button>
              ))}
            </div>
            <TagButton
              block
              label="Merqon X.1"
              className="mt-6"
              onClick={() => {
                setOpen(false)
                onCta()
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
