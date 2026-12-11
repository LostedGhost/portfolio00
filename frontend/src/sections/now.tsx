import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion, revealTitle } from '@/lib/motion'
import { now } from '@/config/portfolio'
import { Icon } from '@/components/icon'
import { SectionTitle } from '@/components/section-title'

const accents = ['text-blue', 'text-cyan', 'text-violet', 'text-green', 'text-orange']

/** Chapitre 3 : « En ce moment » — activités en cours, puis l'expérience passée. */
export function Now() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return
    revealTitle()
    gsap.from('[data-item]', { y: 50, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.09, scrollTrigger: { trigger: '[data-items]', start: 'top 85%' } })
  }, { scope: root })

  return (
    <section ref={root} id="maintenant" data-chapter="En ce moment" aria-labelledby="now-title" className="bg-bg2 px-[clamp(1.2rem,4vw,4rem)] py-[clamp(5rem,11vw,8rem)]">
      <SectionTitle id="now-title" kicker="// 02 — en ce moment" title={now.title} />
      <ul data-items className="grid gap-4 md:grid-cols-2">
        {now.items.map((it, i) => (
          <li key={it.title} data-item className="card group relative overflow-hidden rounded-2xl p-6 md:p-8">
            <span aria-hidden="true" className="absolute right-5 top-4 font-mono text-sm text-muted">{String(i + 1).padStart(2, '0')}</span>
            <Icon name={it.icon} className={`mb-5 size-9 ${accents[i % accents.length]} transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`} />
            <h3 className="text-[clamp(1.3rem,2.2vw,1.7rem)] font-bold leading-tight">{it.title}</h3>
            <p className="mt-2 text-muted">{it.text}</p>
          </li>
        ))}
      </ul>
      {now.past && (
        <p className="mt-8 font-mono text-sm text-muted">
          <span className="text-blue">#</span> {now.past.text}{' '}
          {now.past.href
            ? <a href={now.past.href} target="_blank" rel="noopener noreferrer" className="text-head underline decoration-blue decoration-2 underline-offset-4 hover:text-blue">{now.past.label}<span className="sr-only"> (nouvel onglet)</span></a>
            : <span className="text-head">{now.past.label}</span>}.
        </p>
      )}
    </section>
  )
}
