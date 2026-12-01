import React from 'react'

export const SOCIALS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/merdnsno', icon: LinkedInIcon },
  { name: 'YouTube', href: 'https://www.youtube.com/@merdnsno', icon: YouTubeIcon },
  { name: 'Facebook', href: 'https://www.facebook.com/merdnsno', icon: FacebookIcon },
  { name: 'Medium', href: 'https://medium.com/@merdnsno', icon: MediumIcon },
  { name: 'F6S', href: 'https://www.f6s.com/merdnsno', icon: F6SIcon },
  { name: 'Crunchbase', href: 'https://www.crunchbase.com/organization/merdnsno', icon: CrunchbaseIcon },
]

type IconProps = { size?: number }

function LinkedInIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z" />
    </svg>
  )
}

function YouTubeIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z" />
    </svg>
  )
}

function FacebookIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.87.25-1.46 1.5-1.46h1.6V4.36A21 21 0 0 0 14.27 4.2c-2.3 0-3.87 1.4-3.87 3.98v2.22H7.8v3h2.6V21h3.1Z" />
    </svg>
  )
}

function MediumIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M13.5 12a6.75 6.75 0 1 1-13.5 0 6.75 6.75 0 0 1 13.5 0Zm7.4 0c0 3.5-1.5 6.35-3.37 6.35S14.15 15.5 14.15 12s1.5-6.35 3.38-6.35S20.9 8.5 20.9 12ZM24 12c0 3.14-.53 5.68-1.18 5.68-.65 0-1.18-2.54-1.18-5.68s.53-5.68 1.18-5.68C23.47 6.32 24 8.86 24 12Z" />
    </svg>
  )
}

function F6SIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <text
        x="12"
        y="16.2"
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fontFamily="Manrope, sans-serif"
        fill="currentColor"
      >
        F6S
      </text>
    </svg>
  )
}

function CrunchbaseIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <text
        x="12"
        y="15.6"
        textAnchor="middle"
        fontSize="9"
        fontWeight="800"
        fontFamily="Manrope, sans-serif"
        fill="currentColor"
      >
        cb
      </text>
    </svg>
  )
}
