import { useRef } from 'react'
import { gsap, useGSAP, useReducedMotion, onAnchorClick } from '@/lib/motion'
import { site } from '@/config/portfolio'
import { Brand } from '@/components/brand'
import { Icon } from '@/components/icon'
import { Typing } from '@/components/typing'
import { Waves } from '@/components/waves'

const isExternal = (href: string) => /^https?:\/\//.test(href)

/**
 * Chapitre 1 : bandeau « nuit » repris du README — nom en dégradé, accroche,
 * lignes tapées en Fira Code, liens rapides, vagues qui dérivent vers le contenu.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(() => {
    if (reduced || !root.current) return
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.from('[data-line] > span', { yPercent: 110, duration: 1.2, stagger: 0.08 })
      .from('[data-fade]', { opacity: 0, y: 18, duration: 1, stagger: 0.08 }, 0.35)
    // Léger parallaxe au défilement
    gsap.to('[data-name]', { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
  }, { scope: root, dependencies: [reduced] })

  return (
    <header ref={root} id="haut" data-chapter="Accueil" className="night relative flex min-h-svh flex-col overflow-hidden px-[clamp(1.2rem,4vw,4rem)] pb-[clamp(6rem,12vw,10rem)] pt-[calc(env(safe-area-inset-top,0px)+1.2rem)]">
      <div aria-hidden="true" className="dots absolute inset-0" />

      <nav data-fade aria-label="Navigation principale" className="relative z-10 flex items-center justify-between gap-4">
        <Brand />
        <ul className="flex items-center gap-1 font-mono text-sm sm:gap-2">
          {[['#apropos', 'à propos'], ['#projets', 'projets'], ['#contact', 'contact']].map(([href, label]) => (
            <li key={href} className="hidden sm:block">
              <a href={href} onClick={onAnchorClick} className="rounded-lg px-3 py-2 text-muted transition-colors hover:bg-white/5 hover:text-head">
                <span className="text-blue">./</span>{label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" onClick={onAnchorClick} className="ml-2 inline-flex items-center gap-2 rounded-lg bg-blue px-4 py-2 font-semibold text-night transition-transform hover:-translate-y-0.5">
              Me contacter
            </a>
          </li>
        </ul>
      </nav>

      <div className="relative z-10 my-auto pt-16">
        <p data-fade className="kicker mb-6 flex items-center gap-3">
          <span className="relative flex size-2.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-green opacity-60" /><span className="relative inline-flex size-2.5 rounded-full bg-green" /></span>
          {site.nickname ? `${site.firstName} « ${site.nickname} »` : site.firstName}{site.country && ` · basé au ${site.country}`}
        </p>

        <h1 data-name className="font-display text-[clamp(3.4rem,13vw,12rem)] font-extrabold leading-[0.88] tracking-[-0.045em]">
          <span data-line className="block overflow-hidden pb-[0.06em]"><span className="grad-text inline-block">{site.firstName}</span></span>
          <span data-line className="block overflow-hidden pb-[0.06em]"><span className="grad-text inline-block">{site.lastName.toUpperCase()}</span></span>
        </h1>

        <p data-fade className="mt-6 font-display text-[clamp(1.2rem,2.6vw,2rem)] font-semibold text-head">
          {site.tagline.split('·').map((t, i, all) => (
            <span key={i}>{t.trim()}{i < all.length - 1 && <> <span className="text-blue">·</span> </>}</span>
          ))}
        </p>

        <div data-fade className="mt-5 min-h-[1.8em] font-mono text-[clamp(1rem,1.8vw,1.3rem)] text-fg">
          <Typing lines={site.typing} />
        </div>

        <div data-fade className="mt-10 flex flex-wrap gap-3">
          <a href="#projets" onClick={onAnchorClick} className="inline-flex items-center gap-2 rounded-xl bg-head px-5 py-3 font-semibold text-night transition-transform hover:-translate-y-0.5">
            Voir mes projets <Icon name="arrow" className="size-5" />
          </a>
          {site.links.map((l) => (
            <a key={l.href} href={l.href} {...(isExternal(l.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="card inline-flex items-center gap-2 rounded-xl px-5 py-3 font-medium text-head transition-transform hover:-translate-y-0.5">
              <Icon name={l.icon} className="size-5" />{l.label}<span className="sr-only">(nouvel onglet)</span>
            </a>
          ))}
          <a href={`mailto:${site.email}`} className="card inline-flex items-center gap-2 rounded-xl px-5 py-3 font-medium text-head transition-transform hover:-translate-y-0.5">
            <Icon name="mail" className="size-5" />E-mail
          </a>
        </div>
      </div>

      <Waves />
    </header>
  )
}
