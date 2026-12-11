import { useRef, useState } from 'react'
import { gsap, useGSAP, prefersReducedMotion, revealTitle } from '@/lib/motion'
import { stats } from '@/config/portfolio'
import { SectionTitle } from '@/components/section-title'

/**
 * Chapitre 7 : la carte de statistiques GitHub (SVG généré par le dépôt de profil).
 * Si l'image ne se charge pas, la section disparaît plutôt que d'afficher un cadre vide.
 */
export function Stats() {
  const root = useRef<HTMLElement>(null)
  const [failed, setFailed] = useState(false)

  useGSAP(() => {
    if (prefersReducedMotion() || !stats) return
    revealTitle()
    gsap.from('[data-stats]', { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '[data-stats]', start: 'top 90%' } })
  }, { scope: root })

  if (!stats || failed) return null

  return (
    <section ref={root} id="stats" aria-labelledby="stats-title" className="bg-bg2 px-[clamp(1.2rem,4vw,4rem)] py-[clamp(5rem,11vw,8rem)]">
      <SectionTitle id="stats-title" kicker="// 06 — activité" title={stats.title} />
      <div data-stats className="card mx-auto max-w-4xl rounded-2xl bg-white p-4 md:p-8 dark:bg-[#f6f8fa]">
        <img src={stats.image} alt={stats.alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className="mx-auto h-auto w-full max-w-[480px]" />
      </div>
    </section>
  )
}
