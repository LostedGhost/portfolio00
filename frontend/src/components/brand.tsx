import { site } from '@/config/portfolio'
import { cn } from '@/lib/utils'

/** Pastille de marque : logo si renseigné dans la config, sinon initiales en Fira Code. */
export function Brand({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Logo de ${site.firstName} ${site.lastName}`}
      className={cn('grid size-12 place-items-center overflow-hidden rounded-xl border border-line bg-surface font-mono text-base font-semibold text-blue', className)}
    >
      {site.logo ? <img src={site.logo} alt="" className="size-full object-cover" /> : <span>&lt;{site.initials}/&gt;</span>}
    </div>
  )
}
