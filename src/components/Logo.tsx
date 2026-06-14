/** Linda Afya mark — a shield (protect, "linda") holding a heartbeat pulse
 *  (health, early detection). Uses currentColor so it adapts to its context
 *  (white on the green header, brand-green in the footer). No external asset. */
export function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.4 L19.4 5.4 V11.4 C19.4 16 16 19.6 12 21.6 C8 19.6 4.6 16 4.6 11.4 V5.4 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M7.2 12 H9.6 L10.7 9.2 L12.7 14.8 L13.8 12 H16.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** A larger decorative hero graphic — soft hills + sun + a horizon pulse line,
 *  evoking the Lake Victoria region and community health. Inline SVG (no photo),
 *  rendered low-opacity behind the hero text. */
export function HeroArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 200" fill="none" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <circle cx="320" cy="64" r="34" fill="white" fillOpacity="0.12" />
      <path d="M0 150 Q90 110 180 140 T400 130 V200 H0 Z" fill="white" fillOpacity="0.08" />
      <path d="M0 170 Q120 140 240 165 T400 158 V200 H0 Z" fill="white" fillOpacity="0.06" />
      <path
        d="M0 96 H120 L140 60 L168 132 L190 96 H400"
        stroke="white"
        strokeOpacity="0.5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
