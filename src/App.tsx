import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { en, ar } from './i18n'

type Lang = 'en' | 'ar'
const SLUG = '037-web-development-agency'
const LANG_KEY = `lang-${SLUG}`
const COOKIE_KEY = `cookie-${SLUG}`

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) { setSeen(true); obs.disconnect() } },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(LANG_KEY) : null
    return stored === 'ar' ? 'ar' : 'en'
  })
  const [menu, setMenu] = useState(false)
  const [legal, setLegal] = useState<null | 'privacy' | 'terms'>(null)
  const [cookie, setCookie] = useState(() => {
    const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(COOKIE_KEY) : null
    return stored !== '1'
  })
  const t = lang === 'en' ? en : ar
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    localStorage.setItem(LANG_KEY, lang)
  }, [lang, dir])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setLegal(null); setMenu(false) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const nav = [
    { href: '#work', label: t.nav.work },
    { href: '#services', label: t.nav.services },
    { href: '#process', label: t.nav.process },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <div className="min-h-screen overflow-x-hidden">
      <a href="#main" className="sr-only focus:not-sr-only">{t.nav.skip}</a>

      <header className="fixed inset-x-0 top-0 z-40 border-b border-dline bg-navy/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 md:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-blue font-mono text-xs font-medium text-white">N</span>
            <span className="text-[15px] font-semibold text-white">{t.brand}</span>
            <span className="mono hidden text-sky/60 lg:inline">{t.brandSub}</span>
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="mono text-sky/70 hover:text-white">{n.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="mono text-sky/70 hover:text-white" aria-label={t.nav.language}>
              {lang === 'en' ? 'العربية' : 'EN'}
            </button>
            <span className="hidden sm:block">
              <a href="#contact" className="btn px-4 py-2 text-xs">{t.nav.cta}</a>
            </span>
            <button onClick={() => setMenu(!menu)} className="text-lg leading-none text-white md:hidden" aria-expanded={menu} aria-label={menu ? t.nav.close : t.nav.menu}>
              {menu ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="fixed inset-x-0 top-16 z-30 border-b border-dline bg-navy md:hidden">
          <div className="px-5 py-4">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenu(false)} className="block border-b border-dline py-4 text-lg text-white">{n.label}</a>
            ))}
            <a href="#contact" onClick={() => setMenu(false)} className="btn mt-5 w-full">{t.nav.cta}</a>
          </div>
        </div>
      )}

      <main id="main">
        {/* Hero */}
        <section id="top" className="bg-navy pt-16 text-white">
          <div className="mx-auto max-w-[1240px] px-5 pt-14 md:px-8 md:pt-20">
            <div className="grid items-center gap-12 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-6">
                <span className="mono text-sky/70">{t.hero.kicker}</span>
                <h1 className="display mt-5">
                  <span className="block">{t.hero.title1}</span>
                  <span className="block">{t.hero.title2}</span>
                  <span className="block text-sky">{t.hero.title3}</span>
                </h1>
                <p className="mt-6 max-w-[46ch] text-[0.98rem] leading-[1.75] text-sky/70">{t.hero.lead}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#work" className="btn">{t.hero.cta}</a>
                  <a href="#contact" className="btn-ghost">{t.hero.secondary}</a>
                </div>
              </div>

              <div className="md:col-span-6">
                <Reveal>
                  <div className="overflow-hidden rounded-xl border border-dline bg-[#0c1424] shadow-[0_30px_80px_-40px_rgba(77,124,255,0.6)]">
                    <div className="flex items-center gap-2 border-b border-dline px-4 py-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                      <span className="mono ms-3 text-sky/50">{t.hero.terminal.title}</span>
                    </div>
                    <div className="space-y-1.5 px-4 py-5 font-mono text-[12.5px] leading-relaxed" dir="ltr">
                      {t.hero.terminal.lines.map((line) => (
                        <div key={line} className={line.startsWith('$') ? 'text-white' : line.startsWith('✓') ? 'text-[#5ce68a]' : 'text-sky/60'}>
                          {line}
                        </div>
                      ))}
                      <div className="text-white"><span className="animate-pulse">▌</span></div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-6 border-t border-dline py-8 md:mt-20 md:grid-cols-4">
              {t.hero.metrics.map((m) => (
                <div key={m.l}>
                  <div className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{m.v}</div>
                  <div className="mono mt-2 text-sky/50">{m.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="py-16 md:py-24">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mono">{t.work.label}</p>
                <h2 className="h2 mt-3 max-w-[24ch]">{t.work.title}</h2>
              </div>
              <p className="mono">{t.work.note}</p>
            </div>

            <div className="mt-12 space-y-16 md:space-y-24">
              {t.work.items.map((p, i) => (
                <Reveal key={p.title}>
                  <div className={`grid items-center gap-8 md:grid-cols-12 md:gap-12`}>
                    <div className={`group md:col-span-7 ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                      <div className="overflow-hidden rounded-xl border border-line bg-white">
                        <img src={p.img} alt={p.alt} loading="lazy" className="photo aspect-[16/10] h-full w-full object-cover" />
                      </div>
                    </div>
                    <div className="md:col-span-5">
                      <div className="flex items-center gap-3">
                        <span className="mono">{p.year}</span>
                        <span className="h-px flex-1 bg-line" />
                      </div>
                      <h3 className="mt-4 text-2xl font-semibold tracking-tight">{p.title}</h3>
                      <p className="mono mt-1.5 text-blue">{p.type}</p>
                      <p className="body mt-4">{p.blurb}</p>
                      <div className="mt-6 flex items-end gap-3">
                        <span className="text-3xl font-semibold tracking-tight text-blue">{p.metric}</span>
                        <span className="mono pb-1.5">{p.metricLabel}</span>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {p.stack.map((s) => (
                          <span key={s} className="rounded-md border border-line px-2.5 py-1 font-mono text-[11px] text-slate">{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-y border-line bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <p className="mono">{t.services.label}</p>
            <h2 className="h2 mt-3 max-w-[26ch]">{t.services.title}</h2>
            <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {t.services.items.map((s, i) => (
                <Reveal key={s.n} delay={(i % 3) * 60}>
                  <div className="card h-full p-6">
                    <div className="flex items-center justify-between">
                      <span className="mono text-blue">{s.n}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-blue/40" />
                    </div>
                    <h3 className="h3 mt-5">{s.title}</h3>
                    <p className="body mt-2.5">{s.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="py-16 md:py-24">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <div className="grid gap-10 md:grid-cols-12 md:gap-14">
              <div className="md:col-span-4">
                <p className="mono">{t.process.label}</p>
                <h2 className="h2 mt-3 max-w-[18ch]">{t.process.title}</h2>
              </div>
              <div className="md:col-span-8">
                <div className="border-t border-line">
                  {t.process.steps.map((s, i) => (
                    <Reveal key={s.n} delay={i * 60}>
                      <div className="grid gap-3 border-b border-line py-6 md:grid-cols-12 md:gap-6">
                        <div className="flex items-center gap-3 md:col-span-3">
                          <span className="font-mono text-sm text-blue">{s.n}</span>
                          <span className="mono">{s.dur}</span>
                        </div>
                        <h3 className="h3 md:col-span-4">{s.title}</h3>
                        <p className="body md:col-span-5">{s.body}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-14 rounded-xl border border-line bg-white p-6 md:p-8">
              <p className="mono">{t.stack.label}</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {t.stack.items.map((s) => (
                  <span key={s} className="rounded-md bg-[#eef2fb] px-3 py-1.5 font-mono text-[11.5px] text-[#33406b]">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Studio + team */}
        <section id="studio" className="border-t border-line bg-white py-16 md:py-24">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <div className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
              <Reveal className="md:col-span-6">
                <div className="overflow-hidden rounded-xl border border-line">
                  <img src="/photos/studio.jpg" alt={t.studio.cap} loading="lazy" className="aspect-[4/3] h-full w-full object-cover" />
                </div>
                <p className="mono mt-3">{t.studio.cap}</p>
              </Reveal>
              <div className="md:col-span-6">
                <p className="mono">{t.studio.label}</p>
                <h2 className="h2 mt-3 max-w-[20ch]">{t.studio.title}</h2>
                <p className="lede mt-6 max-w-[48ch]">{t.studio.body1}</p>
                <p className="body mt-4 max-w-[48ch]">{t.studio.body2}</p>
              </div>
            </div>

            <div className="mt-16">
              <p className="mono">{t.team.label}</p>
              <h2 className="h2 mt-3">{t.team.title}</h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-3">
                {t.team.people.map((p, i) => (
                  <Reveal key={p.name} delay={i * 60}>
                    <div className="card group h-full overflow-hidden">
                      <img src={p.img} alt={p.name} loading="lazy" className="photo aspect-[4/3] w-full object-cover" />
                      <div className="p-5">
                        <div className="h3">{p.name}</div>
                        <div className="mono mt-1 text-blue">{p.role}</div>
                        <p className="body mt-2.5">{p.bio}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Proof */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-[1240px] px-5 md:px-8">
            <Reveal>
              <figure className="rounded-xl border border-line bg-white p-8 md:p-14">
                <p className="mono">{t.proof.label}</p>
                <blockquote className="mt-6 max-w-3xl">
                  <p className="text-[1.25rem] leading-[1.5] font-medium tracking-tight md:text-[1.6rem]">“{t.proof.quote}”</p>
                </blockquote>
                <figcaption className="mt-7">
                  <div className="text-sm font-semibold">{t.proof.name}</div>
                  <div className="mono mt-1">{t.proof.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-navy py-16 text-white md:py-24">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 md:grid-cols-12 md:gap-14 md:px-8">
            <div className="md:col-span-5">
              <p className="mono text-sky/60">{t.contact.label}</p>
              <h2 className="h2 mt-3 max-w-[16ch] text-white">{t.contact.title}</h2>
              <p className="mt-6 max-w-[42ch] text-[0.95rem] leading-[1.75] text-sky/70">{t.contact.body}</p>
              <dl className="mt-9 space-y-3.5 border-t border-dline pt-6">
                {t.contact.info.map((r) => (
                  <div key={r.k} className="grid grid-cols-3 gap-4">
                    <dt className="mono text-sky/45">{r.k}</dt>
                    <dd className="col-span-2 text-sm text-sky/85">
                      {/[+\d]/.test(r.v.slice(0, 2)) ? <span dir="ltr">{r.v}</span> : r.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="md:col-span-7">
              <ContactForm t={t} />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-navy pb-12 pt-4 text-white">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="grid gap-9 border-t border-dline pt-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-blue font-mono text-xs text-white">N</span>
                <span className="text-[15px] font-semibold">{t.brand}</span>
              </div>
              <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-sky/60">{t.footer.tag}</p>
            </div>
            <div className="md:col-span-3">
              <p className="mono text-sky/45">{t.footer.nav}</p>
              <ul className="mt-4 space-y-2">
                {nav.map((n) => (
                  <li key={n.href}><a href={n.href} className="text-sm text-sky/75 hover:text-white">{n.label}</a></li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-2">
              <p className="mono text-sky/45">{t.footer.legal}</p>
              <ul className="mt-4 space-y-2">
                <li><button onClick={() => setLegal('privacy')} className="text-sm text-sky/75 hover:text-white">{t.footer.privacy}</button></li>
                <li><button onClick={() => setLegal('terms')} className="text-sm text-sky/75 hover:text-white">{t.footer.terms}</button></li>
              </ul>
            </div>
            <div className="md:col-span-2">
              <p className="mono text-sky/45">{t.footer.contact}</p>
              <p className="mt-4 text-sm leading-relaxed text-sky/60">{t.contact.info[0].v}</p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-baseline justify-between gap-3 border-t border-dline pt-5">
            <p className="mono text-sky/40">{t.footer.rights}</p>
            <p className="mono max-w-[60ch] text-sky/35">{t.footer.note}</p>
          </div>
        </div>
      </footer>

      {cookie && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-dline bg-navy2">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between md:px-8">
            <p className="max-w-[70ch] text-[0.8125rem] leading-relaxed text-sky/60">{t.cookie.text}</p>
            <div className="flex items-center gap-4">
              <button onClick={() => setLegal('privacy')} className="mono text-sky/50 hover:text-white">{t.cookie.more}</button>
              <button onClick={() => { localStorage.setItem(COOKIE_KEY, '1'); setCookie(false) }} className="btn px-5 py-2.5 text-xs">
                {t.cookie.accept}
              </button>
            </div>
          </div>
        </div>
      )}

      {legal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm" onClick={() => setLegal(null)}>
          <div role="dialog" aria-modal="true" className="max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-line bg-white p-7 md:p-10" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-6">
              <h2 className="h3">{legal === 'privacy' ? t.legal.privacy.title : t.legal.terms.title}</h2>
              <button onClick={() => setLegal(null)} className="mono hover:text-ink" aria-label={t.legal.close}>✕</button>
            </div>
            <div className="mt-6 space-y-4">
              {(legal === 'privacy' ? t.legal.privacy.body : t.legal.terms.body).map((p) => (
                <p key={p.slice(0, 24)} className="body">{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ContactForm({ t }: { t: typeof en }) {
  const [form, setForm] = useState({ name: '', email: '', need: t.contact.needs[0], message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [k]: e.target.value })
    setErrors({ ...errors, [k]: '' })
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = '·'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = '·'
    if (form.message.trim().length < 10) next.message = '·'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-blue/40 bg-[#0e1527] p-8 md:p-10">
        <h3 className="text-xl font-semibold text-white">{t.contact.successTitle}</h3>
        <p className="mt-2.5 text-sm text-sky/70">{t.contact.successBody}</p>
        <button onClick={() => { setSent(false); setForm({ name: '', email: '', need: t.contact.needs[0], message: '' }) }} className="btn mt-7">
          {t.contact.again}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mono text-sky/45">{t.contact.name}</span>
          <input className={`field mt-2 ${errors.name ? 'field-error' : ''}`} value={form.name} onChange={set('name')} autoComplete="name" />
        </label>
        <label className="block">
          <span className="mono text-sky/45">{t.contact.email}</span>
          <input className={`field mt-2 ${errors.email ? 'field-error' : ''}`} value={form.email} onChange={set('email')} autoComplete="email" inputMode="email" dir="ltr" />
        </label>
      </div>
      <label className="mt-4 block">
        <span className="mono text-sky/45">{t.contact.need}</span>
        <select className="field mt-2" value={form.need} onChange={set('need')}>
          {t.contact.needs.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
      <label className="mt-4 block">
        <span className="mono text-sky/45">{t.contact.message}</span>
        <textarea rows={4} className={`field mt-2 ${errors.message ? 'field-error' : ''}`} value={form.message} onChange={set('message')} placeholder={t.contact.placeholder} />
      </label>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button type="submit" className="btn">{t.contact.submit}</button>
        <p className="mono text-sky/40">{t.contact.note}</p>
      </div>
    </form>
  )
}
