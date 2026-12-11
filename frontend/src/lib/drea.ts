/**
 * Client de Dréa, l'assistante IA de Ludel (UC-26, contrat § 15 du dépôt de Dréa).
 * Rien n'est appelé avant que le visiteur ouvre la fenêtre ; Turnstile n'est chargé qu'à ce moment.
 */

export const DREA_URL = (import.meta.env.VITE_DREA_URL as string | undefined)?.replace(/\/$/, '') || 'https://drea.topanoulucio.workers.dev'
/** Clé de site Turnstile du widget « drea-portfolio » : publique par nature (le secret reste dans le Worker). */
export const TURNSTILE_SITE_KEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined) ?? '0x4AAAAAAGq95tkZIRypaFQW'
/** Clé vide (VITE_TURNSTILE_SITE_KEY="") : la bulle n'apparaît pas (fonction désactivée). */
export const dreaActive = TURNSTILE_SITE_KEY.length > 0

const CLE_SESSION = 'drea-portfolio'

export interface MessageDrea { role: 'visiteur' | 'drea'; texte: string }
export interface Proposition { prenom: string; contact: string; besoin: string }

export class ErreurDrea extends Error {
  readonly statut: number
  constructor(statut: number, message: string) {
    super(message)
    this.statut = statut
  }
}

interface Session { jeton: string; expire_le: string }

function lireSession(): Session | null {
  try {
    const s = JSON.parse(localStorage.getItem(CLE_SESSION) ?? 'null') as Session | null
    return s && typeof s.jeton === 'string' && Date.parse(s.expire_le) > Date.now() ? s : null
  } catch {
    return null
  }
}

function ecrireSession(s: Session | null) {
  try {
    if (s) localStorage.setItem(CLE_SESSION, JSON.stringify(s))
    else localStorage.removeItem(CLE_SESSION)
  } catch {
    /* stockage indisponible (navigation privée stricte) : session limitée à l'onglet */
  }
}

let sessionMemoire: Session | null = null
const session = () => sessionMemoire ?? lireSession()

const MESSAGE_GENERIQUE = 'Je ne peux pas répondre pour le moment. Écrivez à Ludel depuis le formulaire de contact.'

async function appeler<T>(methode: string, chemin: string, corps?: unknown): Promise<T> {
  const s = session()
  let reponse: Response
  try {
    reponse = await fetch(`${DREA_URL}/portfolio/${chemin}`, {
      method: methode,
      headers: {
        ...(corps !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(s ? { Authorization: `Bearer ${s.jeton}` } : {}),
      },
      body: corps === undefined ? undefined : JSON.stringify(corps),
    })
  } catch {
    throw new ErreurDrea(0, 'Connexion impossible. Vérifiez votre réseau et réessayez.')
  }
  if (reponse.status === 204) return undefined as T
  const donnees = (await reponse.json().catch(() => ({}))) as Record<string, unknown>
  if (!reponse.ok) {
    if (reponse.status === 401) {
      sessionMemoire = null
      ecrireSession(null)
    }
    throw new ErreurDrea(reponse.status, typeof donnees.message === 'string' ? donnees.message : MESSAGE_GENERIQUE)
  }
  return donnees as T
}

// ─── Turnstile (chargé au premier clic) ─────────────────────────────────────

interface Turnstile {
  render(el: HTMLElement, options: Record<string, unknown>): string
  remove(id: string): void
}
declare global {
  interface Window { turnstile?: Turnstile }
}

let chargement: Promise<Turnstile> | null = null
function chargerTurnstile(): Promise<Turnstile> {
  chargement ??= new Promise((resoudre, rejeter) => {
    if (window.turnstile) return resoudre(window.turnstile)
    const script = document.createElement('script')
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.async = true
    script.onload = () => (window.turnstile ? resoudre(window.turnstile) : rejeter(new Error('turnstile')))
    script.onerror = () => {
      chargement = null
      rejeter(new Error('turnstile'))
    }
    document.head.appendChild(script)
  })
  return chargement
}

/** Défi Turnstile dans `conteneur` (visible seulement si une interaction est nécessaire). */
async function jetonTurnstile(conteneur: HTMLElement): Promise<string> {
  const turnstile = await chargerTurnstile()
  return new Promise((resoudre, rejeter) => {
    const id = turnstile.render(conteneur, {
      sitekey: TURNSTILE_SITE_KEY,
      appearance: 'interaction-only',
      action: 'drea-portfolio',
      language: 'fr',
      callback: (jeton: string) => {
        resoudre(jeton)
        setTimeout(() => turnstile.remove(id), 0)
      },
      'error-callback': () => rejeter(new ErreurDrea(403, 'La vérification anti-robot a échoué. Rechargez la page et réessayez.')),
    })
  })
}

// ─── API ────────────────────────────────────────────────────────────────────

/** Ouvre (ou reprend) la session ; renvoie le message d'accueil. */
export async function ouvrirSession(conteneurDefi: HTMLElement): Promise<string> {
  if (session()) {
    try {
      const r = await appeler<{ accueil: string } & Session>('POST', 'session', {})
      sessionMemoire = { jeton: r.jeton, expire_le: r.expire_le }
      ecrireSession(sessionMemoire)
      return r.accueil
    } catch (e) {
      if (!(e instanceof ErreurDrea) || e.statut !== 401) throw e
    }
  }
  const turnstile = await jetonTurnstile(conteneurDefi)
  const r = await appeler<{ accueil: string } & Session>('POST', 'session', { turnstile })
  sessionMemoire = { jeton: r.jeton, expire_le: r.expire_le }
  ecrireSession(sessionMemoire)
  return r.accueil
}

export async function lireFil(): Promise<{ messages: MessageDrea[]; prospectEnvoye: boolean }> {
  const r = await appeler<{ messages: { role: MessageDrea['role']; texte: string }[]; prospect_envoye: boolean }>('GET', 'fil')
  return { messages: r.messages.map((m) => ({ role: m.role, texte: m.texte })), prospectEnvoye: r.prospect_envoye }
}

export function envoyerMessage(texte: string): Promise<{ reponse: string; proposition?: Proposition }> {
  return appeler('POST', 'message', { texte })
}

export function envoyerProspect(p: Proposition): Promise<{ ok: true }> {
  return appeler('POST', 'prospect', { ...p, accord: true })
}

export async function effacerConversation(): Promise<void> {
  await appeler('DELETE', 'session')
  sessionMemoire = null
  ecrireSession(null)
}
