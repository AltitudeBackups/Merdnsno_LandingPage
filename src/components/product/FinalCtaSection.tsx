import React from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="rounded-3xl border border-navy/15 bg-navy px-6 py-12 text-white shadow-xl shadow-navy/10 sm:px-12 sm:py-16">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-teal uppercase">
              MERDNSNO WORKSPACE
            </p>
            <h2
              id="final-cta-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              Explore Merdnsno for Structured Product Discovery
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              See how Merdnsno unifies product catalogues, preference-based comparisons, and
              commerce analytics in one workspace.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-teal/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact &amp; Request Demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Home
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
