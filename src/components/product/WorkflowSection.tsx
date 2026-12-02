import React from 'react'
import { ArrowRight, GitCommitHorizontal } from 'lucide-react'
import { DATA_LINEAGE_NODES, WORKFLOW_STEPS } from './productData'

export function WorkflowSection() {
  return (
    <section
      aria-labelledby="workflow-heading"
      className="border-b border-navy/10 bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-teal uppercase">
            02 / OPERATIONAL WORKFLOW
          </p>
          <h2
            id="workflow-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl"
          >
            From Catalogue Structuring to Traceable Commerce Insights
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy/70">
            Each stage produces structured, auditable records so product updates, shopper
            preferences, comparisons, and engagement analytics remain traceable over time.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item, idx) => (
            <li
              key={item.step}
              className="relative flex flex-col justify-between rounded-2xl border border-navy/12 bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-lg bg-navy px-2.5 py-1 font-mono text-xs font-semibold text-white">
                    STEP {item.step}
                  </span>
                  {idx < WORKFLOW_STEPS.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 text-teal lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-navy">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-navy/70">{item.description}</p>
              </div>

              <div className="mt-5 border-t border-navy/10 pt-3">
                <span className="font-mono text-[11px] font-medium text-teal">
                  OUTPUT: {item.recordType}
                </span>
              </div>
            </li>
          ))}
        </ol>

        <div
          aria-label="Data lineage flow"
          className="mt-8 rounded-2xl border border-navy/12 bg-white p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 pb-3">
            <div className="flex items-center gap-2">
              <GitCommitHorizontal className="h-4 w-4 text-teal" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold tracking-wider text-navy uppercase">
                Preserved Record &amp; Data Lineage
              </span>
            </div>
            <span className="text-xs text-navy/65">
              Append-only history — updates preserve prior catalogue and preference states
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {DATA_LINEAGE_NODES.map((node, idx) => (
              <React.Fragment key={node}>
                <span className="rounded-lg border border-navy/12 bg-paper px-3 py-1.5 font-mono text-xs font-medium text-navy">
                  {node}
                </span>
                {idx < DATA_LINEAGE_NODES.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
