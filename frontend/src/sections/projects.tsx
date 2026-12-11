import { useRef, type CSSProperties } from 'react'
import { gsap, useGSAP, prefersReducedMotion, onAnchorClick, revealTitle } from '@/lib/motion'
import { moreProjects, projects, projectsTitle, type Link, type Project } from '@/config/portfolio'
import { Icon } from '@/components/icon'
import { SectionTitle } from '@/components/section-title'
import { cn } from '@/lib/utils'

/** Événement écouté par le formulaire de contact pour se préremplir. */
export const ASK_EVENT = 'portfolio:ask'

const isExternal = (href?: string) => !!href && /^https?:\/\//.test(href)

function ProjectLink({ l, primary }: { l: Link; primary: boolean }) {
  const external = isExternal(l.href)
  return (
    <a
      href={l.href ?? '#contact'}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onClick={(e) => {
        if (l.ask) window.dispatchEvent(new CustomEvent(ASK_EVENT, { detail: l.ask }))
        if (!external) onAnchorClick(e)
      }}
      className={cn(
        'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-medium transition-transform duration-200 hover:-translate-y-0.5',
        primary ? 'bg-[var(--acc)] text-white dark:text-night' : 'border border-line bg-field text-head',
      )}
    >
      <Icon name={l.icon} className="size-[1.15em]" />{l.label}
      {external && <span className="sr-only">(nouvel onglet)</span>}
    </a>
  )
}

function ProjectCard({ p, wide }: { p: Project; wide: boolean }) {
  return (
    <article
      data-card
      aria-labelledby={`p-${p.id}`}
      style={{ '--acc': `var(--${p.accent})` } as CSSProperties}
      className={cn('card group relative flex flex-col overflow-hidden rounded-2xl', wide && 'md:col-span-2')}
    >
      {/* Barre de fenêtre */}
      <div className="flex items-center gap-2 border-b border-line px-5 py-3 font-mono text-xs text-muted">
        <span className="size-2.5 rounded-full bg-[var(--acc)]" />
        <span>~/projets/{p.id}</span>
        <span aria-hidden="true" className="ml-auto h-px flex-1 origin-left scale-x-0 bg-[var(--acc)] opacity-60 transition-transform duration-700 group-hover:scale-x-100" />
      </div>

      {p.image && <img src={p.image} alt={`Aperçu de ${p.title}`} loading="lazy" className="aspect-[16/9] w-full border-b border-line object-cover" />}

      <div className={cn('flex flex-1 flex-col gap-6 p-6 md:p-8', wide && 'lg:grid lg:grid-cols-[1.3fr_1fr] lg:gap-12')}>
        <div>
          <div className="mb-5 flex items-center gap-4">
            <span className="grid size-12 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--acc)_16%,transparent)] text-[var(--acc)]">
              <Icon name={p.icon} className="size-6" />
            </span>
            <h3 id={`p-${p.id}`} className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-extrabold">{p.title}</h3>
          </div>
          <p className="max-w-[52ch] text-[1.02rem] text-fg">{p.text}</p>
          {p.tags.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
              {p.tags.map((t) => <li key={t} className="rounded-md border border-line px-2.5 py-0.5 font-mono text-[0.8rem] text-muted">{t}</li>)}
            </ul>
          )}
        </div>

        <div className="mt-auto flex flex-col gap-5 lg:mt-0">
          {p.metrics.length > 0 && (
            <dl className="grid grid-cols-2 gap-3">
              {p.metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse rounded-xl border border-line bg-field px-4 py-3">
                  <dt className="mt-1 text-sm text-muted">{m.label}</dt>
                  <dd data-count={/^\d+$/.test(m.value) ? m.value : undefined} className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-none tabular-nums text-[var(--acc)]">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {p.notes.length > 0 && (
            <ul className="grid gap-1.5 font-mono text-[0.86rem] text-muted">
              {p.notes.map((n) => <li key={n}><span className="text-[var(--acc)]">✓</span> {n}</li>)}
            </ul>
          )}
          {p.links.length > 0 && (
            <div className="flex flex-wrap gap-2.5">
              {p.links.map((l, i) => <ProjectLink key={l.label} l={l} primary={i === 0} />)}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

/** Chapitre 5 : projets phares en grille, chiffres qui comptent au défilement. */
export function Projects() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return
    revealTitle()
    gsap.utils.toArray<HTMLElement>('[data-card]').forEach((card) => {
      gsap.from(card, { y: 80, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: card, start: 'top 90%' } })
      card.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count)
        const v = { n: 0 }
        gsap.to(v, { n: target, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' }, onUpdate: () => { el.textContent = String(Math.round(v.n)) } })
      })
    })
  }, { scope: root })

  return (
    <section ref={root} id="projets" data-chapter="Projets" aria-labelledby="projects-title" className="bg-bg2 px-[clamp(1.2rem,4vw,4rem)] py-[clamp(5rem,11vw,8rem)]">
      <SectionTitle id="projects-title" kicker="// 04 — réalisations" title={projectsTitle} />
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => <ProjectCard key={p.id} p={p} wide={i === 0} />)}
        {moreProjects && (
          <a
            data-card
            href={moreProjects.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex min-h-64 flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-line p-6 transition-colors hover:border-blue md:p-8"
          >
            <Icon name="folder" className="size-9 text-blue" />
            <div>
              <h3 className="text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold">{moreProjects.title}</h3>
              <p className="mt-2 max-w-[40ch] text-muted">{moreProjects.text}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-mono text-sm text-blue">
                {moreProjects.label}<Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="sr-only">(nouvel onglet)</span>
            </div>
          </a>
        )}
      </div>
    </section>
  )
}
