import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Icon } from '@/components/icon'
import { cn } from '@/lib/utils'
import {
  effacerConversation, envoyerMessage, envoyerProspect, ErreurDrea, lireFil, ouvrirSession,
  type MessageDrea, type Proposition,
} from '@/lib/drea'

const TEXTE_MAX = 1000
const vide: Proposition = { prenom: '', contact: '', besoin: '' }

/** Fenêtre de discussion avec Dréa (chargée seulement au premier clic sur la bulle). */
export default function DreaFenetre({ onFermer }: { onFermer: () => void }) {
  const [messages, setMessages] = useState<MessageDrea[]>([])
  const [texte, setTexte] = useState('')
  const [occupee, setOccupee] = useState(true)
  const [erreur, setErreur] = useState('')
  const [fiche, setFiche] = useState<Proposition | null>(null)
  const [prospectEnvoye, setProspectEnvoye] = useState(false)
  const [confirmerEffacement, setConfirmerEffacement] = useState(false)
  const [accord, setAccord] = useState(false)
  const dialogue = useRef<HTMLDivElement>(null)
  const defi = useRef<HTMLDivElement>(null)
  const fil = useRef<HTMLDivElement>(null)
  const saisie = useRef<HTMLTextAreaElement>(null)

  // Ouverture : session (Turnstile si besoin), puis reprise du fil des dernières 24 h.
  useEffect(() => {
    let actif = true
    ;(async () => {
      try {
        const accueil = await ouvrirSession(defi.current!)
        const repris = await lireFil()
        if (!actif) return
        setMessages([{ role: 'drea', texte: accueil }, ...repris.messages])
        setProspectEnvoye(repris.prospectEnvoye)
      } catch (e) {
        if (actif) setErreur(e instanceof ErreurDrea ? e.message : 'Connexion impossible pour le moment.')
      } finally {
        if (actif) {
          setOccupee(false)
          saisie.current?.focus()
        }
      }
    })()
    return () => {
      actif = false
    }
  }, [])

  useEffect(() => {
    fil.current?.scrollTo({ top: fil.current.scrollHeight, behavior: 'smooth' })
  }, [messages, occupee, fiche])

  async function envoyer(e?: FormEvent) {
    e?.preventDefault()
    const t = texte.trim()
    if (!t || occupee) return
    setTexte('')
    setErreur('')
    setMessages((m) => [...m, { role: 'visiteur', texte: t }])
    setOccupee(true)
    try {
      const r = await envoyerMessage(t)
      setMessages((m) => [...m, { role: 'drea', texte: r.reponse }])
      if (r.proposition && !prospectEnvoye) setFiche({ ...vide, ...r.proposition })
    } catch (e) {
      setErreur(e instanceof ErreurDrea ? e.message : 'Une erreur est survenue.')
    } finally {
      setOccupee(false)
      saisie.current?.focus()
    }
  }

  async function transmettre(e: FormEvent) {
    e.preventDefault()
    if (!fiche || !accord) return
    setOccupee(true)
    setErreur('')
    try {
      await envoyerProspect({ prenom: fiche.prenom.trim(), contact: fiche.contact.trim(), besoin: fiche.besoin.trim() })
      setFiche(null)
      setAccord(false)
      setProspectEnvoye(true)
      setMessages((m) => [...m, { role: 'drea', texte: `Merci ${fiche.prenom.trim()} ! Ludel a bien vos coordonnées et vous recontactera.` }])
    } catch (e) {
      if (e instanceof ErreurDrea && e.statut === 409) {
        setFiche(null)
        setProspectEnvoye(true)
      }
      setErreur(e instanceof ErreurDrea ? e.message : 'Envoi impossible pour le moment.')
    } finally {
      setOccupee(false)
    }
  }

  async function effacer() {
    setOccupee(true)
    try {
      await effacerConversation()
      onFermer()
    } catch (e) {
      setErreur(e instanceof ErreurDrea ? e.message : 'Effacement impossible pour le moment.')
      setOccupee(false)
    }
  }

  // Échap ferme ; la tabulation reste dans la fenêtre tant qu'elle est ouverte.
  function clavier(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Escape') {
      e.stopPropagation()
      onFermer()
      return
    }
    if (e.key !== 'Tab' || !dialogue.current) return
    const focusables = [...dialogue.current.querySelectorAll<HTMLElement>('button:not([disabled]), textarea:not([disabled]), input:not([disabled]), a[href]')]
    if (focusables.length === 0) return
    const premier = focusables[0]!
    const dernier = focusables[focusables.length - 1]!
    if (e.shiftKey && document.activeElement === premier) {
      e.preventDefault()
      dernier.focus()
    } else if (!e.shiftKey && document.activeElement === dernier) {
      e.preventDefault()
      premier.focus()
    }
  }

  return (
    <div
      ref={dialogue}
      role="dialog"
      aria-modal="true"
      aria-labelledby="drea-titre"
      onKeyDown={clavier}
      data-lenis-prevent
      className="fixed bottom-24 right-4 z-[150] flex h-[min(36rem,calc(100dvh-8rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-bg shadow-[var(--shadow)] sm:right-6"
    >
      <header className="flex items-center gap-3 border-b border-line bg-bg2 px-4 py-3">
        <span className="grid size-9 place-items-center rounded-full bg-blue text-white" aria-hidden="true">
          <Icon name="bot" className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="drea-titre" className="font-display text-base font-semibold text-head">Dréa</h2>
          <p className="text-xs text-muted">Assistante IA de Ludel</p>
        </div>
        <button type="button" onClick={onFermer} className="rounded-lg p-2 text-muted hover:bg-surface hover:text-head" aria-label="Fermer la discussion">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </header>

      <div ref={fil} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite" aria-busy={occupee}>
        {messages.map((m, i) => (
          <p
            key={i}
            className={cn(
              'max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
              m.role === 'drea' ? 'rounded-bl-sm bg-bg2 text-fg' : 'ml-auto rounded-br-sm bg-blue text-white',
            )}
          >
            <span className="sr-only">{m.role === 'drea' ? 'Dréa : ' : 'Vous : '}</span>
            {m.texte}
          </p>
        ))}
        {occupee && (
          <p className="flex w-fit items-center gap-1 rounded-2xl bg-bg2 px-3.5 py-3" aria-label="Dréa écrit…">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${i * 150}ms` }} />
            ))}
          </p>
        )}
        <div ref={defi} />

        {fiche && (
          <form onSubmit={transmettre} className="space-y-2 rounded-xl border border-line bg-surface p-3 text-sm" aria-label="Être recontacté par Ludel">
            <p className="font-semibold text-head">Être recontacté par Ludel</p>
            <p className="text-xs text-muted">Vérifiez ces informations : elles seront transmises à Ludel seulement si vous cliquez sur « Envoyer à Ludel ».</p>
            {([
              ['prenom', 'Prénom', 60, 'text', 'given-name'],
              ['contact', 'E-mail ou téléphone', 120, 'text', 'email'],
            ] as const).map(([champ, libelle, max, type, auto]) => (
              <label key={champ} className="block">
                <span className="text-xs text-muted">{libelle}</span>
                <input
                  type={type}
                  required
                  maxLength={max}
                  autoComplete={auto}
                  value={fiche[champ]}
                  onChange={(e) => setFiche({ ...fiche, [champ]: e.target.value })}
                  className="mt-0.5 w-full rounded-lg border border-line bg-field px-2.5 py-1.5 text-fg"
                />
              </label>
            ))}
            <label className="block">
              <span className="text-xs text-muted">Votre besoin</span>
              <textarea
                required
                maxLength={1000}
                rows={2}
                value={fiche.besoin}
                onChange={(e) => setFiche({ ...fiche, besoin: e.target.value })}
                className="mt-0.5 w-full resize-none rounded-lg border border-line bg-field px-2.5 py-1.5 text-fg"
              />
            </label>
            <label className="flex items-start gap-2 text-xs text-muted">
              <input type="checkbox" required checked={accord} onChange={(e) => setAccord(e.target.checked)} className="mt-0.5" />
              <span>J'accepte que ces informations soient transmises à Ludel pour qu'il me recontacte. Elles sont gardées 12 mois au plus ; « Effacer ma conversation » les supprime.</span>
            </label>
            <div className="flex gap-2 pt-1">
              <button type="submit" disabled={occupee || !accord} className="rounded-lg bg-blue px-3 py-1.5 font-semibold text-white disabled:opacity-60">Envoyer à Ludel</button>
              <button type="button" onClick={() => setFiche(null)} className="rounded-lg px-3 py-1.5 text-muted hover:text-head">Non merci</button>
            </div>
          </form>
        )}

        {erreur && <p role="alert" className="rounded-lg border border-orange/40 px-3 py-2 text-sm text-orange">{erreur}</p>}
      </div>

      <form onSubmit={envoyer} className="border-t border-line bg-bg2 p-3">
        <div className="flex items-end gap-2">
          <label htmlFor="drea-saisie" className="sr-only">Votre message à Dréa</label>
          <textarea
            id="drea-saisie"
            ref={saisie}
            rows={1}
            maxLength={TEXTE_MAX}
            value={texte}
            onChange={(e) => setTexte(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                void envoyer()
              }
            }}
            placeholder="Votre question…"
            className="max-h-28 min-h-10 flex-1 resize-none rounded-xl border border-line bg-field px-3 py-2 text-sm text-fg"
          />
          <button type="submit" disabled={occupee || !texte.trim()} className="grid size-10 place-items-center rounded-xl bg-blue text-white disabled:opacity-50" aria-label="Envoyer">
            <Icon name="send" className="size-4" />
          </button>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[0.7rem] text-muted">
          <span>Assistante IA (modèles hébergés hors du Bénin). Vos messages sont gardés 30 jours ; n'y mettez pas de données sensibles.</span>
          <span className="flex gap-3">
            {!prospectEnvoye && !fiche && (
              <button type="button" onClick={() => setFiche({ ...vide })} className="underline underline-offset-2 hover:text-head">Être recontacté</button>
            )}
            {confirmerEffacement ? (
              <button type="button" onClick={() => void effacer()} className="font-semibold text-orange underline underline-offset-2">Confirmer l'effacement</button>
            ) : (
              <button type="button" onClick={() => setConfirmerEffacement(true)} className="underline underline-offset-2 hover:text-head">Effacer ma conversation</button>
            )}
          </span>
        </div>
      </form>
    </div>
  )
}
