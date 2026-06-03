import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Logo from '../components/shared/Logo'
import BookingStepper from '../components/shared/BookingStepper'
import EventArtBanner from '../components/shared/EventArtBanner'

function rndHex(n: number) {
  return Array.from({ length: n }, () => Math.floor(Math.random() * 16).toString(16).toUpperCase()).join('')
}

const TIP_SETS = [
  [
    { icon: 'phone', title: 'Stick to one device', body: 'Join the queue from one browser on one device. Additional attempts to join could kick you out of the queue.' },
    { icon: 'tab', title: 'One tab only', body: 'Accessing the sale from multiple tabs may cause you to lose your place in line.' },
    { icon: 'bot', title: 'Bot detection is live', body: 'Disable any browser extensions that may cause you to be flagged as a bot.' },
  ],
  [
    { icon: 'wifi', title: 'Stable connection', body: 'Wired or strong Wi-Fi only. A dropped connection at the wrong moment can cost you seats.' },
    { icon: 'card', title: 'Payment ready', body: 'Have your card on hand. The checkout timer is short — pre-fill if your browser supports it.' },
    { icon: 'clock', title: "Don't refresh", body: 'Your place is held server-side. Refreshing pushes you to the back of the queue.' },
  ],
  [
    { icon: 'ticket', title: 'Know your limit', body: "There's a 4-ticket limit per account for this show. Over the limit and your order is cancelled." },
    { icon: 'id', title: 'Match the name', body: 'The name on your account must match a government ID at venue entry.' },
    { icon: 'fair', title: 'Fair-shot guarantee', body: 'Smart Queue keeps bots out. Stay put — humans always win here.' },
  ],
]

const ICON_SVG: Record<string, JSX.Element> = {
  phone: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/></svg>,
  tab:   <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M7 4v5"/></svg>,
  bot:   <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="7" width="18" height="12" rx="2"/><path d="M12 4v3M8 12h.01M16 12h.01M9 16h6"/></svg>,
  wifi:  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0M12 19h.01"/></svg>,
  card:  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="6" width="20" height="13" rx="2"/><path d="M2 10h20M6 15h4"/></svg>,
  clock: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  ticket:<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z"/><path d="M10 6v12"/></svg>,
  id:    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2.5"/><path d="M14 10h4M14 14h3"/></svg>,
  fair:  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v18M5 8h14M5 8l-2 7a4 4 0 0 0 8 0L9 8M19 8l-2 7a4 4 0 0 0 8 0L23 8"/></svg>,
}

const START = 124

type Difficulty = 'easy' | 'medium' | 'hard'

const DIFFICULTY_OPTS: { value: Difficulty; label: string }[] = [
  { value: 'easy',   label: 'Easy'   },
  { value: 'medium', label: 'Medium' },
  { value: 'hard',   label: 'Hard'   },
]

