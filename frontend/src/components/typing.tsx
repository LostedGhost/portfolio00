import { useEffect, useState } from 'react'
import { useReducedMotion } from '@/lib/motion'

/**
 * Lignes tapées puis effacées l'une après l'autre (comme le bandeau du README).
 * Mouvement réduit : la première ligne s'affiche fixe. Les lecteurs d'écran
 * reçoivent toutes les lignes d'un coup, sans le défilement.
 */
export function Typing({ lines, className }: { lines: string[]; className?: string }) {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [count, setCount] = useState(0)
  const [erasing, setErasing] = useState(false)

  useEffect(() => {
    if (reduced || lines.length === 0) return
    const line = lines[index % lines.length]
    let delay = erasing ? 28 : 55
    if (!erasing && count === line.length) delay = 1400
    if (erasing && count === 0) delay = 300
    const t = window.setTimeout(() => {
      if (!erasing && count === line.length) setErasing(true)
      else if (erasing && count === 0) { setErasing(false); setIndex((i) => i + 1) }
      else setCount((c) => c + (erasing ? -1 : 1))
    }, delay)
    return () => window.clearTimeout(t)
  }, [count, erasing, index, lines, reduced])

  if (lines.length === 0) return null
  const shown = reduced ? lines[0] : lines[index % lines.length].slice(0, count)

  return (
    <p className={className}>
      <span className="sr-only">{lines.join('. ')}</span>
      <span aria-hidden="true">
        <span className="text-green">❯</span> {shown}
        <span className="caret ml-0.5 inline-block h-[1.1em] w-[0.55ch] translate-y-[0.18em] bg-blue" />
      </span>
    </p>
  )
}
