import { useI18n } from '../i18n/I18nContext'
import {
  ASSUMPTIONS,
  CASCADE,
  CASCADE_NOTE,
  COLUMNS,
  IMPACT,
  LOOP,
  SPHERES,
  TOC_INTRO,
  type Sphere,
} from '../site/toc'

// Sphere → surface tint. A single green-saturation gradient (control darkest →
// interest lightest) communicates the accountability ceiling at a glance,
// staying on-brand (gold is reserved for the funder CTA elsewhere).
const SPHERE_TINT: Record<Sphere, string> = {
  control: 'bg-brand/10 ring-1 ring-inset ring-brand/15',
  influence: 'bg-brand/[0.055] ring-1 ring-inset ring-brand/10',
  interest: 'bg-gray-50 ring-1 ring-inset ring-gray-100',
}
const SPHERE_DOT: Record<Sphere, string> = {
  control: 'bg-brand',
  influence: 'bg-brand/55',
  interest: 'bg-gray-300',
}

/** Circular-arrow mark for the data feedback loop. */
function LoopMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 11a8 8 0 0 0-14.3-4.9M4 5v3.5h3.5" />
      <path d="M4 13a8 8 0 0 0 14.3 4.9M20 19v-3.5h-3.5" />
    </svg>
  )
}

/** The Theory of Change diagram: a five-level causal spine read across three
 *  spheres of accountability, the WHO-HEARTS care cascade as the delivery spine,
 *  and a data feedback loop. Real text (not baked SVG) so it reflows for Swahili
 *  and stays legible and accessible. Stacks cleanly on mobile. */
export function TheoryOfChange() {
  const { lang } = useI18n()

  return (
    <div className="space-y-6">
      {/* Impact — the "dream" */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-dark p-6 text-white shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
            {lang === 'sw' ? 'Athari tunayolenga' : 'The impact we aim for'}
          </p>
          <p className="mt-2 max-w-3xl text-balance text-lg font-bold leading-snug sm:text-xl">{IMPACT[lang]}</p>
        </div>
      </section>

      <p className="max-w-3xl text-sm leading-relaxed text-gray-600">{TOC_INTRO[lang]}</p>

      {/* Spheres legend */}
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {SPHERES.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-2 text-xs font-semibold text-gray-600">
            <span className={`h-2.5 w-2.5 rounded-full ${SPHERE_DOT[s.key]}`} />
            {s.label[lang]}
          </span>
        ))}
      </div>

      {/* Five-level causal spine */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {COLUMNS.map((col, i) => (
          <div key={i} className={`relative flex flex-col rounded-2xl p-4 ${SPHERE_TINT[col.sphere]}`}>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold tracking-tight text-gray-900">{col.stage[lang]}</h3>
              <span className="text-xs font-bold text-gray-400" aria-hidden="true">
                {i + 1}
              </span>
            </div>
            <span className={`mt-0.5 inline-flex w-fit items-center gap-1.5 text-[11px] font-semibold text-gray-500`}>
              <span className={`h-1.5 w-1.5 rounded-full ${SPHERE_DOT[col.sphere]}`} />
              {SPHERES.find((s) => s.key === col.sphere)?.label[lang]}
            </span>
            <ul className="mt-3 space-y-2">
              {col.items.map((it, j) => (
                <li key={j} className="flex gap-2 text-xs leading-snug text-gray-700">
                  <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-brand/50" />
                  <span>{it[lang]}</span>
                </li>
              ))}
            </ul>
            {/* Flow chevron between columns (desktop only). */}
            {i < COLUMNS.length - 1 ? (
              <span
                className="pointer-events-none absolute -right-[11px] top-1/2 z-10 hidden -translate-y-1/2 text-brand/40 lg:block"
                aria-hidden="true"
              >
                <svg viewBox="0 0 16 24" className="h-5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4l8 8-8 8" />
                </svg>
              </span>
            ) : null}
          </div>
        ))}
      </div>

      {/* Care cascade funnel — the delivery spine */}
      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
        <h3 className="text-sm font-extrabold tracking-tight text-gray-900">
          {lang === 'sw' ? 'Mtiririko wa huduma (WHO-HEARTS)' : 'The care cascade (WHO-HEARTS)'}
        </h3>
        <div className="mt-4 space-y-1.5">
          {CASCADE.map((step, i) => {
            const width = 100 - i * 8 // gentle funnel: 100 → 60
            return (
              <div key={i} className="flex items-center gap-3">
                <div
                  className={`flex min-h-[2.25rem] items-center rounded-lg px-3 text-xs font-bold text-white shadow-sm ${
                    step.goal ? 'bg-risk-green' : 'bg-brand'
                  }`}
                  style={{ width: `${width}%` }}
                >
                  {step.label[lang]}
                </div>
                {i < CASCADE.length - 1 ? (
                  <span className="text-xs text-gray-400" aria-hidden="true">
                    ↓
                  </span>
                ) : null}
              </div>
            )
          })}
        </div>
        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-gray-500">{CASCADE_NOTE[lang]}</p>
      </section>

      {/* The data feedback loop */}
      <section className="flex items-start gap-4 rounded-2xl bg-brand/5 p-5 ring-1 ring-inset ring-brand/15 sm:p-6">
        <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-brand/10 text-brand">
          <LoopMark className="h-6 w-6" />
        </span>
        <div>
          <h3 className="text-base font-extrabold tracking-tight text-gray-900">{LOOP.title[lang]}</h3>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-gray-600">{LOOP.body[lang]}</p>
        </div>
      </section>

      {/* Assumptions — what must hold */}
      <section>
        <h3 className="text-sm font-extrabold tracking-tight text-gray-900">
          {lang === 'sw' ? 'Mawazo ya msingi — yanayopaswa kuwa kweli' : 'Key assumptions — what must hold'}
        </h3>
        <ol className="mt-3 grid gap-3 sm:grid-cols-2">
          {ASSUMPTIONS.map((a) => (
            <li key={a.n} className="flex gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand">
                {a.n}
              </span>
              <span className="text-xs leading-relaxed text-gray-700">{a.text[lang]}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
