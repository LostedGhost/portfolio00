import { cn } from '@/lib/utils'

/** Une période de vague (1440 px), répétée deux fois pour boucler sans couture. */
const crest = (y: number, amp: number) =>
  `C180 ${y - amp} 540 ${y - amp} 720 ${y} S1260 ${y + amp} 1440 ${y}`
const shifted = (d: string) => d.replace(/(\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${Number(x) + 1440} ${y}`)
/** Ligne de crête seule (deux périodes). */
const line = (y: number, amp: number) => {
  const c = crest(y, amp)
  return `M0 ${y} ${c} ${shifted(c)}`
}
/** Crête fermée vers le bas (zone remplie). */
const path = (y: number, amp: number) => `${line(y, amp)} L2880 121 L0 121Z`

/**
 * Vagues qui dérivent lentement, en écho à l'en-tête « capsule » du README.
 * Remplies avec la couleur du fond de page : posées en bas d'un bandeau sombre,
 * elles font la transition avec le contenu (`flip` pour le haut du pied de page).
 */
export function Waves({ flip = false, className }: { flip?: boolean; className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-x-0 h-[clamp(3.5rem,8vw,7rem)] overflow-hidden', flip ? '-top-px rotate-180' : '-bottom-px', className)}>
      <svg viewBox="0 0 2880 120" preserveAspectRatio="none" className="wave wave-slow absolute inset-y-0 left-0 h-full w-[200%] opacity-60">
        <path d={line(60, 34)} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" className="stroke-blue" />
      </svg>
      <svg viewBox="0 0 2880 121" preserveAspectRatio="none" className="wave absolute inset-y-0 left-0 h-full w-[200%]">
        <path d={path(74, 26)} className="fill-bg" />
      </svg>
    </div>
  )
}
