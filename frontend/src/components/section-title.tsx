import { cn } from '@/lib/utils'

/**
 * Titre de chapitre : petite étiquette « code » (ex. `// 02`) puis titre découpé en mots,
 * chaque mot étant animable via `[data-word]` (voir useRevealTitle).
 */
export function SectionTitle({ id, kicker, title, className }: { id: string; kicker: string; title: string; className?: string }) {
  return (
    <div className={cn('mb-[clamp(2rem,5vw,3.5rem)]', className)}>
      <p className="kicker mb-3">{kicker}</p>
      <h2 id={id} data-title className="overflow-hidden pb-2 text-[clamp(2.4rem,6.5vw,5.2rem)] font-bold">
        {title.split(' ').map((w, i) => (
          <span key={i} data-word className="mr-[0.25em] inline-block">{w}</span>
        ))}
      </h2>
    </div>
  )
}
