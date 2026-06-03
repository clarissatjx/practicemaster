import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import UtilityBar from '../components/layout/UtilityBar'
import Header from '../components/layout/Header'
import btsPng from '@assets/bts.png'

const SHOWS = [
  { day: 'Thu', date: '17 Dec 2026', time: '07:00 pm' },
  { day: 'Sat', date: '19 Dec 2026', time: '07:00 pm' },
  { day: 'Sun', date: '20 Dec 2026', time: '07:00 pm' },
  { day: 'Tue', date: '22 Dec 2026', time: '07:00 pm' },
]

const EVENT_TITLES: Record<string, string> = {
  'bts-arirang': "BTS World Tour · ARIRANG in Singapore",
  'gnr-sg': "Guns N' Roses — Live in Singapore",
  'sg-badminton': 'Singapore Badminton Open 2026',
  'xiao-bing-chih': 'Xiao Bing Chih World Tour 2026',
  'alex-warren': 'Alex Warren — Finding Family on the Road',
  lany: 'soft by LANY — World Tour',
  idle: '(G)I-DLE 2026 World Tour',
  'anson-seabra': 'Anson Seabra — I Must Be Dreaming Tour',
}

function fmtSaleDate(d: Date) {
  const m = d.toLocaleString('en-GB', { month: 'short' })
  const dn = d.toLocaleString('en-GB', { weekday: 'short' })
  const dd = String(d.getDate()).padStart(2, '0')
  let h = d.getHours(); const ampm = h >= 12 ? 'pm' : 'am'
  h = h % 12 || 12
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${dd} ${m} ${d.getFullYear()} (${dn}.) ${h}:${mm} ${ampm}`
}

function fmtCountdown(ms: number) {
  if (ms <= 0) return '0 second(s) — sale is live!'
  const d = Math.floor(ms / 86400000); ms %= 86400000
  const h = Math.floor(ms / 3600000); ms %= 3600000
  const mi = Math.floor(ms / 60000); ms %= 60000
  const s = Math.floor(ms / 1000)
  return `${d} day(s) ${h} hour(s) ${mi} minute(s) ${s} second(s) till sale starts!`
}

const SALE_START = new Date(2026, 5, 3, 12, 0, 0) // 3 Jun 2026, 12:00 pm

export default function EventPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const id = params.get('id') || 'bts-arirang'
  const q = params.get('q')
  const isBTS = id === 'bts-arirang' && !q
  const [saleStarted, setSaleStarted] = useState(false)
  const [, setTick] = useState(0)
  const timerRef = useRef<number>()

  useEffect(() => {
    if (!saleStarted) {
      timerRef.current = setInterval(() => setTick((t) => t + 1), 1000)
    }
    return () => clearInterval(timerRef.current)
  }, [saleStarted])

  if (!isBTS) {
    const title = q ? `Search results · "${q}"` : (EVENT_TITLES[id] || 'Event detail')
    return (
      <div className="bg-white text-ink min-h-screen">
        <UtilityBar />
        <Header />
        <div className="max-w-[1100px] mx-auto px-6 py-12">
          <div className="border-2 border-dashed border-border rounded-[18px] p-12 bg-gradient-to-b from-white to-surface-soft text-center">
            <span className="inline-block font-mono text-[11px] tracking-[.1em] uppercase px-2.5 py-1.5 rounded-md bg-brand-light text-brand mb-5">Detail page · stub</span>
            <h1 className="text-[30px] tracking-tight m-0 mb-3">{title}</h1>
            <p className="text-ink-2 m-0 mx-auto mb-5 max-w-[520px]">This is a placeholder so the home page links resolve. The full booking flow lives on the BTS event.</p>
            <Link to="/" className="inline-block px-4 py-3 bg-brand text-white rounded-full font-bold text-sm hover:bg-brand-dark transition-colors">Back to home</Link>
          </div>
        </div>
      </div>
    )
  }

  const msLeft = SALE_START.getTime() - Date.now()

  return (
    <div className="bg-white text-ink min-h-screen">
      <UtilityBar />
      <Header />

      {/* Breadcrumb */}
      <nav className="max-w-content mx-auto px-6 pt-4 pb-1 text-[13px] text-ink-3 font-mono tracking-[.02em]" aria-label="Breadcrumb">
        <Link to="/" className="text-ink-2 hover:text-brand transition-colors">home</Link>
        {' / '}
        <a href="#" className="text-ink-2 hover:text-brand transition-colors">events</a>
        {' / '}
        <span className="text-ink">bts world tour 'arirang' in singapore</span>
      </nav>

      {/* Hero */}
      <div className="max-w-content mx-auto mt-4 px-6">
        <div
          className="relative rounded-[18px] overflow-hidden text-white"
          style={{
            aspectRatio: '21/9',
            backgroundImage: `url(${btsPng})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute top-0 left-0 right-0 px-8 py-4 flex gap-5 flex-wrap font-mono text-[13px] text-white/90 tracking-[.04em]" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,.55), transparent)' }}>
            {['SINGAPORE','NATIONAL STADIUM','2026.12.17 THU','2026.12.19 SAT','2026.12.20 SUN','2026.12.22 TUE'].map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <div className="absolute bottom-0 left-0 right-0 px-8 py-3 bg-black/55 flex gap-6 items-center flex-wrap font-mono text-[11px] text-white/70 tracking-[.08em]">
            {['[ sponsor ]','[ sponsor ]','[ sponsor ]','[ sponsor ]','[ sponsor ]','[ sponsor ]'].map((s, i) => (
              <span key={i} className="px-2.5 py-1 border border-white/25 rounded">{s}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="max-w-content mx-auto mt-4 sm:mt-6 px-4 sm:px-6">
        <p className="text-base sm:text-[22px] text-ink font-medium m-0 mb-2">17 Dec 2026 (Thu.) ~ 22 Dec 2026 (Tue.) / National Stadium</p>
        <h1 className="m-0 text-3xl sm:text-[44px] tracking-tight font-extrabold uppercase leading-[1.05]">BTS World Tour 'ARIRANG' in Singapore</h1>
      </div>

      {/* Tabs */}
      <div className="mt-7 border-t border-b border-border bg-white sticky top-[77px] z-20">
        <div className="max-w-content mx-auto px-6 flex gap-2 overflow-x-auto">
          {['Event details','FAQ','Exchange & refund','Admission policy','Ways to buy tickets'].map((t, i) => (
            <a key={t} href="#" className={`py-4 px-4 text-[13px] font-bold tracking-[.12em] uppercase whitespace-nowrap border-b-[3px] ${i === 0 ? 'text-ink border-brand' : 'text-ink-3 border-transparent hover:text-ink'}`}>{t}</a>
          ))}
        </div>
      </div>

      {/* Notices + events table */}
      <section className="bg-surface-soft py-9 pb-14">
        <div className="max-w-content mx-auto px-6">
          <div className="bg-[#f5efff] text-[#5b21b6] rounded-[10px] px-5 py-4 text-[14.5px] leading-relaxed mb-3.5">
            <span className="mr-2">📣</span>
            <strong>IMPORTANT:</strong> Mobile tickets are available for this tour. You can access your tickets via mobile web browser at{' '}
            <a href="#" className="text-brand underline underline-offset-2">practicemaster.sg</a>.{' '}
            <a href="#" className="text-brand underline underline-offset-2">Learn all you need to know about Mobile Tickets ↗</a>
          </div>
          <div className="bg-[#f5efff] text-[#5b21b6] rounded-[10px] px-5 py-4 text-[14.5px] leading-relaxed mb-3.5">
            <span className="mr-2">📣</span>
            <strong>IMPORTANT:</strong> Presale &amp; General Sale queueing for this tour will be via our brand-new Smart Queue technology — helping keep bots out and giving everyone a fair shot.{' '}
            <a href="#" className="text-brand underline underline-offset-2">Familiarise yourself with Smart Queue here.</a>
          </div>

          <h2 className="mt-6 mb-4 text-[28px] font-extrabold uppercase tracking-[-0.01em] relative inline-block pb-2 after:absolute after:left-0 after:bottom-0 after:w-16 after:h-[3px] after:bg-ink">Events</h2>

          <div className="bg-white rounded-[10px] shadow-sm border border-border overflow-hidden">
            <div className="px-5 py-4 bg-[#fafbfc] border-b border-border flex items-center justify-between flex-wrap gap-4">
              <span className="font-bold text-[15px]">Select your event below.</span>
              <button
                onClick={() => setSaleStarted((v) => !v)}
                className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-white border border-border rounded-full text-[12.5px] text-ink-2 transition-colors ${saleStarted ? 'border-brand' : ''}`}
                aria-pressed={saleStarted}
              >
                <span className="font-mono tracking-[.04em]">{saleStarted ? 'sale is live' : 'simulate sale started'}</span>
                <span
                  className={`relative w-[38px] h-[22px] rounded-full transition-colors ${saleStarted ? 'bg-brand' : 'bg-[#d6dae2]'}`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm transition-transform ${saleStarted ? 'translate-x-4' : ''}`}
                  />
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-3.5 px-5 py-4 border-b border-border">
              <input type="text" placeholder="Select an event date" className="h-11 border border-border rounded-md font-[inherit] text-ink px-3.5 focus:outline-none focus:border-brand focus:shadow-[0_0_0_3px_rgba(30,95,217,.15)]" />
              <input type="text" placeholder="Enter search keyword(s)..." className="h-11 border border-border rounded-md font-[inherit] text-ink px-3.5 focus:outline-none focus:border-brand focus:shadow-[0_0_0_3px_rgba(30,95,217,.15)]" />
            </div>

            <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[15px] min-w-[540px]">
              <thead>
                <tr>
                  {['Event Date & Time','Event Name','Venue','Status'].map((h) => (
                    <th key={h} className="px-5 py-4 text-left bg-[#f3f4f7] font-bold text-sm text-ink border-b border-border">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SHOWS.map((s) => (
                  <tr key={s.date} className="hover:bg-[#fafbfc] border-b border-border last:border-0">
                    <td className="px-5 py-4">{s.date} ({s.day}.) {s.time}</td>
                    <td className="px-5 py-4">BTS World Tour 'ARIRANG' in Singapore</td>
                    <td className="px-5 py-4">National Stadium</td>
                    <td className="px-5 py-4 text-center">
                      {saleStarted ? (
                        <button
                          onClick={() => navigate(`/lobby?id=bts-arirang&date=${encodeURIComponent(s.date)}`)}
                          className="inline-flex items-center gap-2 px-7 py-3 bg-brand text-white rounded-md font-bold text-[15px] hover:bg-brand-dark active:translate-y-px transition-all"
                        >
                          Find tickets
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                        </button>
                      ) : (
                        <div className="text-brand text-sm">
                          <span className="block mb-1">Sale starts on {fmtSaleDate(SALE_START)}</span>
                          <span className="font-mono font-semibold text-brand-dark text-[13px]">{fmtCountdown(msLeft)}</span>
                          <Link to={`/lobby?id=bts-arirang&date=${encodeURIComponent(s.date)}`} className="block mt-2 font-mono text-[12px] text-brand underline underline-offset-2">Enter the Lobby →</Link>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>

          <div className="bg-white border border-border rounded-[10px] p-7 mt-4 leading-[1.7] text-ink-2 text-[15px]">
            <h4 className="mt-0 mb-2 text-base text-ink uppercase tracking-[.04em]">About this show</h4>
            <p>BTS returns to Singapore for their world tour <em>ARIRANG</em>, with four nights at the National Stadium. Each night features the full setlist with new staging and an extended encore segment exclusive to the Singapore run.</p>
            <h4 className="mt-5 mb-2 text-base text-ink uppercase tracking-[.04em]">Show times</h4>
            <ul className="pl-5 m-0"><li>Doors open: 6:00 PM</li><li>Showtime: 7:00 PM</li><li>Approx. duration: 3 hours (incl. interval)</li></ul>
            <h4 className="mt-5 mb-2 text-base text-ink uppercase tracking-[.04em]">Age restriction</h4>
            <p>All ages welcome. Children under 6 not permitted. Children 6+ require their own ticket.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
