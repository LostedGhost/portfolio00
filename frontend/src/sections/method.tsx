import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion, revealTitle } from '@/lib/motion'
import { method } from '@/config/portfolio'
import { SectionTitle } from '@/components/section-title'

/** Chapitre 6 : la méthode spec-first, un pipeline qui se remplit au défilement. */
export function Method() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return
    revealTitle()
    gsap.fromTo('[data-line]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-steps]', start: 'top 70%', end: 'bottom 65%', scrub: true } })
    gsap.utils.toArray<HTMLElement>('[data-step]').forEach((s) => {
      gsap.from(s, { x: 40, opacity: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 85%' } })
    })
  }, { scope: root })

  return (
    <section ref={root} id="methode" data-chapter="Méthode" aria-labelledby="method-title" className="px-[clamp(1.2rem,4vw,4rem)] py-[clamp(5rem,11vw,8rem)]">
      <div className="grid gap-[clamp(2rem,5vw,5rem)] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionTitle id="method-title" kicker="// 05 — méthode" title={method.title} className="mb-6" />
          <p className="max-w-[40ch] text-[clamp(1.05rem,1.6vw,1.25rem)] text-muted">{method.lead}</p>
        </div>

        <ol data-steps className="relative grid gap-4 pl-12">
          <span aria-hidden="true" className="absolute bottom-6 left-[1.05rem] top-6 w-0.5 bg-line" />
          <span data-line aria-hidden="true" className="absolute bottom-6 left-[1.05rem] top-6 w-0.5 origin-top bg-gradient-to-b from-blue via-violet to-green" />
          {method.steps.map((s, i) => (
            <li key={s.title} data-step className="card relative rounded-2xl px-6 py-5">
              <span aria-hidden="true" className="absolute -left-12 top-5 grid size-9 place-items-center rounded-full border-2 border-blue bg-bg font-mono text-sm font-semibold text-blue">{i + 1}</span>
              <h3 className="text-[clamp(1.2rem,2.2vw,1.6rem)] font-bold"><span className="sr-only">Étape {i + 1} : </span>{s.title}</h3>
              <p className="mt-1.5 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
