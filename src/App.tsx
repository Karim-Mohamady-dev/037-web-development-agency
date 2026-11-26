import { useEffect, useMemo, useRef, useState } from 'react'
import { AppWindow, ArrowRight, Check, Gauge, Globe, List, Newspaper, ShoppingBag, Wrench, X } from '@phosphor-icons/react'
import { tr, trArr, trObjArr, type Lang } from './i18n'

type FaqItem = { q: string; a: string }
type Service = { title: string; text: string }
type WorkItem = { title: string; cat: string; date: string; text: string; image: string }
type Plan = { name: string; price: string; text: string; features: string[] }
type Step = { title: string; text: string }

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const items = el.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { (e.target as HTMLElement).style.opacity = '1'; (e.target as HTMLElement).style.transform = 'translateY(0)'; io.unobserve(e.target) } })
    }, { threshold: 0.12 })
    items.forEach((i) => io.observe(i))
    return () => io.disconnect()
  }, [])
  return ref
}

function Tagline({ text }: { text: string }) {
  const words = text.split(' ')
  const [visible, setVisible] = useState(0)
  const ref = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let i = 0
        const t = setInterval(() => { i += 1; setVisible(i); if (i >= words.length) clearInterval(t) }, 90)
        io.disconnect()
      }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <p ref={ref} className="heading-3 max-w-[680px] mx-auto text-center" aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="motion-base inline-block transition-opacity" style={{ opacity: i < visible ? 1 : 0.3 }}>{w}{i < words.length - 1 ? '\u00a0' : ''}</span>
      ))}
    </p>
  )
}

