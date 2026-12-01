import React, { useState } from 'react'
import { ArrowRight, ArrowUp, Check } from 'lucide-react'

import { Logo } from './Logo'
import { SOCIALS } from './SocialIcons'
import { COMPANY, NavTarget } from '../site'

type Props = { onNav: (target: NavTarget) => void }

/**
 * A receipt-shaped footer: the brand block on navy, the legal entities
 * printed as a torn till receipt, and a ledger of links underneath.
 */
export function Footer({ onNav }: Props) {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-paper">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8 lg:pt-28">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          {/* Brand + newsletter */}
          <div className="flex flex-col">
            <Logo light />
            <p className="mt-8 max-w-lg font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Shop smarter. <span className="text-teal">Sell with clarity.</span>
            </p>
            <p className="mt-4 max-w-md text-paper/65">
              Monthly notes on product discovery, shopping behaviour and new Merdnsno features. One email, no
              noise.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (/\S+@\S+\.\S+/.test(email)) setJoined(true)
              }}
              className="mt-6 flex max-w-md items-center gap-2 rounded-full bg-paper/10 p-1.5 ring-1 ring-paper/15 focus-within:ring-teal"
            >
              {joined ? (
                <p className="flex flex-1 items-center gap-2 px-4 py-2.5 text-sm font-semibold">
                  <Check size={16} className="text-teal" /> You're on the list.
                </p>
              ) : (
                <>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@store.com"
                    className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-paper placeholder:text-paper/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-teal px-5 py-2.5 text-sm font-semibold transition-colors duration-150 hover:bg-teal-600"
                  >
                    Subscribe <ArrowRight size={15} />
                  </button>
                </>
              )}
            </form>

            <div className="mt-10 flex flex-wrap gap-2">
              {SOCIALS.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  title={name}
                  className="grid h-11 w-11 place-items-center rounded-xl bg-paper/8 text-paper/80 ring-1 ring-paper/10 transition-[background-color,color,transform] duration-150 hover:-translate-y-0.5 hover:bg-teal hover:text-paper"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Receipt with legal entities */}
          <div className="relative mx-auto w-full max-w-md rotate-[1.2deg] lg:mx-0 lg:justify-self-end">
            <div className="bg-paper px-6 pb-8 pt-7 font-mono text-[13px] text-navy">
              <div className="text-center">
                <p className="font-display text-lg font-bold tracking-tight">MERDNSNO TECHNOLOGIES</p>
                <p className="text-navy/60">Founded {COMPANY.founded}</p>
                <p className="text-navy/60">Founder · {COMPANY.founder}</p>
              </div>
              <div className="my-4 border-t border-dashed border-navy/30" />
              {COMPANY.entities.map((e) => (
                <div key={e.legal} className="mb-4 last:mb-0">
                  <div className="flex justify-between gap-3 font-semibold">
                    <span>{e.legal}</span>
                    <span className="text-teal">{e.country === 'Sri Lanka' ? 'LK' : 'US'}</span>
                  </div>
                  {e.address.map((line) => (
                    <p key={line} className="text-navy/70">
                      {line}
                    </p>
                  ))}
                  <a href={`tel:${e.phone.replace(/\s/g, '')}`} className="text-teal hover:underline">
                    {e.phone}
                  </a>
                </div>
              ))}
              <div className="my-4 border-t border-dashed border-navy/30" />
              <div className="flex justify-between">
                <span>Email</span>
                <a href={`mailto:${COMPANY.email}`} className="text-teal hover:underline">
                  {COMPANY.email}
                </a>
              </div>
              <div className="flex justify-between">
                <span>Web</span>
                <span>{COMPANY.domain}</span>
              </div>
              <div className="mt-5 flex h-10 items-end justify-center gap-[2px]" aria-hidden>
                {BARCODE.map((w, i) => (
                  <span key={i} className="bg-navy" style={{ width: w, height: i % 7 === 0 ? '100%' : '82%' }} />
                ))}
              </div>
              <p className="mt-2 text-center text-[11px] tracking-[0.3em] text-navy/50">THANK YOU FOR SHOPPING SMART</p>
            </div>
            <div
              aria-hidden
              className="h-3"
              style={{
                background:
                  'linear-gradient(135deg, #fefcfb 50%, transparent 50%) 0 0 / 14px 14px repeat-x, linear-gradient(225deg, #fefcfb 50%, transparent 50%) 0 0 / 14px 14px repeat-x',
              }}
            />
          </div>
        </div>

        {/* Ledger of links */}
        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-paper/10 pt-10 md:grid-cols-4">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-display text-sm font-semibold text-teal">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <button
                      onClick={() => onNav(l.target)}
                      className="text-left text-sm text-paper/70 transition-colors duration-150 hover:text-paper"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-paper/10 pt-6 text-xs text-paper/50 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 Merdnsno Technologies (Pvt) Ltd, Sri Lanka, and Merdnsno Technologies Inc., California. Built
            between Colombo and Los Angeles.
          </p>
          <div className="flex items-center gap-5">
            <button onClick={() => onNav({ page: 'terms' })} className="hover:text-paper">
              Terms
            </button>
            <button onClick={() => onNav({ page: 'privacy' })} className="hover:text-paper">
              Privacy
            </button>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-full bg-paper/10 px-3 py-1.5 text-paper/80 hover:bg-paper/15"
            >
              Back to top <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>

      <p
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[22vw] font-extrabold leading-[0.8] tracking-tighter text-paper/[0.04]"
      >
        merdnsno
      </p>
    </footer>
  )
}

const BARCODE = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 4, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 2, 4, 1, 1, 2, 1, 3]

const COLUMNS: { title: string; links: { label: string; target: NavTarget }[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Overview', target: { page: 'home', section: 'product' } },
      { label: 'Capabilities', target: { page: 'home', section: 'capabilities' } },
      { label: 'Dashboard preview', target: { page: 'home', section: 'dashboard' } },
      { label: 'Pricing', target: { page: 'home', section: 'pricing' } },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'For shoppers', target: { page: 'home', section: 'solutions' } },
      { label: 'For retailers', target: { page: 'home', section: 'solutions' } },
      { label: 'How it works', target: { page: 'home', section: 'how' } },
      { label: 'Architecture', target: { page: 'home', section: 'architecture' } },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', target: { page: 'about' } },
      { label: 'Team', target: { page: 'about', section: 'team' } },
      { label: 'Partnerships', target: { page: 'about', section: 'partners' } },
      { label: 'Contact', target: { page: 'home', section: 'contact' } },
    ],
  },
  {
    title: 'Trust & legal',
    links: [
      { label: 'Security', target: { page: 'home', section: 'trust' } },
      { label: 'FAQ', target: { page: 'home', section: 'faq' } },
      { label: 'Terms & conditions', target: { page: 'terms' } },
      { label: 'Privacy policy', target: { page: 'privacy' } },
    ],
  },
]
