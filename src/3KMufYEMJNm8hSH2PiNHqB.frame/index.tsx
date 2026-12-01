import React, { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  Database,
  FileClock,
  Layers,
  ListChecks,
  Lock,
  Mail,
  MapPin,
  Phone,
  Play,
  Scale,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Users,
} from 'lucide-react'

import { Navbar } from '../shared/components/Navbar'
import { Footer } from '../shared/components/Footer'
import { ProductOrbit } from '../shared/components/ProductOrbit'
import { ScrollLines } from '../shared/components/ScrollLines'
import { Reveal } from '../shared/components/Reveal'
import { COMPANY, IMAGES, NavTarget, scrollToSection } from '../shared/site'

type TurnstileOptions = {
  sitekey: string
  action: string
  callback: (token: string) => void
  'expired-callback': () => void
  'error-callback': () => void
}

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: TurnstileOptions) => string
      remove: (widgetId: string) => void
      reset: (widgetId: string) => void
    }
  }
}

type Props = Partial<typeof args> & {
  nonce?: number
  onNavigate?: (target: NavTarget) => void
}

export default function LandingPage(props: Props) {
  const { section, nonce, onNavigate } = { ...args, ...props }
  const [spy, setSpy] = useState('home')

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  // Jump to a section when the prototype (or the control) asks for one.
  useEffect(() => {
    if (!section || section === 'home') {
      window.scrollTo({ top: 0 })
      return
    }
    const t = setTimeout(() => scrollToSection(section), 80)
    return () => clearTimeout(t)
  }, [section, nonce])

  // Scrollspy for the active nav link.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-spy]'))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setSpy(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const nav = (t: NavTarget) => {
    if (t.page === 'home') scrollToSection(t.section ?? 'home')
    else onNavigate?.(t)
  }

  return (
    <div className="relative overflow-x-clip bg-paper font-sans text-navy">
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-teal" />
      <ScrollLines />
      <Navbar
        active={SPY_TO_NAV[spy] ?? 'home'}
        onNav={nav}
        onCta={() => window.location.assign('/product')}
      />

      {/* ───────────────────────── 2. HERO ───────────────────────── */}
      <section id="home" data-spy className="relative z-10 overflow-hidden pt-28 sm:pt-32 lg:min-h-[860px]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-4">
          <div className="relative z-10 flex flex-col justify-center pb-6 lg:pb-24">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center gap-2 text-sm font-semibold text-teal"
            >
              <span className="h-px w-10 bg-teal" /> Your AI shopping assistant
            </motion.p>
            <h1 className="mt-5 font-display text-[2.9rem] font-bold leading-[0.95] tracking-tight text-navy sm:text-7xl lg:text-[5.4rem]">
              {['Find it.', 'Compare it.', 'Buy it right.'].map((line, i) => (
                <motion.span
                  key={line}
                  className={`block ${i === 1 ? 'pl-[8%] text-teal' : ''} ${i === 2 ? 'pl-[2%]' : ''}`}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.07, duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                >
                  {line}
                </motion.span>
              ))}
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-teal">
              Merdnsno keeps products, prices and your preferences in one place. Shoppers decide faster. Stores
              show the right products.
            </p>

            <SearchDemo />

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollToSection('contact')}
                className="group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-navy py-3 pl-6 pr-3 font-semibold text-paper transition-[background-color,transform] duration-150 hover:bg-navy-900 active:scale-[0.97]"
              >
                Get in touch
                <span className="grid h-8 w-8 place-items-center rounded-full bg-teal transition-transform duration-200 ease-out-strong group-hover:translate-x-0.5">
                  <ArrowRight size={16} />
                </span>
              </button>
              <button
                onClick={() => scrollToSection('how')}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-navy/15 px-5 py-3 font-semibold text-navy transition-colors duration-150 hover:border-teal hover:text-teal"
              >
                <Play size={15} className="fill-current" /> See how it works
              </button>
            </div>
          </div>

          {/* WebGL orbit with floating product cards */}
          <div className="relative h-[440px] sm:h-[540px] lg:h-auto lg:min-h-[640px]">
            <ProductOrbit className="absolute inset-0" />
            <FloatCard className="left-0 top-[8%] sm:left-[4%]" depth={30}>
              <p className="text-xs font-semibold text-teal">Comparing 2 picks</p>
              <div className="mt-2 space-y-1.5 text-sm">
                <div className="flex justify-between gap-6">
                  <span className="font-semibold">Trailrun 3</span>
                  <span>$118</span>
                </div>
                <div className="flex justify-between gap-6 text-navy/60">
                  <span>Peak GTX</span>
                  <span>$149</span>
                </div>
              </div>
            </FloatCard>
            <FloatCard className="right-0 top-[46%] sm:right-[2%]" depth={-40}>
              <p className="text-xs font-semibold text-teal">Shopping list</p>
              <ul className="mt-2 space-y-1 text-sm">
                {['Running shoes', 'Water bottle', 'Rain jacket'].map((x, i) => (
                  <li key={x} className="flex items-center gap-2">
                    <span className={`grid h-4 w-4 place-items-center rounded ${i === 0 ? 'bg-teal text-paper' : 'border border-navy/25'}`}>
                      {i === 0 && <Check size={11} />}
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </FloatCard>
            <FloatCard className="bottom-[6%] left-[10%]" depth={20}>
              <p className="flex items-center gap-2 text-sm font-semibold">
                <SlidersHorizontal size={14} className="text-teal" /> Budget: under $150
              </p>
            </FloatCard>
          </div>
        </div>

        {/* Category marquee */}
        <div className="relative z-10 mt-4 border-y border-line bg-paper/70 py-4 backdrop-blur-sm">
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-lg font-semibold text-navy/70">
            {[...CATEGORIES, ...CATEGORIES].map((c, i) => (
              <span key={i} className="flex items-center gap-10">
                {c} <span className="text-teal">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────── 3. PROBLEMS (fixed background) ───────────────── */}
      <section
        id="problems"
        data-spy
        className="relative z-10 bg-cover bg-fixed bg-center"
        style={{ backgroundImage: `url(${IMAGES.store})` }}
      >
        <div className="bg-navy-950/75 px-5 py-24 sm:px-8 lg:py-36">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Reveal>
                <p className="text-sm font-semibold text-teal">The problem</p>
                <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] text-paper sm:text-6xl">
                  Online shopping has too many tabs.
                </h2>
                <p className="mt-5 max-w-md text-lg text-paper/75">
                  Shoppers compare products across multiple stores, but inconsistent information makes finding the right option difficult and time-consuming.
                </p>
              </Reveal>
            </div>
            <div className="space-y-5">
              {PROBLEMS.map((p, i) => (
                <Reveal key={p.title} from={i % 2 ? 'right' : 'left'} className={OFFSET_CLASSES[i]}>
                  <div className="max-w-md overflow-hidden rounded-2xl bg-paper/95 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.8)] backdrop-blur">
                    <div className="flex items-center gap-2 border-b border-line bg-mist px-4 py-2">
                      <span className="h-2 w-2 rounded-full bg-navy/25" />
                      <span className="h-2 w-2 rounded-full bg-navy/25" />
                      <span className="ml-2 truncate font-mono text-[11px] text-ink-soft">{p.tab}</span>
                      <span className="ml-auto whitespace-nowrap rounded-full bg-paper px-2 py-0.5 text-[11px] font-semibold text-teal">
                        {p.who}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-xl font-semibold text-navy">{p.title}</h3>
                      <p className="mt-1.5 text-teal">{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ──────────── 4. PRODUCT OVERVIEW (white sheet covers the bg) ──────────── */}
      <section id="product" data-spy className="relative z-20 -mt-10 rounded-t-[40px] bg-paper pt-24 lg:-mt-16 lg:rounded-t-[64px] lg:pt-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <Reveal>
              <p className="text-sm font-semibold text-teal">Meet Merdnsno</p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] sm:text-6xl">
                One workspace for every shopping decision.
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="text-lg leading-relaxed text-teal">
                Merdnsno centralizes product discovery, comparisons and shopping lists to simplify shopping decisions.
              </p>
            </Reveal>
          </div>
          <AppShowcase />
        </div>
      </section>

      {/* ──────────── 5. CORE CAPABILITIES (horizontal scroll) ──────────── */}
      <Capabilities />

      {/* ──────────── 6. HOW IT WORKS (fixed background returns) ──────────── */}
      <section
        id="how"
        data-spy
        className="relative z-10 bg-cover bg-fixed bg-center"
        style={{ backgroundImage: `url(${IMAGES.store})` }}
      >
        <div className="bg-paper/[0.86] px-5 py-24 backdrop-blur-[2px] sm:px-8 lg:py-36">
          <div className="mx-auto max-w-6xl">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold text-teal">How it works</p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] sm:text-6xl">
                Four steps from “I need…” to “got it.”
              </h2>
            </Reveal>
            <HowTimeline />
          </div>
        </div>
      </section>

      {/* ──────────── 7. ARCHITECTURE & DATA LINEAGE ──────────── */}
      <section
        id="architecture"
        data-spy
        className="relative z-10 bg-navy-950 py-24 text-paper lg:py-36"
        style={{
          backgroundImage: 'radial-gradient(rgba(254,252,251,0.08) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <Reveal>
              <p className="text-sm font-semibold text-teal">Architecture & data lineage</p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] sm:text-6xl">
                Every product detail, organized and traceable.
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-lg text-paper/70">
                Keep product information, pricing updates, availability records and shopping activity organized within one centralized workspace.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-10">
            <LayerStack />
            <div>
              <p className="font-display text-xl font-semibold">Data lineage</p>
              <p className="mt-1 text-sm text-paper/60">Follow one product from the catalogue to a report.</p>
              <ol className="relative mt-8">
                {LINEAGE.map((step, i) => (
                  <Reveal key={step.title} delay={i * 0.05}>
                    <li className="relative flex gap-5 pb-7 last:pb-0">
                      {i < LINEAGE.length - 1 && (
                        <svg className="absolute left-[19px] top-10 h-[calc(100%-2.5rem)] w-[2px]" preserveAspectRatio="none" viewBox="0 0 2 40">
                          <line x1="1" y1="0" x2="1" y2="40" stroke="#1282a2" strokeWidth="2" strokeDasharray="4 6" className="animate-dash" />
                        </svg>
                      )}
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal/15 text-teal ring-1 ring-teal/40">
                        <step.icon size={18} />
                      </span>
                      <div className="min-w-0 pt-1">
                        <p className="font-semibold">{step.title}</p>
                        <p className="text-sm text-paper/60">{step.text}</p>
                        <p className="mt-1.5 font-mono text-[11px] text-teal">{step.record}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-20 grid gap-10 border-t border-paper/10 pt-10 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="font-display text-xl font-semibold">Deploy your way</p>
              <p className="mt-2 text-paper/60">Start on our managed cloud. Move to a dedicated instance as you grow.</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {DEPLOY.map((d) => (
                <span key={d} className="whitespace-nowrap rounded-full border border-paper/15 bg-paper/5 px-4 py-2 text-sm font-medium text-paper/85">
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ──────────── 8. SOLUTIONS & USE CASES ──────────── */}
      <Solutions onStart={() => scrollToSection('contact')} />

      {/* ──────────── 9. DASHBOARD PREVIEW (wipe-in) ──────────── */}
      <DashboardPreview />

      {/* ──────────── 10. TRUST & ENTERPRISE READINESS ──────────── */}
      <section id="trust" data-spy className="relative z-10 bg-paper py-24 lg:py-36">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <p className="text-sm font-semibold text-teal">Trust & enterprise readiness</p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] sm:text-5xl">
                Your catalogue and your customers, handled with care.
              </h2>
              <p className="mt-5 max-w-md text-lg text-teal">
                Clear roles. Full history. Data that stays yours.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {['Encrypted in transit & at rest', 'Role-based access', 'Daily backups'].map((b) => (
                  <span key={b} className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-2 text-sm font-semibold">
                    <ShieldCheck size={15} className="text-teal" /> {b}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
          <div>
            <ul className="divide-y divide-line border-y border-line">
              {TRUST.map((t, i) => (
                <Reveal key={t.title} delay={i * 0.03}>
                  <li className="grid gap-2 py-7 sm:grid-cols-[220px_1fr] sm:gap-8">
                    <p className="flex items-center gap-3 font-display text-lg font-semibold">
                      <t.icon size={18} className="shrink-0 text-teal" /> {t.title}
                    </p>
                    <p className="text-teal">{t.text}</p>
                  </li>
                </Reveal>
              ))}
            </ul>

            <p className="mt-14 font-display text-lg font-semibold">Company milestones</p>
            <div className="relative mt-6 overflow-x-auto pb-2">
              <div className="flex min-w-[640px] justify-between gap-4 border-t-2 border-navy/15 pt-5">
                {MILESTONES.map((m, i) => (
                  <Reveal key={m.date} delay={i * 0.05} className="relative flex-1">
                    <span className={`absolute -top-[27px] left-0 h-3 w-3 rounded-full ${i === MILESTONES.length - 1 ? 'bg-teal ring-4 ring-teal/20' : 'bg-navy'}`} />
                    <p className="font-mono text-xs text-teal">{m.date}</p>
                    <p className="mt-1 text-sm font-semibold">{m.text}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────── 11. PRICING ──────────── */}
      <Pricing onPick={() => scrollToSection('contact')} />

      {/* ──────────── 12. TESTIMONIALS (drag to toss) ──────────── */}
      <Testimonials />

      {/* ──────────── 13. FAQ ──────────── */}
      <section id="faq" data-spy className="relative z-10 bg-paper py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <p className="text-sm font-semibold text-teal">FAQ</p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] sm:text-5xl">Good questions, short answers.</h2>
              <button onClick={() => scrollToSection('contact')} className="mt-8 inline-flex items-center gap-2 font-semibold text-teal hover:underline">
                Still curious? Ask us <ArrowRight size={16} />
              </button>
            </Reveal>
          </div>
          <FAQList />
        </div>
      </section>

      {/* ──────────── 14. CONTACT ──────────── */}
      <section id="contact" data-spy className="relative z-10 bg-ice py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-semibold text-teal">Contact us</p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] sm:text-6xl">Let’s talk about your store.</h2>
            <p className="mt-4 text-lg text-teal">We reply within one business day, from Colombo or Los Angeles.</p>
          </Reveal>
          <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <ContactForm />
            <div className="grid gap-6">
              {COMPANY.entities.map((e) => (
                <Reveal key={e.legal} from="right">
                  <div className="overflow-hidden rounded-3xl bg-paper">
                    <div className="relative h-40 bg-sky">
                      <iframe title={`Map — ${e.label}`} src={e.map} loading="lazy" className="absolute inset-0 h-full w-full border-0 grayscale-[30%]" />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-semibold text-teal">{e.label} · {e.country}</p>
                      <p className="mt-1 font-display text-lg font-semibold">{e.legal}</p>
                      <p className="mt-2 flex gap-2 text-sm text-ink-soft"><MapPin size={15} className="mt-0.5 shrink-0 text-teal" />{e.address.join(', ')}</p>
                      <a href={`tel:${e.phone.replace(/\s/g, '')}`} className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal"><Phone size={15} className="text-teal" />{e.phone}</a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ──────────── 15. FINAL CTA ──────────── */}
      <section id="cta" data-spy className="relative z-10 overflow-hidden bg-teal py-24 text-paper lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal from="scale">
            <h2 className="max-w-5xl font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-[6.5rem]">
              Make shopping simple again.
            </h2>
          </Reveal>
          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-lg text-paper/90">Start free for 14 days. No credit card. Bring your catalogue or explore ours.</p>
            <div className="flex flex-wrap items-center gap-4">
              <Magnetic>
                <button onClick={() => scrollToSection('contact')} className="grid h-36 w-36 place-items-center rounded-full bg-navy text-center font-display text-lg font-semibold text-paper shadow-[0_30px_60px_-25px_rgba(1,26,51,0.8)] transition-colors duration-150 hover:bg-navy-900 sm:h-44 sm:w-44 sm:text-xl">
                  Get in<br />touch →
                </button>
              </Magnetic>
              <button onClick={() => scrollToSection('contact')} className="whitespace-nowrap rounded-full border-2 border-paper/70 px-6 py-3 font-semibold transition-colors duration-150 hover:bg-paper hover:text-teal">
                Talk to sales
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer onNav={nav} />

    </div>
  )
}

export const args = {
  section: 'home',
}

export const argTypes = {
  section: {
    control: 'select',
    options: ['home', 'problems', 'product', 'capabilities', 'how', 'architecture', 'solutions', 'dashboard', 'trust', 'pricing', 'testimonials', 'faq', 'contact'],
  },
}

/* ═════════════════════════ helpers & data ═════════════════════════ */

const SPY_TO_NAV: Record<string, string> = {
  home: 'home',
  problems: 'home',
  product: 'product',
  capabilities: 'product',
  how: 'how',
  architecture: 'how',
  solutions: 'product',
  dashboard: 'product',
  trust: 'product',
  pricing: 'pricing',
  testimonials: 'pricing',
  faq: 'pricing',
  contact: 'contact',
  cta: 'contact',
}

const CATEGORIES = ['Footwear', 'Home & kitchen', 'Electronics', 'Beauty', 'Outdoor', 'Kids', 'Furniture', 'Fashion', 'Sports', 'Pet care']

const PROBLEMS = [
  { who: 'Shopper', tab: 'tab 14 of 23 — compare-prices…', title: 'Too many choices', text: 'Hundreds of similar products. No easy way to narrow down.' },
  { who: 'Shopper', tab: 'specs-sheet-v2.pdf', title: 'Details don’t match', text: 'Every store writes specs differently. Comparing is guesswork.' },
  { who: 'Retailer', tab: 'catalogue_final_FINAL.xlsx', title: 'Messy catalogues', text: 'Prices, stock and photos live in different files.' },
  { who: 'Retailer', tab: 'analytics — no data', title: 'No idea what shoppers want', text: 'Clicks are tracked. Preferences are not.' },
]

const OFFSET_CLASSES = ['lg:ml-0', 'lg:ml-auto', 'lg:ml-16', 'lg:ml-auto lg:mr-10']

const QUERIES = [
  { q: 'running shoes under $120', results: [['Trailrun 3', '$118', 'Fits budget'], ['Strider Lite', '$94', 'Top rated'], ['Pace Knit', '$112', 'In stock']] },
  { q: 'quiet dishwasher, 45 cm', results: [['Calma 45', '$529', '42 dB'], ['Nordic Slim', '$489', '44 dB'], ['AquaHush', '$610', '40 dB']] },
  { q: 'waterproof kids backpack', results: [['Puddle Pack', '$38', 'Waterproof'], ['Mini Trek', '$45', 'Light'], ['Rainy Day', '$32', 'Best value']] },
]

/** Typewriter search box that cycles through real shopping queries. */
function SearchDemo() {
  const reduce = useReducedMotion()
  const [qi, setQi] = useState(0)
  const [typed, setTyped] = useState('')
  const full = QUERIES[qi].q
  const done = typed === full

  useEffect(() => {
    if (reduce) {
      setTyped(full)
      return
    }
    if (!done) {
      const t = setTimeout(() => setTyped(full.slice(0, typed.length + 1)), 45)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setTyped('')
      setQi((qi + 1) % QUERIES.length)
    }, 3200)
    return () => clearTimeout(t)
  }, [typed, done, full, qi, reduce])

  return (
    <div className="mt-8 max-w-md rounded-2xl border border-line bg-paper/90 p-2 shadow-[0_20px_50px_-30px_rgba(3,64,120,0.5)] backdrop-blur">
      <div className="flex items-center gap-3 rounded-xl bg-mist px-4 py-3">
        <Search size={18} className="shrink-0 text-teal" />
        <span className="min-w-0 truncate font-medium text-navy">
          {typed}
          <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-teal" />
        </span>
      </div>
      <div className="h-[120px] overflow-hidden px-2">
        <AnimatePresence mode="wait">
          {done && (
            <motion.ul
              key={qi}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="divide-y divide-line"
            >
              {QUERIES[qi].results.map(([name, price, tag], i) => (
                <motion.li
                  key={name}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                  className="flex items-center justify-between gap-3 py-2.5 text-sm"
                >
                  <span className="font-semibold text-navy">{name}</span>
                  <span className="ml-auto rounded-full bg-mist px-2 py-0.5 text-xs font-semibold text-teal">{tag}</span>
                  <span className="w-12 text-right font-mono text-navy">{price}</span>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

/** A card that floats over the WebGL scene and tilts with the pointer. */
function FloatCard({ children, className, depth }: { children: React.ReactNode; className: string; depth: number }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rx = useSpring(useTransform(y, [-1, 1], [10, -10]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(x, [-1, 1], [-12, 12]), { stiffness: 150, damping: 18 })
  const { scrollY } = useScroll()
  const py = useTransform(scrollY, [0, 800], [0, depth * 3])

  return (
    <motion.div
      style={{ y: py, rotateX: rx, rotateY: ry, transformPerspective: 800 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set(((e.clientX - r.left) / r.width - 0.5) * 2)
        y.set(((e.clientY - r.top) / r.height - 0.5) * 2)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
      className={`absolute z-10 rounded-2xl border border-line bg-paper/90 px-4 py-3 text-navy shadow-[0_24px_50px_-24px_rgba(3,64,120,0.45)] backdrop-blur-md ${className}`}
    >
      {children}
    </motion.div>
  )
}

/** The app mock that tilts flat as it scrolls in — cinematic 3D parallax. */
function AppShowcase() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [28, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1])
  const y = useTransform(scrollYProgress, [0, 1], [80, 0])

  return (
    <div ref={ref} className="relative mt-16 pb-24 [perspective:1400px] lg:pb-32">
      <motion.div style={{ rotateX, scale, y }} className="relative origin-bottom">
        <div className="overflow-hidden rounded-[20px] border border-line bg-paper shadow-[0_60px_120px_-50px_rgba(3,64,120,0.55)]">
          <div className="flex items-center gap-2 border-b border-line bg-mist px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-navy/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-navy/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-navy/20" />
            <span className="mx-auto rounded-md bg-paper px-4 py-1 font-mono text-xs text-ink-soft">app.merdnsno.com/discover</span>
          </div>
          <div className="grid md:grid-cols-[200px_1fr]">
            <aside className="hidden border-r border-line p-4 md:block">
              {[
                ['Discover', Search],
                ['My lists', ListChecks],
                ['Compare', Scale],
                ['Insights', BarChart3],
              ].map(([label, Icon], i) => {
                const I = Icon as typeof Search
                return (
                  <div
                    key={label as string}
                    className={`mb-1 flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold ${
                      i === 0 ? 'bg-navy text-paper' : 'text-navy/70'
                    }`}
                  >
                    <I size={15} /> {label as string}
                  </div>
                )
              })}
              <div className="mt-6 rounded-xl bg-mist p-3 text-xs text-navy">
                <p className="font-semibold">Your preferences</p>
                <p className="mt-1 text-ink-soft">Budget under $150 · Waterproof · Size 9</p>
              </div>
            </aside>
            <div className="p-4 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-line px-3 py-2.5 text-sm text-navy">
                  <Search size={15} className="text-teal" /> trail running shoes
                </div>
                {['Under $150', 'Waterproof', 'In stock'].map((f) => (
                  <span key={f} className="whitespace-nowrap rounded-full bg-teal/10 px-3 py-1.5 text-xs font-semibold text-teal">
                    {f}
                  </span>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {MOCK_PRODUCTS.map((p, i) => (
                  <div key={p.name} className={`rounded-xl border p-3 ${i === 0 ? 'border-teal ring-2 ring-teal/15' : 'border-line'}`}>
                    <div className="grid aspect-[4/3] place-items-center rounded-lg text-xs font-semibold" style={{ background: p.tint }}>
                      <span className="text-navy/50">Product image</span>
                    </div>
                    <p className="mt-2 truncate text-sm font-semibold text-navy">{p.name}</p>
                    <div className="mt-1 flex items-center justify-between text-xs">
                      <span className="font-mono text-navy">{p.price}</span>
                      <span className="text-teal">{p.note}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Callouts */}
      <div className="mt-10 grid gap-6 sm:grid-cols-3 lg:mt-14">
        {[
          ['Discover', 'Search and filter one tidy catalogue.'],
          ['Compare', 'Put products side by side, spec by spec.'],
          ['Decide', 'Save it to a list. Buy when ready.'],
        ].map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.05} className="border-t-2 border-navy pt-4">
            <p className="font-display text-2xl font-semibold">{t}</p>
            <p className="mt-1 text-teal">{d}</p>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

/** Six capabilities on a track that scrolls sideways while the page scrolls down. */
function Capabilities() {
  const outer = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const [wide, setWide] = useState(false)

  useEffect(() => {
    const measure = () => {
      const isWide = window.matchMedia('(min-width: 1024px)').matches
      setWide(isWide)
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth + 64))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section
      id="capabilities"
      data-spy
      ref={outer}
      className="relative z-20 bg-ice"
      style={{ height: wide ? 720 + distance : 'auto' }}
    >
      <div className={`${wide ? 'sticky top-0 h-[720px]' : ''} flex flex-col justify-center overflow-hidden py-20 lg:py-0`}>
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-4 px-5 sm:px-8">
          <div>
            <p className="text-sm font-semibold text-teal">Core capabilities</p>
            <h2 className="mt-2 font-display text-4xl font-bold leading-[1.02] sm:text-5xl">Everything a good shop assistant does.</h2>
          </div>
          <div className="hidden h-1 w-48 overflow-hidden rounded-full bg-navy/10 lg:block">
            <motion.div style={{ width: bar }} className="h-full bg-teal" />
          </div>
        </div>
        <motion.div
          ref={track}
          style={wide ? { x } : undefined}
          className={`mt-10 flex gap-5 px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] ${
            wide ? '' : 'snap-x snap-mandatory overflow-x-auto pb-4'
          }`}
        >
          {CAPABILITIES.map((c, i) => (
            <article
              key={c.title}
              className={`flex w-[82vw] max-w-[400px] shrink-0 snap-start flex-col rounded-[28px] p-6 sm:p-7 lg:h-[440px] lg:w-[400px] ${c.theme}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs opacity-60">{String(i + 1).padStart(2, '0')}.</span>
                <c.icon size={22} />
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold">{c.title}</h3>
              <p className="mt-2 opacity-80">{c.text}</p>
              <div className="mt-auto pt-6">
                <CapabilityVisual kind={c.visual} />
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function CapabilityVisual({ kind }: { kind: string }) {
  if (kind === 'search')
    return (
      <div className="flex flex-wrap gap-1.5">
        {['Brand: Calma', 'Under $600', '45 cm', 'In stock'].map((f) => (
          <span key={f} className="rounded-full bg-navy/8 px-3 py-1 text-xs font-semibold text-navy ring-1 ring-navy/10">
            {f}
          </span>
        ))}
        <span className="mt-2 w-full text-sm font-semibold text-teal">38 products match</span>
      </div>
    )
  if (kind === 'prefs')
    return (
      <div className="space-y-3 text-sm">
        {[['Budget', 60], ['Quality', 85], ['Delivery speed', 40]].map(([l, v]) => (
          <div key={l as string}>
            <div className="flex justify-between text-xs opacity-80"><span>{l}</span><span>{v}%</span></div>
            <div className="mt-1 h-1.5 rounded-full bg-paper/20"><div className="h-full rounded-full bg-paper" style={{ width: `${v}%` }} /></div>
          </div>
        ))}
      </div>
    )
  if (kind === 'compare')
    return (
      <table className="w-full text-left text-xs">
        <thead><tr className="text-navy/60"><th className="pb-1 font-medium"> </th><th className="pb-1 font-semibold">Calma 45</th><th className="pb-1 font-semibold">Nordic</th></tr></thead>
        <tbody className="divide-y divide-line">
          {[['Price', '$529', '$489'], ['Noise', '42 dB', '44 dB'], ['Warranty', '5 yr', '2 yr']].map((r) => (
            <tr key={r[0]}><td className="py-1.5 text-navy/60">{r[0]}</td><td className="py-1.5 font-semibold text-teal">{r[1]}</td><td className="py-1.5">{r[2]}</td></tr>
          ))}
        </tbody>
      </table>
    )
  if (kind === 'lists')
    return (
      <ul className="space-y-1.5 text-sm">
        {['Desk lamp', 'Ergonomic chair', 'Cable tray'].map((x, i) => (
          <li key={x} className="flex items-center gap-2">
            <span className={`grid h-4 w-4 place-items-center rounded ${i < 2 ? 'bg-navy text-paper' : 'border border-navy/30'}`}>{i < 2 && <Check size={11} />}</span>
            <span className={i < 2 ? 'line-through opacity-60' : ''}>{x}</span>
          </li>
        ))}
      </ul>
    )
  if (kind === 'records')
    return (
      <div className="space-y-2 font-mono text-[11px]">
        {['rec#2041 · matches budget + size', 'rec#2042 · similar to saved item', 'rec#2043 · popular in Outdoor'].map((r) => (
          <p key={r} className="rounded-lg bg-paper/10 px-3 py-2">{r}</p>
        ))}
      </div>
    )
  return (
    <div className="flex h-24 items-end gap-2">
      {[40, 65, 50, 85, 70, 95, 60].map((h, i) => (
        <span key={i} className={`flex-1 rounded-t-md ${i === 5 ? 'bg-teal' : 'bg-navy/15'}`} style={{ height: `${h}%` }} />
      ))}
    </div>
  )
}

const CAPABILITIES = [
  { title: 'Catalogue Search', text: 'Explore organized product catalogues using keyword searches and filters for price, brand, specifications and availability.', icon: Search, visual: 'search', theme: 'bg-paper text-navy' },
  { title: 'Shopping Preferences', text: 'Save budgets, preferred sizes and product requirements to organize your shopping preferences.', icon: SlidersHorizontal, visual: 'prefs', theme: 'bg-teal text-paper' },
  { title: 'Side-by-side Comparison', text: 'Compare selected products based on pricing, specifications, features and available product information.', icon: Scale, visual: 'compare', theme: 'bg-paper text-navy' },
  { title: 'Shopping Lists', text: 'Save preferred products, organize shopping lists and keep track of items you may want to purchase.', icon: ListChecks, visual: 'lists', theme: 'bg-sky text-navy' },
  { title: 'Recommendation Records', text: 'Maintain recommendation records based on available product information and customer preferences.', icon: Sparkles, visual: 'records', theme: 'bg-navy text-paper' },
  { title: 'Commerce Analytics', text: 'Review product engagement, popular categories, customer preferences and catalogue performance through organized reports.', icon: BarChart3, visual: 'analytics', theme: 'bg-paper text-navy' },
]

/** Steps along a curved line that draws itself as you scroll. */
function HowTimeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  return (
    <div ref={ref} className="relative mt-16">
      <svg className="absolute left-5 top-0 hidden h-full w-[calc(100%-2.5rem)] md:block" viewBox="0 0 1000 1000" preserveAspectRatio="none" fill="none" aria-hidden>
        <path d="M500 0 C 500 120, 120 140, 120 250 S 880 380, 880 500 S 120 620, 120 750 S 500 880, 500 1000" stroke="#034078" strokeOpacity="0.12" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <motion.path d="M500 0 C 500 120, 120 140, 120 250 S 880 380, 880 500 S 120 620, 120 750 S 500 880, 500 1000" stroke="#1282a2" strokeWidth="3" vectorEffect="non-scaling-stroke" style={{ pathLength: draw }} />
      </svg>
      <div className="relative space-y-10 md:space-y-0">
        {STEPS.map((s, i) => (
          <div key={s.title} className={`flex md:min-h-[260px] md:items-center ${i % 2 ? 'md:justify-end' : 'md:justify-start'}`}>
            <Reveal from={i % 2 ? 'right' : 'left'} className="w-full md:w-[44%]">
              <div className="flex gap-5">
                <span className="font-display text-6xl font-extrabold leading-none text-teal/25">{i + 1}</span>
                <div>
                  <h3 className="font-display text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-teal">{s.text}</p>
                </div>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </div>
  )
}

const STEPS = [
  { title: 'Add Your Products', text: 'Organize product information, including names, descriptions, categories, specifications, images and pricing details.' },
  { title: 'Tell Us What You Like', text: 'Set your shopping preferences, preferred budget, product interests and important requirements.' },
  { title: 'Search, Filter & Compare', text: 'Explore products, review available information and compare selected options based on your preferences.' },
  { title: 'Decide and Save', text: 'Save suitable products to shopping lists and review your selections before making a purchasing decision.' },
]

/** Three isometric layers that separate on scroll and lift on hover. */
function LayerStack() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const gap = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div ref={ref} className="relative flex min-h-[460px] items-center justify-center [perspective:1600px]">
      <div className="relative h-[380px] w-full max-w-[440px] [transform-style:preserve-3d] [transform:rotateX(55deg)_rotateZ(-38deg)]">
        {LAYERS.map((l, i) => (
          <Layer key={l.name} layer={l} index={i} gap={gap} />
        ))}
      </div>
    </div>
  )
}

function Layer({ layer, index, gap }: { layer: (typeof LAYERS)[number]; index: number; gap: MotionValue<number> }) {
  const z = useTransform(gap, [0, 1], [index * 12, index * 95])
  return (
    <motion.div
      style={{ translateZ: z }}
      whileHover={{ translateZ: index * 95 + 24 }}
      transition={{ duration: 0.2 }}
      className={`absolute inset-x-6 top-10 h-[250px] rounded-3xl p-6 shadow-[0_40px_60px_-30px_rgba(0,0,0,0.7)] ring-1 ${layer.style}`}
    >
      <p className="font-mono text-[11px] opacity-70">{layer.tag}</p>
      <p className="mt-1 font-display text-xl font-semibold">{layer.name}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {layer.items.map((it) => (
          <span key={it} className="rounded-md bg-black/10 px-2 py-1 text-xs font-medium">{it}</span>
        ))}
      </div>
    </motion.div>
  )
}

const LAYERS = [
  { name: 'Data layer', tag: 'L3 · storage', items: ['SQL database', 'Product images', 'Audit logs'], style: 'bg-navy text-paper ring-paper/10' },
  { name: 'Application layer', tag: 'L2 · workflows', items: ['Search', 'Preferences', 'Comparison', 'Reports', 'Roles'], style: 'bg-teal text-paper ring-paper/20' },
  { name: 'Experience layer', tag: 'L1 · web app', items: ['Catalogue', 'Assistant', 'Lists', 'Dashboards'], style: 'bg-paper text-navy ring-navy/10' },
]

const LINEAGE = [
  { icon: Database, title: 'Product record', text: 'Name, brand, category, specs, price and photos.', record: 'product.created · v1' },
  { icon: FileClock, title: 'Price & stock history', text: 'Every change is kept, never overwritten.', record: 'price.updated · v4 · by catalogue_admin' },
  { icon: Search, title: 'Search & filters', text: 'Shoppers find it through keywords and attributes.', record: 'search.logged · "trail shoes"' },
  { icon: SlidersHorizontal, title: 'Preference match', text: 'Checked against the shopper’s saved preferences.', record: 'match · budget ✓ size ✓' },
  { icon: Sparkles, title: 'Recommendation record', text: 'Saved with the reason it was suggested.', record: 'rec#2041 · stored' },
  { icon: BarChart3, title: 'Engagement report', text: 'Rolled up for the store’s dashboard.', record: 'report.weekly · Outdoor' },
]

const DEPLOY = ['Managed cloud', 'Dedicated instance (Enterprise)', 'CSV import & export', 'Image & media storage', 'Role-based access', 'Activity & audit logs', 'Multi-store workspaces']

/** Audience tabs on the left, a crossfading use case on the right. */
function Solutions({ onStart }: { onStart: () => void }) {
  const [tab, setTab] = useState(0)
  const s = SOLUTIONS[tab]
  return (
    <section id="solutions" data-spy className="relative z-10 bg-sand py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-semibold text-teal">Solutions & use cases</p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] sm:text-6xl">Built for both sides of the checkout.</h2>
        </Reveal>
        <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0" role="tablist">
            {SOLUTIONS.map((x, i) => (
              <button
                key={x.who}
                role="tab"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={`group relative shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-left font-semibold transition-colors duration-150 lg:rounded-none lg:border-b lg:border-navy/10 lg:px-0 lg:py-6 lg:font-display lg:text-3xl ${
                  tab === i ? 'bg-navy text-paper lg:bg-transparent lg:text-navy' : 'bg-paper text-navy/60 hover:text-navy lg:bg-transparent lg:text-navy/30'
                }`}
              >
                {x.who}
                {tab === i && (
                  <motion.span layoutId="sol-bar" className="absolute bottom-[-1px] left-0 hidden h-[3px] w-full bg-teal lg:block" />
                )}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="grid gap-8 md:grid-cols-[1fr_0.9fr]"
            >
              <div className="flex flex-col">
                <h3 className="font-display text-3xl font-semibold leading-tight">{s.headline}</h3>
                <p className="mt-3 text-lg text-teal">{s.text}</p>
                <ul className="mt-6 space-y-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3"><Check size={18} className="mt-0.5 shrink-0 text-teal" /> {p}</li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button onClick={onStart} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-teal px-6 py-3 font-semibold text-paper transition-colors duration-150 hover:bg-teal-600">
                    Contact us <ArrowRight size={16} />
                  </button>
                  <p className="text-sm"><span className="font-display text-2xl font-bold">{s.stat}</span> <span className="text-teal">{s.statLabel}</span></p>
                </div>
              </div>
              <div className="relative grid min-h-[280px] place-items-center overflow-hidden rounded-[28px] border-2 border-dashed border-navy/20 bg-paper/60 p-6 text-center">
                <div>
                  <s.icon size={34} className="mx-auto text-teal" />
                  <p className="mt-3 font-semibold">Image placeholder</p>
                  <p className="text-sm text-ink-soft">{s.image}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

const SOLUTIONS = [
  {
    who: 'Shoppers',
    icon: Search,
    headline: 'Stop scrolling. Start choosing.',
    text: 'Save what matters to you once. Every search respects it.',
    points: ['Filters that remember your budget and size', 'Compare up to four products at once', 'Lists you can share with family'],
    stat: '3×',
    statLabel: 'fewer tabs open per purchase',
    image: 'Shopper comparing two products on a phone',
  },
  {
    who: 'Retailers',
    icon: Layers,
    headline: 'Show the right product to the right person.',
    text: 'One clean catalogue. Shoppers find things faster and come back.',
    points: ['Bulk import products from CSV', 'Track price and stock changes', 'See which products get compared most'],
    stat: '500+',
    statLabel: 'products imported on day one',
    image: 'Store owner updating a catalogue on a laptop',
  },
  {
    who: 'Merchandising teams',
    icon: ListChecks,
    headline: 'Keep every listing accurate.',
    text: 'Specs, photos and prices in one record, with a full change history.',
    points: ['Category and attribute templates', 'Approval roles for edits', 'Find incomplete listings instantly'],
    stat: '1',
    statLabel: 'source of truth for every product',
    image: 'Team reviewing product listings together',
  },
  {
    who: 'Managers & analysts',
    icon: BarChart3,
    headline: 'Know what shoppers actually want.',
    text: 'Engagement, popular categories and preference trends in one dashboard.',
    points: ['Weekly engagement reports', 'Category and brand performance', 'Export reports to CSV'],
    stat: '7 days',
    statLabel: 'to your first useful report',
    image: 'Analyst reading a commerce dashboard',
  },
]

/** Dashboard mock that wipes open from the left as it enters. */
function DashboardPreview() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 25%'] })
  const clip = useTransform(scrollYProgress, [0, 1], ['inset(0 100% 0 0 round 24px)', 'inset(0 0% 0 0 round 24px)'])
  const [range, setRange] = useState<'Week' | 'Month' | 'Quarter'>('Month')
  const data = CHART[range]
  const max = Math.max(...data)

  return (
    <section id="dashboard" data-spy className="relative z-10 overflow-hidden bg-navy py-24 text-paper lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-teal">Product dashboard preview</p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] sm:text-6xl">Your store, at a glance.</h2>
          </Reveal>
          <div className="flex rounded-full bg-paper/10 p-1">
            {(['Week', 'Month', 'Quarter'] as const).map((r) => (
              <button key={r} onClick={() => setRange(r)} className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-150 ${range === r ? 'bg-paper text-navy' : 'text-paper/70 hover:text-paper'}`}>
                {r}
              </button>
            ))}
          </div>
        </div>

        <motion.div ref={ref} style={{ clipPath: clip }} className="mt-12 rounded-3xl bg-paper p-4 text-navy sm:p-6">
          <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
            <div className="rounded-2xl border border-line p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-sm text-ink-soft">Product engagement · {range.toLowerCase()}</p>
                  <p className="font-display text-4xl font-bold">{range === 'Week' ? '12,480' : range === 'Month' ? '48,920' : '141,300'}</p>
                </div>
                <span className="rounded-full bg-teal/10 px-3 py-1 text-sm font-semibold text-teal">+18.4% vs last {range.toLowerCase()}</span>
              </div>
              <div className="mt-6 flex h-48 items-end gap-1.5 sm:gap-2">
                {data.map((v, i) => (
                  <motion.span
                    key={`${range}-${i}`}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: i * 0.03, duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                    className={`flex-1 origin-bottom rounded-t-md ${v === max ? 'bg-teal' : 'bg-navy/80'}`}
                    style={{ height: `${(v / max) * 100}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="grid gap-4">
              <div className="rounded-2xl bg-mist p-5">
                <p className="text-sm font-semibold">Most compared this {range.toLowerCase()}</p>
                <ol className="mt-3 space-y-2 text-sm">
                  {[['Calma 45 vs Nordic Slim', 412], ['Trailrun 3 vs Peak GTX', 356], ['Puddle Pack vs Mini Trek', 201]].map(([n, c], i) => (
                    <li key={n as string} className="flex items-center justify-between gap-3">
                      <span className="truncate"><span className="mr-2 font-mono text-teal">{i + 1}</span>{n}</span>
                      <span className="font-mono text-ink-soft">{c}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-2xl border border-line p-5">
                <p className="text-sm font-semibold">Top categories</p>
                <div className="mt-3 space-y-2.5 text-sm">
                  {[['Outdoor', 72], ['Home & kitchen', 58], ['Electronics', 41]].map(([n, v]) => (
                    <div key={n as string}>
                      <div className="flex justify-between"><span>{n}</span><span className="font-mono text-ink-soft">{v}%</span></div>
                      <div className="mt-1 h-1.5 rounded-full bg-line"><div className="h-full rounded-full bg-teal" style={{ width: `${v}%` }} /></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 rounded-2xl bg-mist px-5 py-3 text-sm">
            <span><b>2,184</b> <span className="text-ink-soft">saved to lists</span></span>
            <span><b>936</b> <span className="text-ink-soft">comparisons</span></span>
            <span><b>14</b> <span className="text-ink-soft">listings need photos</span></span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const CHART: Record<'Week' | 'Month' | 'Quarter', number[]> = {
  Week: [32, 45, 38, 52, 61, 74, 58],
  Month: [40, 52, 48, 61, 55, 70, 66, 80, 72, 88, 79, 95],
  Quarter: [60, 72, 68, 85, 90, 78, 96, 88, 101, 110, 98, 120],
}

const TRUST = [
  { icon: Users, title: 'Customer data governance', text: 'Preferences and shopping records are only visible to the people who should see them.' },
  { icon: FileClock, title: 'Catalogue traceability', text: 'Every price, stock and spec change is kept with who changed it and when.' },
  { icon: Lock, title: 'Access & accountability', text: 'Roles for shoppers, retailers, catalogue admins and platform admins. Every key action is logged.' },
  { icon: ShieldCheck, title: 'Security basics, done right', text: 'Encryption in transit and at rest, daily backups and secure sign-in.' },
  { icon: Mail, title: 'Support you can reach', text: 'Email and chat support across Sri Lanka and US hours. Enterprise gets a named contact.' },
]

const MILESTONES = [
  { date: 'Feb 2024', text: 'Founded in Colombo' },
  { date: 'Sep 2024', text: 'First retailer pilot' },
  { date: 'Mar 2025', text: 'US entity in Los Angeles' },
  { date: 'Nov 2025', text: 'Multi-store workspaces' },
  { date: '2026', text: 'Public launch' },
]

/** Three plans on a shared grid so headings, prices and buttons line up. */
function Pricing({ onPick }: { onPick: (plan: string) => void }) {
  const [annual, setAnnual] = useState(true)
  const [table, setTable] = useState(false)
  return (
    <section id="pricing" data-spy className="relative z-10 bg-mist py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-teal">Pricing</p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] sm:text-6xl">Pick a plan that fits your store.</h2>
            <p className="mt-4 text-lg text-teal">Flexible retailer plans based on catalogue size, team needs and management features.</p>
          </Reveal>
          <button onClick={() => setAnnual(!annual)} className="flex items-center gap-3 rounded-full bg-paper p-1.5 pr-4 text-sm font-semibold" aria-pressed={annual}>
            <span className={`relative h-7 w-12 rounded-full transition-colors duration-200 ${annual ? 'bg-teal' : 'bg-navy/20'}`}>
              <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 32 }} className={`absolute top-1 h-5 w-5 rounded-full bg-paper ${annual ? 'right-1' : 'left-1'}`} />
            </span>
            Billed yearly <span className="rounded-full bg-teal/10 px-2 py-0.5 text-xs text-teal">save 20%</span>
          </button>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {PLANS.map((p, i) => {
            const price = p.monthly === null ? null : annual ? Math.round(p.monthly * 0.8) : p.monthly
            const featured = i === 1
            return (
              <Reveal key={p.name} delay={i * 0.05} className="h-full">
                <div className={`relative flex h-full flex-col rounded-[28px] p-7 sm:p-8 ${featured ? 'bg-navy text-paper lg:-my-4 lg:py-12' : 'bg-paper text-navy'}`}>
                  {featured && <span className="absolute right-6 top-6 rounded-full bg-teal px-3 py-1 text-xs font-semibold">Most popular</span>}
                  <p className="font-display text-2xl font-semibold">{p.name}</p>
                  <p className={`mt-1 text-sm ${featured ? 'text-paper/70' : 'text-teal'}`}>{p.for}</p>
                  <div className="mt-7 flex h-14 items-baseline gap-1">
                    {price === null ? (
                      <span className="font-display text-5xl font-bold">Custom</span>
                    ) : (
                      <>
                        <span className="font-display text-5xl font-bold">${price}</span>
                        <span className={featured ? 'text-paper/60' : 'text-ink-soft'}>/ month</span>
                      </>
                    )}
                  </div>
                  <p className={`text-xs ${featured ? 'text-paper/60' : 'text-ink-soft'}`}>{p.limit}</p>
                  <ul className={`mt-7 space-y-3 border-t pt-7 text-sm ${featured ? 'border-paper/15' : 'border-line'}`}>
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3"><Check size={17} className="mt-0.5 shrink-0 text-teal" />{f}</li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-10">
                    <button
                      onClick={() => onPick(p.name)}
                      className={`w-full rounded-full py-3.5 font-semibold transition-[background-color,color,transform] duration-150 active:scale-[0.98] ${
                        featured ? 'bg-teal text-paper hover:bg-teal-600' : 'border-2 border-navy text-navy hover:bg-navy hover:text-paper'
                      }`}
                    >
                      {p.cta}
                    </button>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <button onClick={() => setTable(!table)} className="inline-flex items-center gap-2 font-semibold text-navy hover:text-teal" aria-expanded={table}>
            {table ? 'Hide' : 'Compare'} all features <ChevronDown size={18} className={`transition-transform duration-200 ${table ? 'rotate-180' : ''}`} />
          </button>
        </div>
        <AnimatePresence initial={false}>
          {table && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }} className="overflow-hidden">
              <div className="mt-6 overflow-x-auto rounded-3xl bg-paper p-2">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-line">
                      <th className="p-4 font-semibold text-ink-soft">Feature</th>
                      {PLANS.map((p) => <th key={p.name} className="p-4 font-display text-base font-semibold">{p.name}</th>)}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {FEATURE_TABLE.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => (
                          <td key={i} className={`p-4 ${i === 0 ? 'font-semibold' : 'text-teal'}`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

const PLANS = [
  { name: 'Starter', for: 'For small online stores', monthly: 29 as number | null, limit: 'Up to 1,000 products · 2 team seats', cta: 'Ask about Starter', features: ['Searchable catalogue with filters', 'Shopping lists & saved products', 'Basic engagement report', 'CSV import', 'Email support'] },
  { name: 'Growth', for: 'For growing retailers', monthly: 99 as number | null, limit: 'Up to 25,000 products · 10 team seats', cta: 'Ask about Growth', features: ['Everything in Starter', 'Side-by-side comparisons', 'Preference-based recommendation records', 'Full commerce dashboards', 'Price & stock history', 'Priority chat support'] },
  { name: 'Enterprise', for: 'For multi-store brands', monthly: null as number | null, limit: 'Unlimited products · unlimited seats', cta: 'Talk to sales', features: ['Everything in Growth', 'Multi-store management', 'Custom commerce workflows', 'Dedicated instance option', 'Advanced audit logs', 'Named success manager'] },
]

const FEATURE_TABLE = [
  ['Products', '1,000', '25,000', 'Unlimited'],
  ['Team seats', '2', '10', 'Unlimited'],
  ['Stores', '1', '3', 'Unlimited'],
  ['Comparisons', '—', '✓', '✓'],
  ['Recommendation records', '—', '✓', '✓'],
  ['Dashboards', 'Basic', 'Full', 'Full + custom'],
  ['Audit log retention', '30 days', '1 year', 'Custom'],
  ['Support', 'Email', 'Priority chat', 'Named manager'],
]

/** A pile of quote cards you can grab and toss to the back. */
function Testimonials() {
  const [order, setOrder] = useState(QUOTES.map((_, i) => i))
  const next = () => setOrder((o) => [...o.slice(1), o[0]])
  return (
    <section id="testimonials" data-spy className="relative z-10 overflow-hidden bg-navy-950 py-24 text-paper lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="text-sm font-semibold text-teal">What people say</p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] sm:text-6xl">Less searching. More buying.</h2>
          <div className="mt-8 flex items-center gap-4">
            <div className="flex text-teal">{[0, 1, 2, 3, 4].map((s) => <Star key={s} size={20} className="fill-current" />)}</div>
            <p className="text-paper/70">4.8 average from pilot stores and shoppers</p>
          </div>
          <button onClick={next} className="mt-8 inline-flex items-center gap-2 rounded-full bg-paper/10 px-5 py-2.5 text-sm font-semibold hover:bg-paper/15">
            Next story <ArrowRight size={15} />
          </button>
          <p className="mt-3 text-sm text-paper/50">Or drag the top card away.</p>
        </Reveal>
        <div className="relative mx-auto h-[380px] w-full max-w-md sm:h-[340px]">
          {order.slice().reverse().map((qi) => {
            const depth = order.indexOf(qi)
            const q = QUOTES[qi]
            const top = depth === 0
            return (
              <motion.div
                key={qi}
                drag={top}
                dragSnapToOrigin
                dragElastic={0.7}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 110 || Math.abs(info.velocity.x) > 500) next()
                }}
                animate={{ rotate: top ? 0 : (qi % 2 ? 1 : -1) * (depth * 3 + 2), y: depth * 12, scale: 1 - depth * 0.04 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                whileDrag={{ scale: 1.03, rotate: 4 }}
                className={`absolute inset-x-0 top-0 flex h-[340px] flex-col rounded-[28px] p-7 sm:h-[300px] ${top ? 'cursor-grab active:cursor-grabbing' : ''} ${q.theme}`}
                style={{ zIndex: QUOTES.length - depth }}
              >
                <p className="font-display text-6xl leading-none opacity-30">“</p>
                <p className="-mt-4 text-lg font-medium leading-snug">{q.quote}</p>
                <div className="mt-auto flex items-center gap-3 pt-6">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-black/10 font-semibold">{q.name[0]}</span>
                  <div>
                    <p className="font-semibold">{q.name}</p>
                    <p className="text-sm opacity-70">{q.role}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const QUOTES = [
  { name: 'Nadeesha Fernando', role: 'Owner, Lanka Home Store · Colombo', quote: 'Our 2,000 products finally live in one clean catalogue. Customers find things without calling us.', theme: 'bg-paper text-navy' },
  { name: 'Marcus Reed', role: 'E-commerce lead, Coastline Outdoor · LA', quote: 'The comparison report told us which jackets people weigh against each other. We restocked smarter.', theme: 'bg-teal text-paper' },
  { name: 'Priya Sivakumar', role: 'Shopper · Kandy', quote: 'I set my budget once and stopped seeing things I can’t afford. Shopping for the kids is quicker.', theme: 'bg-sky text-navy' },
  { name: 'Jenna Cole', role: 'Merchandising manager · San Diego', quote: 'Price history saved us during a supplier dispute. Every change is right there.', theme: 'bg-paper text-navy' },
]

function FAQList() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="divide-y divide-line border-y border-line">
      {FAQS.map((f, i) => (
        <div key={f.q}>
          <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={open === i}>
            <span className="font-display text-lg font-semibold sm:text-xl">{f.q}</span>
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-200 ${open === i ? 'rotate-45 bg-teal text-paper' : 'bg-mist text-navy'}`}>+</span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }} className="overflow-hidden">
                <p className="max-w-2xl pb-6 text-teal">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

const FAQS = [
  { q: 'Is Merdnsno an online store?', a: 'Merdnsno is a digital commerce and shopping assistant platform for product discovery, comparisons and shopping management.' },
  { q: 'Who can use Merdnsno?', a: 'Shoppers, online retailers, merchandising teams and commerce managers can use the platform.' },
  { q: 'How do I add products?', a: 'Retailers can organize product names, descriptions, categories, images, specifications and pricing information.' },
  { q: 'Does Merdnsno support live inventory and payments?', a: 'Live inventory synchronization, external retailer integrations and payment processing are not included in the initial application scope.' },
  { q: 'How are product recommendations managed?', a: 'Recommendation records are maintained using available product information and customer preferences.' },
  { q: 'Is customer information protected?', a: 'Role-based permissions and activity histories help manage access to customer information and shopping records.' },
]

function ContactForm() {
  const [sent, setSent] = useState(false)
  const [topic, setTopic] = useState('Product demo')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [turnstileToken, setTurnstileToken] = useState('')
  const turnstileContainer = useRef<HTMLDivElement>(null)
  const turnstileWidgetId = useRef<string | null>(null)

  useEffect(() => {
    if (sent) return

    let active = true
    loadTurnstileScript()
      .then(() => {
        if (!active || !turnstileContainer.current || !window.turnstile) return
        turnstileWidgetId.current = window.turnstile.render(turnstileContainer.current, {
          sitekey: '0x4AAAAAAGTqinrdIXC46jmi',
          action: 'contact',
          callback: (token) => {
            setTurnstileToken(token)
            setError('')
          },
          'expired-callback': () => {
            setTurnstileToken('')
            setError('The security check expired. Please complete it again.')
          },
          'error-callback': () => {
            setTurnstileToken('')
            setError('The security check could not be completed. Please try again.')
          },
        })
      })
      .catch(() => {
        if (active) setError('The security check could not be loaded. Please refresh and try again.')
      })

    return () => {
      active = false
      if (turnstileWidgetId.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetId.current)
        turnstileWidgetId.current = null
      }
    }
  }, [sent])

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!turnstileToken) {
      setError('Please complete the security check before sending your message.')
      return
    }

    setSending(true)
    setError('')

    try {
      const formData = new FormData(event.currentTarget)
      formData.set('cf-turnstile-response', turnstileToken)
      const response = await fetch('https://formspree.io/f/xdegbbdr', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })

      if (!response.ok) {
        setError('We couldn’t send your message. Please try again or email us directly.')
        setTurnstileToken('')
        if (turnstileWidgetId.current && window.turnstile) {
          window.turnstile.reset(turnstileWidgetId.current)
        }
        return
      }

      setTurnstileToken('')
      setSent(true)
    } catch {
      setError('We couldn’t send your message. Check your connection and try again.')
      setTurnstileToken('')
      if (turnstileWidgetId.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetId.current)
      }
    } finally {
      setSending(false)
    }
  }

  if (sent)
    return (
      <div className="flex flex-col justify-center rounded-3xl bg-navy p-8 text-paper sm:p-10">
        <Check size={36} className="text-teal" />
        <h3 className="mt-5 font-display text-3xl font-semibold">Message received.</h3>
        <p className="mt-2 text-paper/75">Thanks! Someone from our team will reply within one business day about “{topic}”.</p>
        <button onClick={() => setSent(false)} className="mt-8 self-start rounded-full bg-paper px-5 py-2.5 text-sm font-semibold text-navy">Send another message</button>
      </div>
    )
  return (
    <form onSubmit={submit} className="rounded-3xl bg-paper p-6 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Your name" name="name" placeholder="Your full name" />
        <Input label="Email" name="email" type="email" placeholder="you@example.com" />
        <Input label="Company" name="company" placeholder="Company name (optional)" required={false} />
        <label className="block">
          <span className="text-sm font-semibold">Topic</span>
          <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-navy focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20">
            {['Product demo', 'Pricing & plans', 'Enterprise', 'Partnerships', 'Support', 'Press'].map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <label className="mt-5 block">
        <span className="text-sm font-semibold">Message</span>
        <textarea name="message" required rows={5} placeholder="How can we help you?" className="mt-1.5 w-full resize-none rounded-xl border border-line bg-paper px-4 py-3 text-navy placeholder:text-navy/35 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20" />
      </label>
      <div ref={turnstileContainer} className="mt-5" />
      {error && <p role="alert" className="mt-4 text-sm font-medium text-red-700">{error}</p>}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-ink-soft">Or email <a href={`mailto:${COMPANY.email}`} className="font-semibold text-teal">{COMPANY.email}</a></p>
        <button type="submit" disabled={sending} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-navy px-7 py-3.5 font-semibold text-paper transition-[background-color,transform] duration-150 hover:bg-navy-900 active:scale-[0.98] disabled:cursor-wait disabled:opacity-70">
          {sending ? 'Sending…' : 'Send message'} {!sending && <ArrowUpRight size={17} />}
        </button>
      </div>
    </form>
  )
}

function loadTurnstileScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve()

  let script = document.querySelector<HTMLScriptElement>('script[data-turnstile-api]')
  return new Promise((resolve, reject) => {
    const onLoad = () => {
      if (window.turnstile) resolve()
      else reject(new Error('Turnstile API unavailable after script load'))
    }
    const onError = () => reject(new Error('Turnstile script failed to load'))

    if (!script) {
      script = document.createElement('script')
      script.async = true
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.dataset.turnstileApi = 'true'
      script.addEventListener('load', onLoad, { once: true })
      script.addEventListener('error', onError, { once: true })
      document.head.appendChild(script)
    } else {
      script.addEventListener('load', onLoad, { once: true })
      script.addEventListener('error', onError, { once: true })
    }
  })
}

function Input({ label, name, type = 'text', placeholder, required = true }: { label: string; name: string; type?: string; placeholder: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <input name={name} required={required} type={type} placeholder={placeholder} className="mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-navy placeholder:text-navy/35 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20" />
    </label>
  )
}

/** Pulls its child gently towards the pointer. */
function Magnetic({ children }: { children: React.ReactNode }) {
  const x = useSpring(0, { stiffness: 200, damping: 15 })
  const y = useSpring(0, { stiffness: 200, damping: 15 })
  return (
    <motion.div
      style={{ x, y }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * 0.3)
        y.set((e.clientY - r.top - r.height / 2) * 0.3)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </motion.div>
  )
}

const MOCK_PRODUCTS = [
  { name: 'Trailrun 3', price: '$118', note: 'Best match', tint: '#d4e7ef' },
  { name: 'Peak GTX', price: '$149', note: 'Waterproof', tint: '#e3f0f4' },
  { name: 'Strider Lite', price: '$94', note: 'Light', tint: '#f7f2ee' },
  { name: 'Ridge Pro', price: '$139', note: 'Top rated', tint: '#eef6f8' },
]
