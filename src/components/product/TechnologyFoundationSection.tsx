import React from 'react'
import { NVIDIA_SHOWCASE_ITEMS } from './productData'

export function TechnologyFoundationSection() {
  return (
    <section
      id="technology-foundation"
      aria-labelledby="technology-foundation-heading"
      className="border-b border-navy/10 bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-teal uppercase">
            04 / TECHNOLOGY FOUNDATION
          </p>
          <h2
            id="technology-foundation-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
          >
            AI Commerce &amp; Analytics Technical Showcase
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy/70">
            The following NVIDIA technologies represent Merdnsno’s technical positioning within the
            AI-powered digital commerce and recommendation ecosystem. Presented for architectural
            alignment only—not implemented or deployed in the core application.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {NVIDIA_SHOWCASE_ITEMS.map((item) => (
            <article
              key={item.name}
              className="flex flex-col justify-between rounded-2xl border border-navy/12 bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tracking-wider text-navy/60 uppercase">
                    ARCHITECTURAL ALIGNMENT
                  </span>
                  <span className="rounded-full border border-amber-600/30 bg-amber-50 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-amber-900 uppercase">
                    PROPOSED · SHOWCASE ONLY
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-navy">{item.name}</h3>
                <p className="mt-1 text-sm font-medium text-teal">{item.subtitle}</p>
              </div>

              <div className="mt-4 border-t border-navy/10 pt-4">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-navy/60 uppercase">
                  Role in Positioning
                </p>
                <p className="mt-2 text-sm leading-relaxed text-navy/75">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
