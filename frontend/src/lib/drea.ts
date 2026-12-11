/**
 * Client de Dréa, l'assistante IA de Ludel (UC-26, contrat § 15 du dépôt de Dréa).
 * Rien n'est appelé avant que le visiteur ouvre la fenêtre (Turnstile retiré le 2026-12-11).
 */

export const DREA_URL = (import.meta.env.VITE_DREA_URL as string | undefined)?.replace(/\/$/, '') || 'https://drea.topanoulucio.workers.dev'
/** VITE_DREA_ACTIVE="false" cache la bulle (fonction désactivée). */
export const dreaActive = import.meta.env.VITE_DREA_ACTIVE !== 'false'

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

// ─── API ────────────────────────────────────────────────────────────────────

/** Ouvre (ou reprend) la session ; renvoie le message d'accueil. */
export async function ouvrirSession(): Promise<string> {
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
  const r = await appeler<{ accueil: string } & Session>('POST', 'session', {})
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
