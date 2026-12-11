import { useEffect } from 'react'
import { useReducedMotion, useSmoothScroll } from '@/lib/motion'
import { Hero } from '@/sections/hero'
import { About } from '@/sections/about'
import { Now } from '@/sections/now'
import { Stack } from '@/sections/stack'
import { Projects } from '@/sections/projects'
import { Method } from '@/sections/method'
import { Stats } from '@/sections/stats'
import { ContactFooter } from '@/sections/contact-footer'
import { ProgressRail } from '@/components/progress-rail'
import { site } from '@/config/portfolio'
import { DreaBulle } from '@/components/drea-bulle'

export default function App() {
  const reduced = useReducedMotion()
  useSmoothScroll(!reduced)

  // Titre et description de l'onglet issus du fichier de données
  useEffect(() => {
    document.title = `${site.firstName} ${site.lastName} — ${site.tagline}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', `Portfolio de ${site.firstName} ${site.lastName} : ${site.role}${site.country ? `, ${site.country}` : ''}.`)
  }, [])

  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-blue focus:px-4 focus:py-2 focus:font-semibold focus:text-white">
        Aller au contenu
      </a>
      <ProgressRail />
      <Hero />
      <main id="contenu">
        <About />
        <Now />
        <Stack />
        <Projects />
        <Method />
        <Stats />
      </main>
      <ContactFooter />
      <DreaBulle />
    </>
  )
}