export default function QueuePage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const date = params.get('date') || '17 Dec 2026'
  const qid = useRef(`${rndHex(8)}-${rndHex(4)}-${rndHex(4)}-${rndHex(4)}-${rndHex(12)}`)
  const [pos, setPos] = useState(START)
  const [done, setDone] = useState(false)
  const [tipSet, setTipSet] = useState(0)
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null)

  useEffect(() => {
    const tick = setInterval(() => {
      setPos((p) => {
        if (p <= 1) {
          clearInterval(tick)
          setDone(true)
          return 0
        }
        const jump = p > 40 ? 6 + Math.floor(Math.random() * 5) : p > 10 ? 2 + Math.floor(Math.random() * 2) : 1
        return Math.max(1, p - jump)
      })
    }, 700)
    return () => clearInterval(tick)
  }, [])

  const pct = Math.min(100, Math.max(0, 100 - (pos / START) * 100))

  return (
    <div className="bg-black text-white min-h-screen antialiased">
      <div className="relative pt-5 sm:pt-7 px-4 sm:px-10 sm:grid sm:grid-cols-2 sm:gap-6 sm:min-h-[220px]">
        <Logo dark className="mb-3 sm:absolute sm:top-7 sm:left-10 sm:mb-0 sm:z-10" />
        <div className="sm:pt-[70px] sm:pl-2">
          <h2 className="m-0 mb-1.5 text-lg sm:text-[22px] font-bold tracking-[-0.01em]">BTS World Tour 'ARIRANG' in Singapore</h2>
          <p className="m-0 text-[#d7dae0] text-[15px]">{date} · 7:00 pm</p>
          <p className="mt-0.5 text-[#8a92a5] text-sm">National Stadium · Singapore</p>
        </div>
        <div className="hidden sm:block">
          <EventArtBanner compact />
        </div>
      </div>

      <BookingStepper current={2} />

      {/* Queue card */}
      <div className="max-w-[760px] mx-auto px-4 sm:px-10">
        <div className="bg-white text-ink rounded-md overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,.4)]">
          <div className="h-1.5 bg-brand-bright" />
          <div className="px-5 py-6 sm:px-10 sm:py-9 text-center relative">
            <button className="absolute top-7 right-7 w-[30px] h-[30px] rounded-full border-[1.5px] border-[#c8ccd4] text-ink-3 grid place-items-center font-bold text-[13px] hover:border-brand-bright hover:text-brand-bright transition-colors" aria-label="Help">?</button>
            <h3 className="m-0 mb-5 text-[22px] font-extrabold tracking-[.02em] uppercase">You are now in the queue</h3>
            <div
              className="text-[80px] font-extrabold leading-none text-brand-bright font-mono tabular-nums tracking-tight mb-1.5 transition-transform duration-100"
              style={{ transform: done ? 'none' : undefined }}
            >
              {done ? '0' : pos.toLocaleString()}
            </div>
            <div className="text-[13px] font-extrabold tracking-[.12em] uppercase text-[#1f2533] mb-7">
              {done ? "You're up! Choose your difficulty." : pos === 1 ? 'Person ahead of you' : 'People ahead of you'}
            </div>

            {/* Progress bar */}
            <div className="relative h-3 bg-[#e6ebf5] rounded-full mb-7 overflow-visible">
              <div
                className="absolute inset-y-0 left-0 bg-brand-bright rounded-full transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
              <div
                className="absolute top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-brand-bright text-white grid place-items-center font-black text-[18px] shadow-[0_4px_14px_rgba(47,123,255,.5)] transition-all duration-500"
                style={{ left: `${pct}%`, transform: `translate(-50%, -50%)` }}
              >
                <span className="-translate-y-px">p</span>
              </div>
            </div>

            {done && (
              <div className="mb-7">
                <p className="text-[13px] font-bold text-ink-2 mb-3 tracking-wide">Select difficulty</p>
                <div className="flex gap-3 justify-center mb-6">
                  {DIFFICULTY_OPTS.map(({ value, label }) => (
                    <button
                      key={value}
                      onClick={() => setDifficulty(value)}
                      className={`flex-1 py-3 px-4 rounded-lg border-2 font-bold text-[14px] transition-all ${
                        difficulty === value
                          ? 'border-brand-bright bg-brand-bright text-white shadow-[0_4px_14px_rgba(47,123,255,.35)]'
                          : 'border-[#d4d8e2] text-ink hover:border-brand-bright hover:text-brand-bright'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <button
                  disabled={!difficulty}
                  onClick={() => {
                    const sp = new URLSearchParams({ id: 'bts-arirang', date })
                    navigate(`/seats?${sp}`, { state: { difficulty } })
                  }}
                  className="w-full py-3.5 rounded-lg bg-brand text-white font-extrabold text-[15px] tracking-wide transition-all hover:bg-brand-dark disabled:opacity-35 disabled:cursor-not-allowed"
                >
                  Buy tickets
                </button>
              </div>
            )}

            <div className="pt-4 border-t border-[#eef0f4] font-mono text-[11px] text-ink-3 tracking-[.08em] uppercase">
              Queue ID: <span>{qid.current}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Info carousel */}
      <div className="max-w-[1100px] mx-auto mt-9 px-4 sm:px-10">
        <div className="flex items-center gap-3.5">
          <button
            onClick={() => setTipSet((i) => Math.max(0, i - 1))}
            disabled={tipSet === 0}
            className="shrink-0 w-11 h-11 rounded-md bg-brand-bright text-white grid place-items-center hover:bg-[#4c92ff] disabled:bg-[#2a3142] disabled:text-[#5a6275] disabled:cursor-not-allowed transition-colors"
            aria-label="Previous tips"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 flex-1">
            {TIP_SETS[tipSet].map((tip) => (
              <div key={tip.title} className="bg-[#14181f] border border-white/10 rounded-md px-5 py-5 pl-24 relative min-h-[130px]">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 w-[52px] h-[52px] rounded-[10px] bg-gradient-to-br from-[#2b3144] to-[#1a1f2c] grid place-items-center text-brand-bright">
                  {ICON_SVG[tip.icon]}
                </span>
                <h4 className="m-0 mb-2 text-[15px] font-extrabold text-white">{tip.title}</h4>
                <p className="m-0 text-[#d7dae0] text-[13px] leading-relaxed">{tip.body}</p>
              </div>
            ))}
          </div>
          <button
            onClick={() => setTipSet((i) => Math.min(TIP_SETS.length - 1, i + 1))}
            disabled={tipSet === TIP_SETS.length - 1}
            className="shrink-0 w-11 h-11 rounded-md bg-brand-bright text-white grid place-items-center hover:bg-[#4c92ff] disabled:bg-[#2a3142] disabled:text-[#5a6275] disabled:cursor-not-allowed transition-colors"
            aria-label="More tips"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
        <div className="flex gap-2 justify-center mt-4">
          {TIP_SETS.map((_, i) => (
            <span key={i} className={`w-1.5 h-1.5 rounded-full ${i === tipSet ? 'bg-white' : 'bg-white/30'}`} />
          ))}
        </div>
      </div>

      <div className="mt-16 bg-[#f3f4f7] text-[#1f2533] px-4 sm:px-10 py-7 text-[13px] tracking-[.18em] font-extrabold uppercase border-t border-white/10">
        Seat map
      </div>
    </div>
  )
}
