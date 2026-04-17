import { createFileRoute, Link } from '@tanstack/react-router'
import { allPosts } from 'content-collections'
import { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: Home,
})

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

function SuggestionForm() {
  const { ref, inView } = useInView()
  const [fields, setFields] = useState({ name: '', mod: '', description: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await fetch('/maikslabs-forms.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'sugerencias', ...fields }),
    })
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section id="sugerencias" className="py-24 px-4">
      <div className="section-divider mb-16" />
      <div
        ref={ref}
        className="max-w-xl mx-auto"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(32px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}
      >
        <div className="text-center mb-10">
          <span className="category-badge text-xs font-mono px-3 py-1 rounded-full uppercase tracking-widest">
            Sugerencias
          </span>
          <h2 className="text-3xl font-bold mt-4 text-white">
            ¿Qué mod quieres ver?
          </h2>
          <p className="text-slate-400 mt-3 text-sm leading-relaxed">
            Tenés una idea de mod para SA-MP? Mandá tu sugerencia y lo considero para el próximo lanzamiento.
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full border border-cyan-500/40 flex items-center justify-center mx-auto mb-4 animate-float">
              <svg className="w-7 h-7 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-white font-medium text-lg">¡Sugerencia enviada!</p>
            <p className="text-slate-400 text-sm mt-2">Gracias, la voy a revisar pronto.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="hidden" name="form-name" value="sugerencias" />
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-widest mb-2">Tu nombre</label>
              <input
                type="text"
                name="name"
                value={fields.name}
                onChange={handleChange}
                placeholder="Nombre o nick"
                required
                className="form-input w-full rounded-lg px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-widest mb-2">Nombre del mod</label>
              <input
                type="text"
                name="mod"
                value={fields.mod}
                onChange={handleChange}
                placeholder="Ej: Skin de policía LSPD"
                required
                className="form-input w-full rounded-lg px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-400 uppercase tracking-widest mb-2">Descripción</label>
              <textarea
                name="description"
                value={fields.description}
                onChange={handleChange}
                placeholder="Describí el mod que querés que cree..."
                rows={4}
                required
                className="form-input w-full rounded-lg px-4 py-3 text-sm resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 rounded-lg text-white font-semibold text-sm tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Enviando...' : 'Enviar sugerencia →'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

function ModCard({ post, index }: { post: (typeof allPosts)[0]; index: number }) {
  const { ref, inView } = useInView()
  const categories: Record<string, string> = {
    'Vehículos': '#f59e0b',
    'Skins': '#8b5cf6',
    'Armas': '#ef4444',
    'Maps': '#10b981',
    'General': '#06b6d4',
  }

  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`,
      }}
    >
      <Link to={`/posts/${post.slug}`} className="block h-full">
        <article className="mod-card h-full bg-white/[0.03] border border-white/[0.07] rounded-2xl overflow-hidden">
          <div className="relative overflow-hidden">
            <img
              src={`/${post.image}`}
              alt={post.title}
              className="w-full h-48 object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                const t = e.currentTarget
                t.style.display = 'none'
                const placeholder = t.nextElementSibling as HTMLElement
                if (placeholder) placeholder.style.display = 'flex'
              }}
            />
            <div
              className="hidden w-full h-48 items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #0f172a, #1e293b)' }}
            >
              <svg className="w-12 h-12 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
              {post.categories.map((cat) => (
                <span
                  key={cat}
                  className="text-xs font-mono px-2 py-0.5 rounded-full"
                  style={{
                    background: `${categories[cat] || '#06b6d4'}18`,
                    border: `1px solid ${categories[cat] || '#06b6d4'}40`,
                    color: categories[cat] || '#06b6d4',
                  }}
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
          <div className="p-5">
            <p className="text-xs font-mono text-slate-500 mb-2">{post.date}</p>
            <h2 className="text-white font-semibold text-lg leading-snug mb-2">{post.title}</h2>
            <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">{post.summary}</p>
            <div className="mt-4 flex items-center text-cyan-400 text-xs font-mono gap-1 opacity-70">
              Ver mod <span>→</span>
            </div>
          </div>
        </article>
      </Link>
    </div>
  )
}

function Hero() {
  const [visible, setVisible] = useState(false)
  useEffect(() => { setTimeout(() => setVisible(true), 100) }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden grid-bg hero-glow">
      {/* Decorative orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #06b6d4, transparent)' }} />
      <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full opacity-8 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }} />

      <div
        className="text-center max-w-3xl relative z-10"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.9s ease, transform 0.9s ease',
        }}
      >
        <div className="mb-6 inline-flex items-center gap-2 category-badge px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse inline-block" />
          SA-MP Mods
        </div>

        <h1 className="relative text-7xl sm:text-8xl md:text-9xl font-black tracking-tight text-white mb-6 select-none">
          <span className="glitch-text relative inline-block" data-text="Maiks">Maiks</span>
          <span className="text-cyan-400">Labs</span>
        </h1>

        <p
          className="text-slate-400 text-lg sm:text-xl max-w-xl mx-auto leading-relaxed mb-10"
          style={{ transition: 'opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(16px)' }}
        >
          Mods de calidad para GTA San Andreas Multiplayer. Vehículos, skins, armas y más — todo creado desde cero.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-3 justify-center"
          style={{ transition: 'opacity 0.9s ease 0.4s, transform 0.9s ease 0.4s', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(16px)' }}
        >
          <a
            href="#mods"
            className="btn-primary px-8 py-3 rounded-xl text-white font-semibold text-sm tracking-wide inline-block"
            onClick={e => {
              e.preventDefault()
              document.getElementById('mods')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Ver mods →
          </a>
          <a
            href="#sugerencias"
            className="px-8 py-3 rounded-xl border border-white/10 text-slate-300 font-semibold text-sm tracking-wide hover:border-cyan-500/40 hover:text-white transition-all duration-300 inline-block"
            onClick={e => {
              e.preventDefault()
              document.getElementById('sugerencias')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Sugerir mod
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
        style={{ transition: 'opacity 1s ease 1s', opacity: visible ? 0.4 : 0 }}
      >
        <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-slate-500 to-transparent" />
      </div>
    </section>
  )
}

function ModsSection() {
  const { ref, inView } = useInView(0.05)
  const sorted = [...allPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <section id="mods" className="py-20 px-4 max-w-6xl mx-auto">
      <div
        ref={ref}
        className="mb-14 text-center"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
        }}
      >
        <span className="category-badge text-xs font-mono px-3 py-1 rounded-full uppercase tracking-widest">
          Lanzamientos
        </span>
        <h2 className="text-4xl font-bold mt-4 text-white">Últimos mods</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sorted.map((post, i) => (
          <ModCard key={post._meta.path} post={post} index={i} />
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-12 px-4 text-center border-t border-white/[0.05]">
      <p className="text-xs font-mono text-slate-600">
        © {new Date().getFullYear()} MaiksLabs — Mods para SA-MP
      </p>
    </footer>
  )
}

function Home() {
  return (
    <div className="bg-[#080810] min-h-screen">
      <Hero />
      <ModsSection />
      <SuggestionForm />
      <Footer />
    </div>
  )
}
