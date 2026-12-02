import React from 'react'
import { FileClock, Lock, ShieldCheck, Users } from 'lucide-react'
import { GOVERNANCE_ITEMS } from './productData'

const GOV_ICONS = [ShieldCheck, FileClock, Users, Lock]

export function GovernanceSection() {
  return (
    <section
      aria-labelledby="governance-heading"
      className="border-b border-navy/10 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-teal uppercase">
            05 / GOVERNANCE &amp; ENTERPRISE READINESS
          </p>
          <h2
            id="governance-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
          >
            Controlled Access, Catalogue Traceability &amp; Operational Accountability
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy/70">
            Merdnsno enforces clear role separation, user-scoped preference visibility, and
            preserved change histories across core catalogue and workspace operations.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {GOVERNANCE_ITEMS.map((item, idx) => {
            const Icon = GOV_ICONS[idx] ?? ShieldCheck
            return (
              <article
                key={item.code}
                className="rounded-2xl border border-navy/12 bg-paper/45 p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy/10 bg-white text-teal">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-semibold tracking-wider text-navy/55">
                    {item.code}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-navy/75">{item.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
