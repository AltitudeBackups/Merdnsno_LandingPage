import React from 'react'
import { ROADMAP_MILESTONES } from './productData'

export function RoadmapSection() {
  return (
    <section
      id="technology-roadmap"
      aria-labelledby="roadmap-heading"
      className="w-full border-y border-slate-800 bg-[#0B1120] py-20 text-slate-100 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-teal uppercase">
            06 / ADVANCED TECHNOLOGY ROADMAP (Q3–Q4 PLAN)
          </p>
          <p className="mt-3 font-mono text-xs tracking-wider text-slate-400">
            // Q3–Q4 ENGINEERING &amp; ARCHITECTURE PLAN
          </p>
          <h2
            id="roadmap-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Planned Milestones &amp; Development Stages
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            All roadmap items below represent planned engineering and architectural evaluation
            stages. No item is claimed as completed or deployed in production.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ROADMAP_MILESTONES.map((milestone) => (
            <article
              key={milestone.number}
              className="flex flex-col justify-between rounded-2xl border border-slate-700/80 bg-[#0F172A] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg border border-slate-600/80 bg-slate-800/80 px-2.5 font-mono text-xs font-semibold text-teal">
                    {milestone.number}
                  </span>
                  <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-sky-200 uppercase">
                    {milestone.status}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-white">
                  {milestone.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {milestone.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
