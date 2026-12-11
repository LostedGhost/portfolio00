import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion, revealTitle } from '@/lib/motion'
import { stack } from '@/config/portfolio'
import { Icon } from '@/components/icon'
import { SectionTitle } from '@/components/section-title'

/** Toutes les technologies, sans doublon, pour le bandeau défilant. */
const allItems = [...new Set(stack.domains.flatMap((d) => d.items))]

/** Chapitre 4 : la stack par domaine (tableau du README) et un bandeau défilant. */
export function Stack() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return
    revealTitle()
    gsap.from('[data-domain]', { y: 40, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.07, scrollTrigger: { trigger: '[data-domains]', start: 'top 85%' } })
  }, { scope: root })

  const row = [...allItems, ...allItems]

  return (
    <section ref={root} id="stack" data-chapter="Stack" aria-labelledby="stack-title" className="py-[clamp(5rem,11vw,8rem)]">
      <div className="px-[clamp(1.2rem,4vw,4rem)]">
        <SectionTitle id="stack-title" kicker="// 03 — outils" title={stack.title} />
        <dl data-domains className="card divide-y divide-line overflow-hidden rounded-2xl">
          {stack.domains.map((d) => (
            <div key={d.domain} data-domain className="grid gap-3 px-5 py-5 transition-colors hover:bg-blue/5 md:grid-cols-[16rem_1fr] md:items-center md:px-8">
              <dt className="flex items-center gap-3 font-display text-lg font-bold text-head">
                <Icon name={d.icon} className="size-6 text-blue" />{d.domain}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {d.items.map((it) => (
                    <li key={it} className="rounded-lg border border-line bg-field px-3 py-1 font-mono text-[0.88rem] text-fg">{it}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="marquee-host relative mt-[clamp(3rem,6vw,5rem)] overflow-hidden border-y border-line py-5" aria-hidden="true">
        <ul className="marquee flex w-max gap-10 font-display text-[clamp(1.5rem,3.4vw,2.6rem)] font-bold tracking-tight text-head">
          {row.map((t, i) => (
            <li key={i} className="flex items-center gap-10 whitespace-nowrap">
              {t}<span className="font-mono text-[0.6em] font-normal text-blue">{'</>'}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
