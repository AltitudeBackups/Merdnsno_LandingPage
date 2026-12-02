import React from 'react'
import { BarChart3, Database, ListChecks, Scale, Search, SlidersHorizontal } from 'lucide-react'
import { CORE_CAPABILITIES } from './productData'

const MODULE_ICONS = [Database, Search, SlidersHorizontal, Scale, ListChecks, BarChart3]

export function CoreCapabilitiesSection() {
  return (
    <section
      id="core-capabilities"
      aria-labelledby="core-capabilities-heading"
      className="border-b border-navy/10 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-teal uppercase">
            01 / CORE CAPABILITIES
          </p>
          <h2
            id="core-capabilities-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
          >
            Six Integrated Modules Across Discovery, Comparison &amp; Retail Insights
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy/70">
            These six integrated modules define the core Merdnsno web application workflow—connecting
            standardized product data to shopper preferences and retail reporting.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CORE_CAPABILITIES.map((mod, idx) => {
            const Icon = MODULE_ICONS[idx] ?? Database
            return (
              <article
                key={mod.id}
                className="flex flex-col justify-between rounded-2xl border border-navy/12 bg-paper/45 p-6 transition-colors hover:border-teal/40 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy/10 bg-white text-teal">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-teal/25 bg-teal/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-navy uppercase">
                      CORE WORKSPACE
                    </span>
                  </div>

                  <p className="mt-5 font-mono text-xs font-semibold tracking-wider text-teal">
                    MODULE {mod.id}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-navy">
                    {mod.id} · {mod.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy/70">{mod.description}</p>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-navy/10 pt-4">
                  {mod.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-navy/80"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
