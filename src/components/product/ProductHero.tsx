import React from 'react'
import { ArrowRight, Check, ChevronDown, SlidersHorizontal, Sparkles } from 'lucide-react'
import { HERO_COMPARISON_ROWS, HERO_PREFERENCES } from './productData'

export function ProductHero() {
  const scrollToArchitecture = () => {
    const el = document.getElementById('technical-architecture')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      aria-labelledby="product-hero-heading"
      className="relative overflow-hidden border-b border-navy/10 bg-paper pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top_right,_rgba(56,163,165,0.12),_transparent_58%)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-teal uppercase">
            MERDNSNO / AI DIGITAL COMMERCE &amp; SHOPPING ASSISTANT
          </p>
          <h1
            id="product-hero-heading"
            className="mt-4 font-display text-4xl font-semibold tracking-tight text-navy sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
          >
            Structured Product Discovery. Informed Shopping Decisions.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy/75 sm:text-lg">
            Merdnsno unifies product catalogues, customer preferences, side-by-side comparisons,
            shopping lists, and retail engagement analytics in one centralized web workspace.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://client.merdnsno.com/"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              Launch Workspace
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToArchitecture}
              className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:border-navy/40 hover:bg-navy/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              View Technical Architecture
              <ChevronDown className="h-4 w-4 text-teal" aria-hidden="true" />
            </button>
          </div>
        </div>

        <aside
          aria-label="Illustrative Workspace Preview"
          className="rounded-2xl border border-navy/15 bg-white p-5 shadow-lg shadow-navy/[0.05] sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/10 pb-4">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-teal" aria-hidden="true" />
              <span className="font-mono text-xs font-medium text-navy/80">
                app.merdnsno.com/discover
              </span>
            </div>
            <span className="rounded-full border border-navy/15 bg-paper px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-navy/75 uppercase">
              ILLUSTRATIVE WORKSPACE PREVIEW
            </span>
          </div>

          <div className="mt-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-navy/70">
              <SlidersHorizontal className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              <span>Saved Preference Criteria</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {HERO_PREFERENCES.map((pref) => (
                <span
                  key={pref}
                  className="inline-flex items-center gap-1 rounded-full border border-teal/25 bg-teal/10 px-3 py-1 text-xs font-medium text-navy"
                >
                  <Check className="h-3 w-3 text-teal" aria-hidden="true" />
                  {pref}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-xl border border-navy/12 bg-paper/60">
            <div className="grid grid-cols-[1.1fr_1fr_1fr] border-b border-navy/10 bg-white px-3.5 py-2.5 text-xs font-semibold text-navy">
              <span className="text-navy/60">Comparison Matrix</span>
              <span>Trailrun 3</span>
              <span>Peak GTX</span>
            </div>
            <div className="divide-y divide-navy/10">
              {HERO_COMPARISON_ROWS.map((row) => (
                <div
                  key={row.attribute}
                  className="grid grid-cols-[1.1fr_1fr_1fr] items-center px-3.5 py-2.5 text-xs"
                >
                  <span className="font-medium text-navy/70">{row.attribute}</span>
                  <span className="font-medium text-navy">{row.left}</span>
                  <span className="font-medium text-navy">{row.right}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal/25 bg-teal/[0.07] px-3.5 py-2.5">
            <div className="flex items-center gap-2 text-xs font-medium text-navy">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
              <span>
                <strong className="font-mono font-semibold">rec#2041</strong> · Matches saved budget
                &amp; size preference
              </span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-teal">TRACEABLE RECORD</span>
          </div>
        </aside>
      </div>
    </section>
  )
}
