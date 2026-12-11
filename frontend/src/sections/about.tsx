import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion, revealTitle } from '@/lib/motion'
import { about, site, stack } from '@/config/portfolio'
import { ScrollTextReveal } from '@/components/scroll-text-reveal'
import { SectionTitle } from '@/components/section-title'

/** Fenêtre de terminal : `whoami` construit à partir des données (affichée sans photo). */
function WhoAmI() {
  const rows: [string, string][] = [
    ['nom', `${site.firstName} ${site.lastName}`],
    ...(site.nickname ? [['alias', site.nickname] as [string, string]] : []),
    ['rôle', site.role],
    ...(site.country ? [['pays', site.country] as [string, string]] : []),
    ['domaines', stack.domains.map((d) => d.domain).join(', ')],
  ]
  return (
    <div className="card overflow-hidden rounded-2xl font-mono text-[0.92rem] leading-relaxed">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-[#f7768e]" /><span className="size-3 rounded-full bg-[#e0af68]" /><span className="size-3 rounded-full bg-[#9ece6a]" />
        <span className="ml-3 text-xs text-muted">~/{site.firstName.toLowerCase()}</span>
      </div>
      <div className="p-5">
        <p><span className="text-green">❯</span> <span className="text-head">whoami</span></p>
        <dl className="mt-3 grid gap-1.5">
          {rows.map(([k, v]) => (
            <div key={k} data-row className="grid grid-cols-[6.5rem_1fr] gap-3">
              <dt className="text-violet">{k}</dt>
              <dd className="text-fg">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3"><span className="text-green">❯</span> <span className="caret inline-block h-[1.05em] w-[0.55ch] translate-y-[0.18em] bg-blue" /></p>
      </div>
    </div>
  )
}

/** Chapitre 2 : « Qui suis-je ? » — paragraphes du README révélés au défilement. */
export function About() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return
    revealTitle()
    gsap.from('[data-side]', { y: 70, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '[data-side]', start: 'top 88%' } })
    gsap.from('[data-row]', { x: -16, opacity: 0, duration: 0.6, ease: 'power2.out', stagger: 0.12, scrollTrigger: { trigger: '[data-side]', start: 'top 75%' } })
  }, { scope: root })

  return (
    <section ref={root} id="apropos" data-chapter="À propos" aria-labelledby="about-title" className="px-[clamp(1.2rem,4vw,4rem)] py-[clamp(5rem,11vw,8rem)]">
      <SectionTitle id="about-title" kicker="// 01 — à propos" title={about.title} />
      <div className="grid items-start gap-[clamp(2rem,5vw,5rem)] lg:grid-cols-[1.25fr_0.75fr]">
        <div className="grid gap-6">
          {about.paragraphs.map((p, i) => (
            <ScrollTextReveal key={i} text={p} className={i === 0 ? 'text-[clamp(1.25rem,2.3vw,1.75rem)] leading-snug text-head' : 'max-w-[44em] text-[clamp(1.05rem,1.6vw,1.25rem)]'} />
          ))}
        </div>
        <div data-side className="lg:sticky lg:top-24">
          {site.photo
            ? <img src={site.photo} alt={`${site.firstName} ${site.lastName}`} className="card aspect-[4/5] w-full rounded-2xl object-cover" />
            : <WhoAmI />}
        </div>
      </div>
    </section>
  )
}
