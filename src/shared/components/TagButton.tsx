import React from 'react'

type Props = {
  onClick: () => void
  label?: string
  /** Stretch to the width of its container (the mobile menu). */
  block?: boolean
  className?: string
}

/**
 * The nav CTA, shaped like the price tag in the logo: a notched point on the
 * left, a real punched hole (masked, so the page shows through), and on hover
 * it swings from that hole like a tag on a string.
 */
export function TagButton({ onClick, label = 'merdnsno', block = false, className = '' }: Props) {
  return (
    <button
      onClick={onClick}
      aria-label={`${label} — get started`}
      className={`group relative inline-flex drop-shadow-[0_8px_14px_rgba(3,64,120,0.28)] ${block ? 'w-full' : ''} ${className}`}
    >
      <span
        className={`inline-flex items-center justify-center whitespace-nowrap rounded-r-xl bg-teal font-display font-bold tracking-tight text-paper origin-[18px_50%] transition-[transform,background-color] duration-200 ease-out-strong group-hover:-rotate-[7deg] group-hover:bg-teal-600 group-active:scale-[0.96] motion-reduce:transition-none motion-reduce:group-hover:rotate-0 ${
          block ? 'h-14 w-full pl-12 pr-6 text-xl' : 'h-11 pl-9 pr-5 text-[1.05rem]'
        }`}
        style={{
          clipPath: 'polygon(16px 0, 100% 0, 100% 100%, 16px 100%, 0 50%)',
          WebkitMaskImage: 'radial-gradient(circle at 18px 50%, transparent 4px, #000 4.5px)',
          maskImage: 'radial-gradient(circle at 18px 50%, transparent 4px, #000 4.5px)',
        }}
      >
        {label}
        <span className="text-navy">.</span>
      </span>
    </button>
  )
}
