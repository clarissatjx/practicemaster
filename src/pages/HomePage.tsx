import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import UtilityBar from '../components/layout/UtilityBar'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import btsPng from '@assets/bts.png'

const SLIDES = [
  {
    id: 'bts-arirang',
    eyebrow: 'SG · National Stadium · On Sale Now',
    title: 'BTS World Tour · ARIRANG in Singapore',
    pills: ['Thu 17 Dec 2026', 'Sat 19 Dec', 'Sun 20 Dec', 'Tue 22 Dec'],
    bg: `url(${btsPng})`,
    glow: false,
  },
  {
    id: 'gnr-sg',
    eyebrow: 'SG · National Stadium',
    title: "Guns N' Roses — Live in Singapore",
    pills: ['Wed 25 Nov 2026', 'Doors 7:00 PM'],
    bg: 'linear-gradient(135deg, #1c1f2b 0%, #2a334d 100%)',
    glow: false,
  },
  {
    id: 'sg-badminton',
    eyebrow: 'SG · Singapore Indoor Stadium',
    title: 'Singapore Badminton Open 2026',
    pills: ['26 – 31 May 2026', 'All sessions'],
    bg: 'linear-gradient(135deg, #14532d 0%, #166534 60%, #22c55e 130%)',
    glow: false,
  },
]

const CATEGORIES = [
  { label: 'Pop', color: '#ef4444' },
  { label: 'Rock', color: '#0b1220' },
  { label: 'K-pop', color: '#7c3aed' },
  { label: 'Hip-Hop', color: '#f59e0b' },
  { label: 'EDM', color: '#06b6d4' },
  { label: 'Jazz', color: '#10b981' },
  { label: 'Classical', color: '#a855f7' },
  { label: 'Sports', color: '#1e5fd9' },
  { label: 'Theatre', color: '#db2777' },
  { label: 'Comedy', color: '#ea580c' },
  { label: 'Family', color: '#475569' },
]

const CARDS = [
  { id: 'xiao-bing-chih', title: 'Xiao Bing Chih World Tour 2026', sub: 'Capitol Theatre', date: 'Sat 1 Aug · 8:00 PM', art: 'Xiao Bing Chih · 活著', bg: 'linear-gradient(135deg,#1e293b,#475569)', tag: 'fast' },
  { id: 'gnr-sg', title: "Guns N' Roses — Singapore", sub: 'National Stadium', date: 'Wed 25 Nov 2026', art: "Guns N' Roses", bg: 'linear-gradient(135deg,#7f1d1d,#ef4444)', tag: '' },
  { id: 'alex-warren', title: 'Alex Warren — Finding Family on the Road', sub: 'The Star Theatre', date: 'Tue 18 Aug 2026', art: 'Alex Warren · Finding Family on the Road', bg: 'linear-gradient(135deg,#78350f,#d97706)', tag: 'new' },
  { id: 'lany', title: 'soft by LANY — World Tour', sub: 'Singapore Indoor Stadium', date: 'Wed 4 Nov 2026', art: 'soft by LANY · World Tour', bg: 'linear-gradient(135deg,#1e3a8a,#3b82f6)', tag: 'fast' },
  { id: 'idle', title: '(G)I-DLE 2026 World Tour', sub: 'Singapore Indoor Stadium', date: 'Sat 6 Dec · 7:00 PM', art: '(G)I-DLE World Tour', bg: 'linear-gradient(135deg,#4c1d95,#a855f7)', tag: 'presale' },
  { id: 'anson-seabra', title: 'Anson Seabra — I Must Be Dreaming Tour', sub: 'The Theatre at Mediacorp', date: 'Tue 2 June 2026', art: 'Anson Seabra · I Must Be Dreaming', bg: 'linear-gradient(135deg,#064e3b,#10b981)', tag: 'new' },
]

