import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Logo from '../components/shared/Logo'
import BookingStepper from '../components/shared/BookingStepper'
import EventArtBanner from '../components/shared/EventArtBanner'

function rndHex(n: number) {
  return Array.from({ length: n }, () => Math.floor(Math.random() * 16).toString(16).toUpperCase()).join('')
}

export default function WaitingRoomPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const date = params.get('date') || '17 Dec 2026'
  const qid = useRef(`${rndHex(8)}-${rndHex(4)}-${rndHex(4)}-${rndHex(4)}-${rndHex(12)}`)
  const [totalSec, setTotalSec] = useState(15 * 60)

  useEffect(() => {
    const t = setInterval(() => {
      setTotalSec((s) => {
        if (s <= 0) {
          clearInterval(t)
          setTimeout(() => {
            const sp = new URLSearchParams({ id: 'bts-arirang', date })
            navigate(`/queue?${sp}`)
          }, 1500)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [date, navigate])

  function fmtCountdown() {
    if (totalSec > 60) {
      const mins = Math.ceil(totalSec / 60)
      return { num: String(mins), unit: mins === 1 ? 'min' : 'mins', sub: 'Until sale begins' }
    } else if (totalSec > 0) {
      const m = Math.floor(totalSec / 60), s = String(totalSec % 60).padStart(2, '0')
      return { num: `${m}:${s}`, unit: 'left', sub: 'Sale begins soon' }
    }
    return { num: '0:00', unit: 'left', sub: 'Sale is live — moving you to the queue…' }
  }

  const { num, unit, sub } = fmtCountdown()

  return (
    <div className="bg-black text-white min-h-screen antialiased">
      <div className="relative pt-5 sm:pt-7 px-4 sm:px-10 sm:grid sm:grid-cols-2 sm:gap-6 sm:min-h-[220px]">
        <Logo dark className="mb-3 sm:absolute sm:top-7 sm:left-10 sm:mb-0 sm:z-10" />
        <div className="sm:pt-[70px] sm:pl-2">
          <h2 className="m-0 mb-1.5 text-lg sm:text-[22px] font-bold tracking-[-0.01em] uppercase">BTS World Tour 'Arirang' in Singapore</h2>
          <p className="m-0 text-[#d7dae0] text-[15px]">{date} · 7:00 pm</p>
          <p className="mt-0.5 text-[#8a92a5] text-sm">National Stadium · Singapore</p>
        </div>
        <div className="hidden sm:block">
          <EventArtBanner compact />
        </div>
      </div>

      <BookingStepper current={1} />

      <div className="max-w-[880px] mx-auto px-4 sm:px-10">
        <div className="bg-white text-ink rounded-md overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,.4)]">
          <div className="h-1.5 bg-brand-bright" />
          <div className="px-5 py-6 sm:px-10 sm:py-9 text-center relative">
            <button className="absolute top-7 right-7 w-[30px] h-[30px] rounded-full border-[1.5px] border-[#c8ccd4] text-ink-3 grid place-items-center font-bold text-[13px] hover:border-brand-bright hover:text-brand-bright transition-colors" aria-label="Help">?</button>

            <div className="inline-flex items-center gap-1.5 mb-4 px-2.5 py-1 bg-brand-light rounded-full text-brand-dark font-mono text-[11px] tracking-[.08em] uppercase">
              <span className="w-2 h-2 rounded-full bg-rose animate-pulse-dot" />
              <span>Holding your spot</span>
            </div>

            <h1 className="m-0 mb-2.5 text-2xl font-extrabold tracking-[.04em] uppercase">Welcome to the Waiting Room</h1>
            <p className="m-0 mx-auto mb-6 max-w-[520px] text-[15px] text-ink-2 leading-[1.55]">
              When the sale starts, your screen will refresh automatically and you'll be moved into the queue. Don't close this tab.
            </p>

            <div className="text-[84px] font-black text-brand-bright leading-none font-mono tabular-nums tracking-tight mb-1.5">
              {num}<span className="text-[36px] align-middle ml-1.5 font-extrabold">{unit}</span>
            </div>
            <div className="text-[12px] font-extrabold tracking-[.12em] uppercase text-[#1f2533] mb-6">{sub}</div>

            <div className="pt-5 border-t border-[#eef0f4] font-mono text-[11px] text-ink-3 tracking-[.08em] uppercase">
              Queue ID: <span>{qid.current}</span>
            </div>
            <p className="mt-5 text-[12px] text-[#8a92a5]">
              For practice —{' '}
              <Link to={`/queue?id=bts-arirang&date=${encodeURIComponent(date)}`} className="text-brand-bright font-semibold">
                skip ahead to the Queue →
              </Link>
            </p>
          </div>
        </div>
      </div>
      <div className="h-16" />
    </div>
  )
}
