/**
 * Données du portfolio, lues au démarrage depuis `public/data/portfolio.js`
 * (fichier JS brut qui définit `window.PORTFOLIO`, chargé par index.html avant l'application).
 *
 * Ce module vérifie et normalise ces données, puis les expose avec des types stricts :
 * les sections importent `site`, `about`, `projects`… sans savoir d'où elles viennent.
 * Pour modifier le contenu, éditez public/data/portfolio.js — pas ce fichier.
 */
import { iconNames, type IconName } from '@/components/icon'

export type Accent = 'blue' | 'cyan' | 'violet' | 'green' | 'orange'
export type Link = { label: string; icon: IconName; href?: string; ask?: string }
export type SiteLink = { label: string; href: string; icon: IconName }
export type NowItem = { icon: IconName; title: string; text: string }
export type StackDomain = { icon: IconName; domain: string; items: string[] }
export type Metric = { value: string; label: string }
export type Project = {
  id: string
  title: string
  icon: IconName
  accent: Accent
  text: string
  metrics: Metric[]
  notes: string[]
  tags: string[]
  /** Sans `href`, un lien ouvre le formulaire prérempli avec `ask`. */
  links: Link[]
  image: string
}
export type Step = { title: string; text: string }

export type Portfolio = {
  site: {
    firstName: string
    lastName: string
    nickname: string
    initials: string
    role: string
    tagline: string
    country: string
    email: string
    logo: string
    photo: string
    year: number
    typing: string[]
    links: SiteLink[]
  }
  about: { title: string; paragraphs: string[] }
  now: { title: string; items: NowItem[]; past: { text: string; label: string; href: string } | null }
  stack: { title: string; domains: StackDomain[] }
  projectsTitle: string
  projects: Project[]
  moreProjects: { title: string; text: string; label: string; href: string } | null
  stats: { title: string; image: string; alt: string } | null
  method: { title: string; lead: string; steps: Step[] }
  contact: { title: string; text: string; subjects: string[] }
}

/** Erreur explicite affichée à l'écran quand le fichier de données est absent ou invalide. */
export class PortfolioDataError extends Error {}

export const ACCENTS: Accent[] = ['blue', 'cyan', 'violet', 'green', 'orange']

type Raw = Record<string, unknown>
const isObj = (v: unknown): v is Raw => typeof v === 'object' && v !== null && !Array.isArray(v)

/** Lecture tolérante : chaîne attendue, sinon valeur par défaut (ou erreur si requise). */
function str(o: Raw, key: string, path: string, fallback?: string): string {
  const v = o[key]
  if (typeof v === 'string') return v.trim()
  if (typeof v === 'number') return String(v)
  if (fallback !== undefined) return fallback
  throw new PortfolioDataError(`Champ texte manquant : ${path}.${key}`)
}
function list(o: Raw, key: string, path: string, required = true): unknown[] {
  const v = o[key]
  if (Array.isArray(v)) return v
  if (!required && v === undefined) return []
  throw new PortfolioDataError(`Liste attendue : ${path}.${key}`)
}
function obj(o: Raw, key: string, path: string): Raw {
  const v = o[key]
  if (isObj(v)) return v
  throw new PortfolioDataError(`Objet attendu : ${path}.${key}`)
}
/** Objet facultatif : absent → null. */
function optObj(o: Raw, key: string, path: string): Raw | null {
  return o[key] === undefined || o[key] === null ? null : obj(o, key, path)
}
function pick<T extends string>(value: unknown, allowed: readonly T[], fallback: T, where: string): T {
  if (typeof value === 'string' && (allowed as readonly string[]).includes(value)) return value as T
  if (value !== undefined) console.warn(`[portfolio] Valeur « ${String(value)} » inconnue pour ${where}, « ${fallback} » utilisé.`)
  return fallback
}
const icon = (v: unknown, where: string) => pick(v, iconNames, 'code', where)
const strings = (arr: unknown[]) => arr.filter((x): x is string => typeof x === 'string' && x.trim() !== '').map((x) => x.trim())
const entry = (o: unknown, path: string): Raw => {
  if (!isObj(o)) throw new PortfolioDataError(`Objet attendu : ${path}`)
  return o
}

function link(x: unknown, path: string, fallbackAsk: string): Link {
  const o = entry(x, path)
  const href = str(o, 'href', path, '')
  return {
    label: str(o, 'label', path, 'Me contacter'),
    icon: icon(o.icon ?? (href ? 'ext' : 'mail'), `${path}.icon`),
    href: href || undefined,
    ask: href ? undefined : str(o, 'ask', path, fallbackAsk),
  }
}