export default function HomePage() {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef<number>()
  const navigate = useNavigate()

  function goSlide(i: number) {
    setCurrent(i)
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setCurrent((c) => (c + 1) % SLIDES.length), 6000)
  }

  useEffect(() => {
    timerRef.current = setInterval(() => setCurrent((c) => (c + 1) % SLIDES.length), 6000)
    return () => clearInterval(timerRef.current)
  }, [])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goSlide((current + 1) % SLIDES.length)
      if (e.key === 'ArrowLeft') goSlide((current - 1 + SLIDES.length) % SLIDES.length)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [current])

  return (
    <div className="bg-white text-ink min-h-screen">
      <UtilityBar />
      <Header />

      {/* Hero carousel */}
      <section className="max-w-content mx-auto mt-4 sm:mt-7 px-3 sm:px-6" aria-label="Featured events">
        <div className="relative rounded-[20px] overflow-hidden bg-surface-soft">
          <div
            className="flex transition-transform duration-[550ms] ease-[cubic-bezier(.4,0,.2,1)]"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {SLIDES.map((s) => (
              <div
                key={s.id}
                className="min-w-full relative overflow-hidden cursor-pointer"
                style={{
                  aspectRatio: '21/9',
                  ...(s.bg.startsWith('url(')
                    ? { backgroundImage: s.bg, backgroundSize: 'cover', backgroundPosition: 'center' }
                    : { background: s.bg }),
                }}
                onClick={() => navigate(`/event?id=${s.id}`)}
              >
                {!s.glow && s.id === 'gnr-sg' && (
                  <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(245,158,11,.35), transparent 35%), radial-gradient(circle at 80% 70%, rgba(30,95,217,.45), transparent 40%)' }} />
                )}
                {!s.glow && s.id === 'sg-badminton' && (
                  <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,.05) 0 1px, transparent 1px 80px), radial-gradient(circle at 70% 30%, rgba(250,204,21,.3), transparent 50%)' }} />
                )}
                <div
                  className="absolute left-0 right-0 bottom-0 px-5 py-5 sm:px-10 sm:py-8 text-white"
                  style={{ background: 'linear-gradient(180deg, rgba(11,18,32,0) 0%, rgba(11,18,32,.85) 100%)' }}
                >
                  <div className="font-mono text-[11px] sm:text-[12px] tracking-[.08em] uppercase text-white/80 mb-2">{s.eyebrow}</div>
                  <h2 className="m-0 mb-2 text-2xl sm:text-[36px] leading-[1.05] tracking-tight font-extrabold max-w-[780px]">{s.title}</h2>
                  <div className="flex items-center gap-4 flex-wrap text-[15px] text-white/90 mt-2">
                    {s.pills.map((p) => (
                      <span key={p} className="px-3 py-1.5 rounded-full bg-white/14 border border-white/22 text-[13px] backdrop-blur-sm">{p}</span>
                    ))}
                  </div>
                  <Link
                    to={`/event?id=${s.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 mt-4 px-4 py-3 bg-white text-ink rounded-full font-bold text-sm hover:-translate-y-px transition-transform"
                  >
                    Find tickets
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <button className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/92 text-ink grid place-items-center shadow-md hover:bg-white hover:scale-105 transition-all" aria-label="Previous" onClick={() => goSlide((current - 1 + SLIDES.length) % SLIDES.length)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/92 text-ink grid place-items-center shadow-md hover:bg-white hover:scale-105 transition-all" aria-label="Next" onClick={() => goSlide((current + 1) % SLIDES.length)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>

        <div className="flex gap-2 justify-center mt-4" role="tablist">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              aria-current={i === current ? 'true' : 'false'}
              aria-label={`Slide ${i + 1}`}
              onClick={() => goSlide(i)}
              className="h-2 rounded-full transition-all duration-250"
              style={{
                width: i === current ? '28px' : '8px',
                background: i === current ? '#1e5fd9' : '#cfd3da',
              }}
            />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-content mx-auto mt-10 sm:mt-14 px-4 sm:px-6">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-xl sm:text-[26px] tracking-tight font-bold m-0">Browse by category</h3>
          <a href="#" className="text-brand font-semibold text-sm hover:underline">All categories →</a>
        </div>
        <div className="flex gap-2.5 flex-wrap">
          {CATEGORIES.map(({ label, color }) => (
            <a
              key={label}
              href="#"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-border rounded-full bg-white font-semibold text-sm hover:bg-brand-light hover:border-brand hover:text-brand transition-colors"
            >
              <span className="w-[18px] h-[18px] rounded-[6px] shrink-0" style={{ background: color }} />
              {label}
            </a>
          ))}
        </div>
      </section>

      {/* Top picks */}
      <section className="max-w-content mx-auto mt-10 sm:mt-14 px-4 sm:px-6">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-xl sm:text-[26px] tracking-tight font-bold m-0">Top picks for you</h3>
          <a href="#" className="text-brand font-semibold text-sm hover:underline">See all events →</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-[22px]">
          {CARDS.map((c) => (
            <Link
              key={c.id}
              to={`/event?id=${c.id}`}
              className="block bg-white border border-border rounded-card overflow-hidden hover:-translate-y-[3px] hover:shadow-md hover:border-transparent transition-all duration-200"
            >
              <div className="aspect-[16/9] relative overflow-hidden" style={{ background: c.bg }}>
                <span className="absolute left-3 top-3 font-mono text-[10px] tracking-[.08em] text-white/70 px-2 py-1 rounded bg-black/25 border border-white/18 uppercase z-10">
                  [ event art ]
                </span>
                <div className="absolute inset-0 flex items-center justify-center p-5 text-2xl font-extrabold tracking-tight text-white text-center leading-tight z-[1]" style={{ textShadow: '0 2px 12px rgba(0,0,0,.45)' }}>
                  {c.art}
                </div>
              </div>
              <div className="px-4 pt-4 pb-4">
                <p className="text-base font-bold tracking-[-0.01em] m-0 mb-1.5">{c.title}</p>
                <div className="text-[13px] text-ink-3 flex gap-1.5 flex-wrap items-center">
                  <span>{c.sub}</span>
                  <span className="text-border">·</span>
                  <span>{c.date}</span>
                </div>
                {c.tag === 'fast' && <span className="inline-block mt-2.5 font-mono text-[11px] px-2 py-0.5 rounded bg-[#fef2f2] text-[#b91c1c]">Selling fast</span>}
                {c.tag === 'new' && <span className="inline-block mt-2.5 font-mono text-[11px] px-2 py-0.5 rounded bg-[#ecfdf5] text-[#047857]">Just announced</span>}
                {c.tag === 'presale' && <span className="inline-block mt-2.5 font-mono text-[11px] px-2 py-0.5 rounded bg-surface-soft text-ink-2">Presale Thu</span>}
                {c.tag === '' && <span className="inline-block mt-2.5 font-mono text-[11px] px-2 py-0.5 rounded bg-surface-soft text-ink-2">VIP available</span>}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
