import { lazy, Suspense, useRef, useState } from 'react'
import { Icon } from '@/components/icon'
import { dreaActive } from '@/lib/drea'

// La fenêtre (et Turnstile) ne se chargent qu'au premier clic : rien ne pèse sur la page avant.
const DreaFenetre = lazy(() => import('@/components/drea-fenetre'))

/** Bulle discrète « Demandez à Dréa » (UC-26) : rien ne s'ouvre ni ne s'affiche sans clic du visiteur. */
export function DreaBulle() {
  const [ouverte, setOuverte] = useState(false)
  const bouton = useRef<HTMLButtonElement>(null)
  if (!dreaActive) return null

  const fermer = () => {
    setOuverte(false)
    bouton.current?.focus()
  }

  return (
    <>
      {ouverte && (
        <Suspense fallback={null}>
          <DreaFenetre onFermer={fermer} />
        </Suspense>
      )}
      <button
        ref={bouton}
        type="button"
        onClick={() => (ouverte ? fermer() : setOuverte(true))}
        aria-expanded={ouverte}
        aria-haspopup="dialog"
        className="fixed bottom-5 right-4 z-[150] flex items-center gap-2 rounded-full border border-line bg-bg2/95 py-2.5 pl-3 pr-4 text-sm font-semibold text-head shadow-[var(--shadow)] backdrop-blur transition-transform hover:-translate-y-0.5 sm:right-6"
      >
        <span className="grid size-7 place-items-center rounded-full bg-blue text-white" aria-hidden="true">
          <Icon name="bot" className="size-4" />
        </span>
        {ouverte ? 'Fermer' : (
          <>
            <span className="hidden sm:inline">Une question ? Demandez à Dréa</span>
            <span className="sm:hidden">Dréa</span>
          </>
        )}
      </button>
    </>
  )
}