function parse(raw: unknown): Portfolio {
  if (!isObj(raw)) {
    throw new PortfolioDataError('window.PORTFOLIO est introuvable : vérifiez que public/data/portfolio.js existe et ne contient pas d’erreur de syntaxe.')
  }
  const s = obj(raw, 'site', 'PORTFOLIO')
  const firstName = str(s, 'firstName', 'site')
  const lastName = str(s, 'lastName', 'site')
  const role = str(s, 'role', 'site')
  const site: Portfolio['site'] = {
    firstName,
    lastName,
    nickname: str(s, 'nickname', 'site', ''),
    initials: str(s, 'initials', 'site', `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase()),
    role,
    tagline: str(s, 'tagline', 'site', role),
    country: str(s, 'country', 'site', ''),
    email: str(s, 'email', 'site'),
    logo: str(s, 'logo', 'site', ''),
    photo: str(s, 'photo', 'site', ''),
    year: Number(s.year) || new Date().getFullYear(),
    typing: strings(list(s, 'typing', 'site', false)),
    links: list(s, 'links', 'site', false).map((l, i) => {
      const o = entry(l, `site.links[${i}]`)
      return { label: str(o, 'label', `site.links[${i}]`), href: str(o, 'href', `site.links[${i}]`), icon: icon(o.icon ?? 'ext', `site.links[${i}].icon`) }
    }),
  }

  const a = obj(raw, 'about', 'PORTFOLIO')
  const about: Portfolio['about'] = {
    title: str(a, 'title', 'about'),
    paragraphs: strings(list(a, 'paragraphs', 'about', false)),
  }

  const n = obj(raw, 'now', 'PORTFOLIO')
  const past = optObj(n, 'past', 'now')
  const now: Portfolio['now'] = {
    title: str(n, 'title', 'now'),
    items: list(n, 'items', 'now', false).map((x, i) => {
      const o = entry(x, `now.items[${i}]`)
      return { icon: icon(o.icon, `now.items[${i}].icon`), title: str(o, 'title', `now.items[${i}]`), text: str(o, 'text', `now.items[${i}]`, '') }
    }),
    past: past && str(past, 'label', 'now.past', '')
      ? { text: str(past, 'text', 'now.past', ''), label: str(past, 'label', 'now.past'), href: str(past, 'href', 'now.past', '') }
      : null,
  }

  const st = obj(raw, 'stack', 'PORTFOLIO')
  const stack: Portfolio['stack'] = {
    title: str(st, 'title', 'stack', 'Stack'),
    domains: list(st, 'domains', 'stack').map((x, i) => {
      const p = `stack.domains[${i}]`
      const o = entry(x, p)
      return { icon: icon(o.icon, `${p}.icon`), domain: str(o, 'domain', p), items: strings(list(o, 'items', p, false)) }
    }),
  }

  const projects: Project[] = list(raw, 'projects', 'PORTFOLIO').map((x, i) => {
    const p = `projects[${i}]`
    const o = entry(x, p)
    const title = str(o, 'title', p)
    return {
      id: str(o, 'id', p, `projet-${i + 1}`),
      title,
      icon: icon(o.icon, `${p}.icon`),
      accent: pick(o.accent, ACCENTS, ACCENTS[i % ACCENTS.length], `${p}.accent`),
      text: str(o, 'text', p, ''),
      metrics: list(o, 'metrics', p, false).map((m, j) => {
        const mo = entry(m, `${p}.metrics[${j}]`)
        return { value: str(mo, 'value', `${p}.metrics[${j}]`), label: str(mo, 'label', `${p}.metrics[${j}]`, '') }
      }),
      notes: strings(list(o, 'notes', p, false)),
      tags: strings(list(o, 'tags', p, false)),
      links: list(o, 'links', p, false).map((l, j) => link(l, `${p}.links[${j}]`, title)),
      image: str(o, 'image', p, ''),
    }
  })

  const more = optObj(raw, 'moreProjects', 'PORTFOLIO')
  const stats = optObj(raw, 'stats', 'PORTFOLIO')
  const m = obj(raw, 'method', 'PORTFOLIO')
  const c = obj(raw, 'contact', 'PORTFOLIO')
  const subjects = strings(list(c, 'subjects', 'contact', false))

  return {
    site,
    about,
    now,
    stack,
    projectsTitle: str(raw, 'projectsTitle', 'PORTFOLIO', 'Projets'),
    projects,
    moreProjects: more && str(more, 'href', 'moreProjects', '')
      ? { title: str(more, 'title', 'moreProjects'), text: str(more, 'text', 'moreProjects', ''), label: str(more, 'label', 'moreProjects', 'Voir plus'), href: str(more, 'href', 'moreProjects') }
      : null,
    stats: stats && str(stats, 'image', 'stats', '')
      ? { title: str(stats, 'title', 'stats', 'Statistiques'), image: str(stats, 'image', 'stats'), alt: str(stats, 'alt', 'stats', '') }
      : null,
    method: {
      title: str(m, 'title', 'method'),
      lead: str(m, 'lead', 'method', ''),
      steps: list(m, 'steps', 'method', false).map((x, i) => {
        const o = entry(x, `method.steps[${i}]`)
        return { title: str(o, 'title', `method.steps[${i}]`), text: str(o, 'text', `method.steps[${i}]`, '') }
      }),
    },
    contact: {
      title: str(c, 'title', 'contact'),
      text: str(c, 'text', 'contact', ''),
      subjects: subjects.length ? subjects : ['Autre'],
    },
  }
}

declare global {
  interface Window { PORTFOLIO?: unknown }
}

/** Lu une seule fois au chargement du module (le script de données est déjà exécuté). */
const data = parse(window.PORTFOLIO)

export const { site, about, now, stack, projectsTitle, projects, moreProjects, stats, method, contact } = data
