import { useEffect, useRef, useState, type FormEvent } from 'react'
import { gsap, useGSAP, prefersReducedMotion, revealTitle } from '@/lib/motion'
import { contact, site } from '@/config/portfolio'
import { Brand } from '@/components/brand'
import { Icon } from '@/components/icon'
import { RollLink } from '@/components/roll-link'
import { SectionTitle } from '@/components/section-title'
import { Waves } from '@/components/waves'
import { ASK_EVENT } from '@/sections/projects'

const isExternal = (href: string) => /^https?:\/\//.test(href)
const ext = (href: string) => (isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})

const field = 'w-full rounded-xl border border-line bg-field px-4 py-3 text-fg transition-colors placeholder:text-muted/70 focus:border-blue'
const label = 'grid gap-1.5 font-mono text-[0.88rem] text-head'

/**
 * Formulaire sans backend : il compose un e-mail prêt à envoyer dans la messagerie du visiteur.
 * Les cartes projets le préremplissent via l'événement ASK_EVENT.
 */
function ContactForm() {
  const [form, setForm] = useState({ nom: '', email: '', sujet: contact.subjects[0], message: '' })
  const [status, setStatus] = useState('')
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))

  useEffect(() => {
    const on = (e: Event) => {
      const what = (e as CustomEvent<string>).detail
      setForm((f) => ({ ...f, sujet: 'Autre', message: `Bonjour, je souhaite en savoir plus sur ${what}.` }))
      setStatus('')
    }
    window.addEventListener(ASK_EVENT, on)
    return () => window.removeEventListener(ASK_EVENT, on)
  }, [])

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    if (!form.nom.trim() || !emailOk || !form.message.trim()) {
      setStatus('Remplissez votre nom, une adresse e-mail valide et votre message.')
      return
    }
    const body = `${form.message.trim()}\n\nDe la part de ${form.nom.trim()} (${form.email.trim()})`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(form.sujet)}&body=${encodeURIComponent(body)}`
    setStatus('Votre messagerie s’ouvre avec le message prêt à envoyer.')
  }

  return (
    <form data-form onSubmit={submit} noValidate className="card grid gap-4 rounded-2xl p-[clamp(1.3rem,3vw,2.2rem)]">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>Nom<input className={field} name="nom" autoComplete="name" required value={form.nom} onChange={set('nom')} /></label>
        <label className={label}>Adresse e-mail<input className={field} name="email" type="email" autoComplete="email" required value={form.email} onChange={set('email')} /></label>
      </div>
      <label className={label}>Sujet
        <select className={field} name="sujet" value={form.sujet} onChange={set('sujet')}>
          {contact.subjects.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label className={label}>Message<textarea className={`${field} min-h-36 resize-y`} name="message" required value={form.message} onChange={set('message')} /></label>
      <button type="submit" className="inline-flex items-center justify-center gap-2.5 justify-self-start rounded-xl bg-blue px-6 py-3.5 font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 dark:text-night">
        <Icon name="send" />Envoyer le message
      </button>
      <p role="status" className="min-h-[1.4em] text-[0.98rem]">{status}</p>
    </form>
  )
}

/** Épilogue : contact, puis pied de page « nuit » avec la signature géante. */
export function ContactFooter() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (prefersReducedMotion()) return
    revealTitle()
    gsap.from('[data-form]', { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '[data-form]', start: 'top 90%' } })
    gsap.fromTo('[data-sign]', { yPercent: 100 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '[data-footer]', start: 'top 60%', end: 'bottom bottom', scrub: true } })
  }, { scope: root })

  return (
    <div ref={root}>
      <section id="contact" data-chapter="Contact" aria-labelledby="contact-title" className="px-[clamp(1.2rem,4vw,4rem)] pb-[clamp(7rem,14vw,11rem)] pt-[clamp(5rem,11vw,8rem)]">
        <div className="grid items-start gap-[clamp(1.5rem,5vw,5rem)] lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionTitle id="contact-title" kicker="// 07 — contact" title={contact.title} className="mb-6" />
            <p className="max-w-[38em] text-[clamp(1.1rem,1.8vw,1.35rem)]">{contact.text}</p>
            <a href={`mailto:${site.email}`} className="mt-8 inline-flex items-center gap-2 break-all font-mono text-[clamp(1rem,2vw,1.35rem)] text-head underline decoration-blue decoration-2 underline-offset-8 transition-colors hover:text-blue">
              <Icon name="mail" />{site.email}
            </a>
            <div className="mt-8 flex flex-wrap gap-3">
              {site.links.map((l) => (
                <a key={l.href} href={l.href} {...ext(l.href)} className="card inline-flex items-center gap-2 rounded-xl px-5 py-3 font-medium text-head transition-transform hover:-translate-y-0.5">
                  <Icon name={l.icon} />{l.label}{isExternal(l.href) && <span className="sr-only">(nouvel onglet)</span>}
                </a>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer data-footer className="night relative flex min-h-[85svh] flex-col overflow-hidden px-[clamp(1.2rem,4vw,4rem)] pb-[calc(env(safe-area-inset-bottom,0px)+1.5rem)] pt-[clamp(7rem,12vw,10rem)]">
        <Waves flip />
        <div aria-hidden="true" className="dots absolute inset-0" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-6">
          <Brand />
          <nav aria-label="Liens du pied de page" className="flex flex-wrap gap-1 font-mono text-sm text-fg">
            <RollLink href="#haut" label="accueil" className="rounded-lg px-3 py-2 hover:bg-white/5" />
            <RollLink href="#apropos" label="à propos" className="rounded-lg px-3 py-2 hover:bg-white/5" />
            <RollLink href="#projets" label="projets" className="rounded-lg px-3 py-2 hover:bg-white/5" />
            {site.links.map((l) => (
              <RollLink key={l.href} href={l.href} {...ext(l.href)} label={l.label.toLowerCase()} className="rounded-lg px-3 py-2 hover:bg-white/5" />
            ))}
            <RollLink href="#contact" label="contact" className="rounded-lg px-3 py-2 hover:bg-white/5" />
          </nav>
        </div>

        <div className="relative z-10 my-auto py-12">
          <p className="max-w-[20ch] font-display text-[clamp(2rem,5.5vw,4.6rem)] font-bold leading-[1.02] tracking-tight text-head">
            {site.tagline.split('·').map((t, i, all) => (
              <span key={i}>{t.trim()}{i < all.length - 1 && <> <span className="text-blue">·</span> </>}</span>
            ))}
          </p>
        </div>

        <div className="relative z-10">
          <div className="overflow-hidden">
            <p data-sign aria-hidden="true" className="grad-text whitespace-nowrap font-display text-[12.5vw] font-extrabold uppercase leading-[0.95] tracking-[-0.045em]">
              {site.firstName} {site.lastName}
            </p>
          </div>
          <small className="mt-4 flex flex-wrap justify-between gap-2 font-mono text-[0.85rem] text-muted">
            <span>© {site.year} {site.firstName} {site.lastName}{site.country && `, ${site.country}`}</span>
            <span>Conçu et développé avec React &amp; GSAP</span>
          </small>
        </div>
      </footer>
    </div>
  )
}
