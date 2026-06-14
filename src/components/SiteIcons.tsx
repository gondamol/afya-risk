/** Cohesive line-icon set for the public Linda Afya site, replacing decorative
 *  emoji (which render inconsistently across devices and carry no accessible
 *  meaning). All icons share one stroke language: 24×24 grid, 1.7px stroke,
 *  round caps/joins, `currentColor` so they inherit the brand-green ink of
 *  their container. Decorative by default (aria-hidden) — the adjacent heading
 *  carries the meaning. */

type IconProps = { className?: string }

const base = (children: React.ReactNode, className = 'h-6 w-6') => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
)

/** Search — the silent, mostly-undetected epidemic. */
const Search = ({ className }: IconProps) =>
  base(
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20.5 20.5-4-4" />
    </>,
    className,
  )

/** Map pin — why Siaya & Kisumu. */
const Pin = ({ className }: IconProps) =>
  base(
    <>
      <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </>,
    className,
  )

/** Clipboard-check — how it works: screen a household. */
const Screen = ({ className }: IconProps) =>
  base(
    <>
      <path d="M9 4.5h6v2.5H9z" />
      <path d="M9 5.5H6.5v14h11v-14H15" />
      <path d="m9.3 13.2 2 2 3.4-3.8" />
    </>,
    className,
  )

/** Funnel — the care cascade, from screening to control. */
const Cascade = ({ className }: IconProps) =>
  base(<path d="M4 5.5h16l-6 7v5.5l-4 2v-7.5z" />, className)

/** Lightbulb — what makes it different. */
const Idea = ({ className }: IconProps) =>
  base(
    <>
      <path d="M12 3a6 6 0 0 0-3.8 10.6c.6.5 1 1.2 1 2v.4h5.6v-.4c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" />
      <path d="M9.5 19.5h5" />
      <path d="M10.5 21.5h3" />
    </>,
    className,
  )

/** Trend-up — built to scale. */
const Scale = ({ className }: IconProps) =>
  base(
    <>
      <path d="M3 17 9.5 10.5l3.5 3.5L21 6" />
      <path d="M16 6h5v5" />
    </>,
    className,
  )

/** Flask — the research programme. */
const Flask = ({ className }: IconProps) =>
  base(
    <>
      <path d="M9 3.5h6" />
      <path d="M10 3.5v5.6l-4.6 8.3A2 2 0 0 0 7.2 20.5h9.6a2 2 0 0 0 1.8-3.1L14 9.1V3.5" />
      <path d="M7.6 15h8.8" />
    </>,
    className,
  )

/** Document — the evidence base. */
const Evidence = ({ className }: IconProps) =>
  base(
    <>
      <path d="M7 3.5h7l5 5v12H7z" />
      <path d="M14 3.5v5h5" />
      <path d="M9.5 13h6" />
      <path d="M9.5 16.5h5" />
    </>,
    className,
  )

const REGISTRY = {
  problem: Search,
  'why-siaya': Pin,
  how: Screen,
  cascade: Cascade,
  innovation: Idea,
  scale: Scale,
  research: Flask,
  evidence: Evidence,
} as const

export type SiteIconName = keyof typeof REGISTRY

/** Render a site icon by key. Falls back to the search glyph for unknown keys
 *  so a new section never ships a blank well. */
export function SiteIcon({ name, className }: { name: string; className?: string }) {
  const Cmp = REGISTRY[name as SiteIconName] ?? Search
  return <Cmp className={className} />
}
