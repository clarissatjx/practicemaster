import { useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Logo from '../components/shared/Logo'
import BookingStepper from '../components/shared/BookingStepper'
import EventArtBanner from '../components/shared/EventArtBanner'

export default function LobbyPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const date = params.get('date') || '17 Dec 2026'

  function handleJoin() {
    const sp = new URLSearchParams({ id: 'bts-arirang', date })
    navigate(`/waiting-room?${sp}`)
  }

  return (
    <div className="bg-black text-white min-h-screen antialiased">
      {/* Top region */}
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

      <BookingStepper current={0} />

      <div className="max-w-[880px] mx-auto px-4 sm:px-10">
        <div className="bg-white text-ink rounded-md overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,.4)] px-5 py-8 sm:px-12 sm:py-14 text-center relative">
          <button className="absolute top-6 right-6 w-[30px] h-[30px] rounded-full border-[1.5px] border-[#c8ccd4] text-ink-3 grid place-items-center font-bold text-[13px] hover:border-brand-bright hover:text-brand-bright transition-colors" aria-label="Help">?</button>
          <h1 className="m-0 mb-5 text-[30px] font-extrabold tracking-[-0.01em]">The waiting room is now open</h1>
          <p className="m-0 mx-auto mb-9 max-w-[520px] text-[17px] text-ink-2 leading-[1.55]">
            Join the waiting room to hold your spot. When the sale begins in about an hour, we'll move you straight into the queue.
          </p>
          <button
            onClick={handleJoin}
            className="inline-flex items-center justify-center gap-2.5 w-full max-w-[520px] px-6 py-4 bg-brand-bright text-white rounded-md font-extrabold text-[17px] hover:bg-[#4a8dff] active:translate-y-px transition-all"
          >
            Join the waiting room
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
          </button>
          <p className="mt-5 text-[13px] text-ink-3">Availability and pricing are subject to change.</p>

          <div className="mt-7 mx-auto max-w-[520px] pt-5 border-t border-[#eef0f4] grid grid-cols-2 gap-4 text-left text-[13px]">
            <div>
              <div className="font-mono text-[11px] tracking-[.08em] uppercase text-ink-3 mb-1">Sale begins</div>
              <div className="font-semibold text-ink">in ~1 hour</div>
            </div>
            <div>
              <div className="font-mono text-[11px] tracking-[.08em] uppercase text-ink-3 mb-1">Limit</div>
              <div className="font-semibold text-ink">4 tickets per account</div>
            </div>
          </div>
        </div>
      </div>

      <div className="h-16" />
    </div>
  )
}
