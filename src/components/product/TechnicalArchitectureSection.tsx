import React from 'react'
import { AlertCircle, Cpu, Database, Layers, Server } from 'lucide-react'
import { ARCHITECTURE_LAYERS, PROPOSED_LAYER } from './productData'

const CORE_ICONS = [Layers, Server, Database]

export function TechnicalArchitectureSection() {
  return (
    <section
      id="technical-architecture"
      aria-labelledby="technical-architecture-heading"
      className="border-b border-navy/10 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-teal uppercase">
            03 / TECHNICAL ARCHITECTURE
          </p>
          <h2
            id="technical-architecture-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
          >
            Layered Application Architecture &amp; Proposed AI Boundary
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy/70">
            Merdnsno separates its implemented PHP/Laravel and SQL core application from proposed
            external AI and GPU-accelerated showcase technologies.
          </p>
        </div>

        <div className="mt-12 space-y-5">
          {ARCHITECTURE_LAYERS.map((layer, idx) => {
            const Icon = CORE_ICONS[idx] ?? Layers
            return (
              <article
                key={layer.layer}
                className="rounded-2xl border border-navy/15 bg-paper/45 p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy/10 bg-white text-teal">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-xs font-semibold tracking-wider text-teal uppercase">
                        {layer.layer}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-navy">{layer.title}</h3>
                    </div>
                  </div>
                  <span className="rounded-full border border-teal/30 bg-teal/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-navy uppercase">
                    {layer.badge}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-navy/75">{layer.description}</p>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {layer.items.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-navy/10 bg-white px-3.5 py-2.5 text-xs font-medium text-navy/85"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </article>
            )
          })}

          <div
            role="note"
            className="flex flex-col gap-3 rounded-2xl border-2 border-dashed border-navy/25 bg-navy/[0.03] px-6 py-5 sm:flex-row sm:items-center"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
              <AlertCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-navy uppercase">
                Architectural Boundary Callout
              </p>
              <p className="mt-1 text-sm leading-relaxed text-navy/80">
                Strict System Boundary: Core application workflows run natively on PHP/Laravel +
                SQL. External retailer inventory sync, automated purchasing, payment gateways, and
                live AI inference engines are outside the core scope.
              </p>
            </div>
          </div>

          <article className="rounded-2xl border border-navy/20 bg-slate-50 p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy/15 bg-white text-navy">
                  <Cpu className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs font-semibold tracking-wider text-navy/70 uppercase">
                    {PROPOSED_LAYER.layer}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-navy">
                    {PROPOSED_LAYER.title}
                  </h3>
                </div>
              </div>
              <span className="rounded-full border border-navy/25 bg-white px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-navy uppercase">
                {PROPOSED_LAYER.badge}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-navy/75">
              {PROPOSED_LAYER.description}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {PROPOSED_LAYER.items.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-navy/12 bg-white px-3.5 py-2.5 text-xs font-medium text-navy/80"
                >
                  {item}
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
