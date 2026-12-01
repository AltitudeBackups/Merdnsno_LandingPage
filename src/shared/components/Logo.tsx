import React from 'react'

type Props = { light?: boolean; className?: string }

/** Merdnsno mark: a price tag folded into an "m". */
export function Logo({ light = false, className = '' }: Props) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden>
        <path
          d="M4 9.5 11.5 3h17A1.5 1.5 0 0 1 30 4.5v23a1.5 1.5 0 0 1-1.5 1.5h-17L4 22.5Z"
          fill={light ? '#fefcfb' : '#034078'}
        />
        <circle cx="10.5" cy="16" r="2.2" fill={light ? '#034078' : '#fefcfb'} />
        <path
          d="M16 21v-8.2c0-1 1.6-1.4 2.2-.5L20.5 16l2.3-3.7c.6-.9 2.2-.5 2.2.5V21"
          fill="none"
          stroke="#1282a2"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-display text-[1.35rem] font-bold tracking-tight ${light ? 'text-paper' : 'text-navy'}`}
      >
        merdnsno<span className="text-teal">.</span>
      </span>
    </span>
  )
}
