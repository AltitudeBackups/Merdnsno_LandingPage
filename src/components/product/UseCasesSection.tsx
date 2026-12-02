import React from 'react'
import { USE_CASES } from './productData'

export function UseCasesSection() {
  return (
    <section
      aria-labelledby="use-cases-heading"
      className="border-b border-navy/10 bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-teal uppercase">
            07 / SOLUTIONS &amp; USE CASES
          </p>
          <h2
            id="use-cases-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
          >
            Built for Every Role in the Digital Commerce Workflow
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy/70">
            Designed around the distinct operational needs of shoppers, store operators,
            merchandising teams, and retail analysts.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {USE_CASES.map((item) => (
            <article
              key={item.audience}
              className="flex flex-col rounded-2xl border border-navy/12 bg-white p-6"
            >
              <p className="font-mono text-[11px] font-semibold tracking-wider text-teal uppercase">
                {item.role}
              </p>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-navy">
                {item.audience}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy/75">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