const serviceIcons = [Globe, AppWindow, ShoppingBag, Newspaper, Gauge, Wrench]

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('037-lang') === 'ar' ? 'ar' : 'en'))
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [modal, setModal] = useState<'privacy' | 'terms' | null>(null)
  const [cookie, setCookie] = useState(() => localStorage.getItem('037-cookie') !== null)
  const [form, setForm] = useState({ name: '', email: '', budget: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const revealRef = useReveal()
  const t = useMemo(() => (p: string) => tr(lang, p), [lang])
  const services = trObjArr<Service>(lang, 'services.items')
  const work = trObjArr<WorkItem>(lang, 'work.items')
  const plans = trObjArr<Plan>(lang, 'pricing.plans')
  const steps = trObjArr<Step>(lang, 'process.steps')
  const faqs = trObjArr<FaqItem>(lang, 'faq.items')

  useEffect(() => {
    localStorage.setItem('037-lang', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const switchLang = () => setLang(lang === 'en' ? 'ar' : 'en')
  const navItems = [['#services', t('nav.services')], ['#work', t('nav.work')], ['#process', t('nav.process')], ['#pricing', t('nav.pricing')], ['#faq', t('nav.faq')], ['#contact', t('nav.contact')]] as const

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!form.name.trim()) errs.name = t('contact.errors.name')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = t('contact.errors.email')
    if (form.message.trim().length < 10) errs.message = t('contact.errors.message')
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  return (
    <div ref={revealRef} className="min-h-screen bg-[#181818] text-white overflow-x-hidden">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:text-black focus:px-4 focus:py-2">Skip to content</a>
      <header className="fixed top-4 inset-x-4 z-40 flex justify-center">
        <nav aria-label="Main" className="flex items-center gap-4 rounded-2xl bg-[#1f1f1f]/90 backdrop-blur px-4 py-2 border border-[#313131] max-w-full">
          <a href="#top" className="title-2 font-semibold shrink-0">Northloop</a>
          <div className="hidden md:flex items-center gap-4">
            {navItems.map(([href, label]) => <a key={href} href={href} className="body-6 text-[#d4d4d4] hover:text-white motion-hover">{label}</a>)}
          </div>
          <button onClick={switchLang} className="button-sm rounded-lg bg-white text-black px-3 py-2 active:scale-[0.98] motion-hover shrink-0">{t('nav.lang')}</button>
          <a href="#contact" className="button-sm hidden sm:inline-block rounded-lg bg-[#c6f24e] text-black px-3 py-2 active:scale-[0.98] motion-hover">{t('nav.cta')}</a>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" className="md:hidden p-2 rounded-lg border border-[#313131]">{menuOpen ? <X size={20} /> : <List size={20} />}</button>
        </nav>
      </header>
      {menuOpen && (
        <div className="fixed inset-0 z-30 bg-[#181818]/95 backdrop-blur pt-24 px-8 md:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map(([href, label], i) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="heading-5 motion-base" style={{ transitionDelay: `${i * 60}ms` }}>{label}</a>
            ))}
          </div>
        </div>
      )}
      <main id="main">
        <section id="top" className="px-4 pt-32 pb-16 md:pt-40 md:pb-24">
          <div className="max-w-[680px] mx-auto text-center" data-reveal style={{ opacity: 0, transform: 'translateY(32px)', transition: 'opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)' }}>
            <p className="caption-4 text-[#c6f24e] mb-4">{t('hero.eyebrow')}</p>
            <h1 className="heading-1 hero-gradient">{t('hero.title')}</h1>
            <p className="body-3 text-[#d4d4d4] mt-6">{t('hero.sub')}</p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <a href="#contact" className="button-md rounded-xl bg-[#c6f24e] text-black px-3 py-2 inline-flex items-center gap-2 active:scale-[0.98] motion-hover">{t('hero.cta')} <ArrowRight size={18} /></a>
              <a href="#work" className="button-md rounded-xl border border-[#313131] px-3 py-2 active:scale-[0.98] motion-hover">{t('hero.secondary')}</a>
            </div>
            <p className="caption-2 text-[#9b9b9b] mt-6">{t('hero.proof')}</p>
          </div>
          <div className="max-w-4xl mx-auto mt-16 rounded-2xl border border-[#313131] bg-[#1f1f1f] p-8 md:p-12" data-reveal style={{ opacity: 0, transform: 'translateY(32px)', transition: 'opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)' }}>
            <div className="flex items-center gap-2 mb-6"><span className="w-3 h-3 rounded-full bg-[#c6f24e]" /><span className="w-3 h-3 rounded-full bg-[#313131]" /><span className="w-3 h-3 rounded-full bg-[#313131]" /></div>
            <p className="heading-6 text-[#d4d4d4]">northloop.studio</p>
            <p className="body-3 text-[#9b9b9b] mt-4">{t('hero.sub')}</p>
            <div className="flex flex-wrap gap-2 mt-6">{['React', 'TypeScript', 'Next.js'].map((x) => <span key={x} className="caption-4 rounded-lg border border-[#313131] px-3 py-2">{x}</span>)}</div>
          </div>
          <div className="max-w-4xl mx-auto mt-8 grid sm:grid-cols-2 gap-4" data-reveal style={{ opacity: 0, transform: 'translateY(32px)', transition: 'opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)' }}>
            <img src="https://images.pexels.com/photos/6803542/pexels-photo-6803542.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt={lang === 'ar' ? 'مطوّر يكتب كودًا على حاسوب محمول في مكتب حديث' : 'Developer writing code on a laptop in a modern office'} loading="lazy" className="h-64 w-full rounded-2xl border border-[#313131] object-cover" />
            <img src="https://images.pexels.com/photos/1181279/pexels-photo-1181279.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt={lang === 'ar' ? 'امرأة تكتب كودًا على حاسوب محمول' : 'Woman typing code on a laptop'} loading="lazy" className="h-64 w-full rounded-2xl border border-[#313131] object-cover" />
          </div>
        </section>
        <section className="px-4 py-16 md:py-24"><Tagline text={t('tagline')} /></section>
        <section id="services" className="px-4 py-16 md:py-24 max-w-6xl mx-auto">
          <h2 className="heading-3 text-center">{t('services.title')}</h2>
          <p className="body-3 text-[#d4d4d4] text-center mt-4 max-w-[680px] mx-auto">{t('services.sub')}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
            {services.map((s, i) => { const Icon = serviceIcons[i % serviceIcons.length]; return (
              <article key={s.title} className="rounded-2xl border border-[#313131] bg-[#1f1f1f] p-8 motion-hover hover:bg-[#272727]" data-reveal style={{ opacity: 0, transform: 'translateY(32px)', transition: 'opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)' }}>
                <Icon size={28} className="text-[#c6f24e]" />
                <h3 className="title-1 mt-4">{s.title}</h3>
                <p className="body-6 text-[#d4d4d4] mt-2">{s.text}</p>
              </article>) })}
          </div>
        </section>
        <section className="px-4 py-16 max-w-6xl mx-auto">
          <h2 className="heading-3 text-center">{t('expertise.title')}</h2>
          <p className="body-3 text-[#d4d4d4] text-center mt-4">{t('expertise.sub')}</p>
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {(['React', 'TypeScript', 'Next.js', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'Vite', 'Accessibility auditing'] as const).map((x) => <span key={x} className="caption-4 rounded-full border border-[#313131] bg-[#1f1f1f] px-4 py-2">{x}</span>)}
          </div>
        </section>
        <section id="work" className="px-4 py-16 md:py-24 max-w-6xl mx-auto">
          <h2 className="heading-3 text-center">{t('work.title')}</h2>
          <p className="body-3 text-[#d4d4d4] text-center mt-4">{t('work.sub')}</p>
          <div className="grid sm:grid-cols-2 gap-4 mt-12">
            {work.map((w) => (
              <article key={w.title} className="rounded-2xl border border-[#313131] bg-[#1f1f1f] overflow-hidden motion-hover hover:bg-[#272727]" data-reveal style={{ opacity: 0, transform: 'translateY(32px)', transition: 'opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)' }}>
                <img src={w.image} alt={w.title} loading="lazy" className="h-40 w-full object-cover" />
                <div className="p-8">
                  <div className="flex justify-between gap-4"><span className="caption-4 text-[#c6f24e]">{w.cat}</span><span className="caption-5 text-[#9b9b9b]">{w.date}</span></div>
                  <h3 className="title-1 mt-4">{w.title}</h3>
                  <p className="body-6 text-[#d4d4d4] mt-2">{w.text}</p>
                  <a href="#contact" className="button-sm text-[#c6f24e] inline-flex items-center gap-2 mt-4">{t('work.cta')} <ArrowRight size={16} /></a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="process" className="px-4 py-16 md:py-24 max-w-6xl mx-auto">
          <h2 className="heading-3 text-center">{t('process.title')}</h2>
          <p className="body-3 text-[#d4d4d4] text-center mt-4">{t('process.sub')}</p>
          <div className="grid md:grid-cols-3 gap-4 mt-12">
            {steps.map((s, i) => (
              <article key={s.title} className="rounded-2xl border border-[#313131] bg-[#1f1f1f] p-8" data-reveal style={{ opacity: 0, transform: 'translateY(32px)', transition: 'opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)' }}>
                <span className="heading-3 text-[#c6f24e]">0{i + 1}</span>
                <h3 className="title-1 mt-4">{s.title}</h3>
                <p className="body-6 text-[#d4d4d4] mt-2">{s.text}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="pricing" className="px-4 py-16 md:py-24 max-w-6xl mx-auto">
          <h2 className="heading-3 text-center">{t('pricing.title')}</h2>
          <p className="body-3 text-[#d4d4d4] text-center mt-4">{t('pricing.sub')}</p>
          <div className="grid md:grid-cols-3 gap-4 mt-12">
            {plans.map((p) => (
              <article key={p.name} className="rounded-2xl border border-[#313131] bg-[#1f1f1f] p-8 flex flex-col" data-reveal style={{ opacity: 0, transform: 'translateY(32px)', transition: 'opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)' }}>
                <h3 className="title-1">{p.name}</h3>
                <p className="heading-5 mt-4">{p.price}</p>
                <p className="body-6 text-[#d4d4d4] mt-2">{p.text}</p>
                <ul className="mt-6 space-y-2 flex-1">{p.features.map((f) => <li key={f} className="body-6 flex gap-2"><Check size={16} className="text-[#c6f24e] shrink-0 mt-1" />{f}</li>)}</ul>
                <a href="#contact" className="button-md rounded-xl bg-white text-black text-center px-3 py-2 mt-8 active:scale-[0.98] motion-hover">{t('pricing.cta')}</a>
              </article>
            ))}
          </div>
          <p className="caption-2 text-[#9b9b9b] text-center mt-6">{t('pricing.note')}</p>
        </section>
        <section id="faq" className="px-4 py-16 md:py-24 max-w-3xl mx-auto">
          <h2 className="heading-3 text-center">{t('faq.title')}</h2>
          <div className="mt-12 space-y-4">
            {faqs.map((f, i) => (
              <div key={f.q} className="rounded-2xl border border-[#313131] bg-[#1f1f1f]">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i} className="w-full flex justify-between items-center gap-4 text-start p-6">
                  <span className="title-3">{f.q}</span><span className="shrink-0">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <p className="body-6 text-[#d4d4d4] px-6 pb-6">{f.a}</p>}
              </div>
            ))}
          </div>
        </section>
        <section id="contact" className="px-4 py-16 md:py-24 max-w-3xl mx-auto">
          <h2 className="heading-3 text-center">{t('contact.title')}</h2>
          <p className="body-3 text-[#d4d4d4] text-center mt-4">{t('contact.sub')}</p>
          {sent ? <p role="status" className="rounded-2xl border border-[#c6f24e] bg-[#1f1f1f] p-8 text-center mt-12 body-2">{t('contact.success')}</p> : (
            <form onSubmit={submit} noValidate className="mt-12 space-y-4">
              <div><label htmlFor="name" className="title-4 block mb-2">{t('contact.name')}</label>
                <input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-[#313131] bg-[#1f1f1f] px-4 py-3 body-3" />
                {errors.name && <p className="caption-2 text-[#f5a3a3] mt-2">{errors.name}</p>}</div>
              <div><label htmlFor="email" className="title-4 block mb-2">{t('contact.email')}</label>
                <input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-[#313131] bg-[#1f1f1f] px-4 py-3 body-3" />
                {errors.email && <p className="caption-2 text-[#f5a3a3] mt-2">{errors.email}</p>}</div>
              <div><label htmlFor="budget" className="title-4 block mb-2">{t('contact.budget')}</label>
                <select id="budget" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className="w-full rounded-xl border border-[#313131] bg-[#1f1f1f] px-4 py-3 body-3">
                  <option value="">{t('contact.budget')}</option>
                  {trArr(lang, 'contact.budgetOptions').map((o) => <option key={o} value={o}>{o}</option>)}
                </select></div>
              <div><label htmlFor="message" className="title-4 block mb-2">{t('contact.message')}</label>
                <textarea id="message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full rounded-xl border border-[#313131] bg-[#1f1f1f] px-4 py-3 body-3" />
                {errors.message && <p className="caption-2 text-[#f5a3a3] mt-2">{errors.message}</p>}</div>
              <button type="submit" className="button-md w-full rounded-xl bg-[#c6f24e] text-black px-3 py-2 active:scale-[0.98] motion-hover">{t('contact.submit')}</button>
            </form>
          )}
        </section>
        <section className="px-4 py-16 md:py-24 text-center">
          <h2 className="heading-3 max-w-[680px] mx-auto">{t('final.title')}</h2>
          <a href="#contact" className="button-md inline-flex items-center gap-2 rounded-xl bg-[#c6f24e] text-black px-3 py-2 mt-8 active:scale-[0.98] motion-hover">{t('final.cta')} <ArrowRight size={18} /></a>
        </section>
      </main>
      <footer className="border border-[#313131] rounded-2xl mx-4 mb-4 p-8">
        <p className="caption-2 text-[#9b9b9b]">{t('footer.note')}</p>
        <div className="flex gap-4 mt-4">
          <button onClick={() => setModal('privacy')} className="button-sm text-[#d4d4d4] underline">{t('footer.privacy')}</button>
          <button onClick={() => setModal('terms')} className="button-sm text-[#d4d4d4] underline">{t('footer.terms')}</button>
        </div>
      </footer>
      {modal && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/70 flex items-end sm:items-center justify-center p-4" onClick={() => setModal(null)}>
          <div className="bg-[#1f1f1f] rounded-2xl p-8 max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center"><h3 className="title-1">{modal === 'privacy' ? t('footer.privacy') : t('footer.terms')}</h3><button onClick={() => setModal(null)} aria-label="Close"><X size={20} /></button></div>
            <p className="body-6 text-[#d4d4d4] mt-4">{modal === 'privacy' ? t('footer.privacyText') : t('footer.termsText')}</p>
          </div>
        </div>
      )}
      {!cookie && (
        <div className="fixed bottom-4 inset-x-4 z-40 max-w-2xl mx-auto rounded-2xl bg-[#1f1f1f] border border-[#313131] p-4 flex flex-wrap items-center gap-4 justify-between">
          <p className="body-6 flex-1 min-w-[200px]">{t('cookie.text')}</p>
          <div className="flex gap-2">
            <button onClick={() => { localStorage.setItem('037-cookie', 'accepted'); setCookie(true) }} className="button-sm rounded-lg bg-[#c6f24e] text-black px-3 py-2">{t('cookie.accept')}</button>
            <button onClick={() => { localStorage.setItem('037-cookie', 'declined'); setCookie(true) }} className="button-sm rounded-lg border border-[#313131] px-3 py-2">{t('cookie.decline')}</button>
          </div>
        </div>
      )}
    </div>
  )
}
