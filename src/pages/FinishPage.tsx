import { Link, useLocation } from 'react-router-dom'
import UtilityBar from '../components/layout/UtilityBar'
import Header from '../components/layout/Header'

interface FinishState { elapsed: number; qty: number; section: string; tier: string }

export default function FinishPage() {
  const { state } = useLocation()
  const { elapsed = 0, qty = 1, section = '—', tier = '' } = (state as FinishState) ?? {}

  const mins = Math.floor(elapsed / 60)
  const secs = elapsed % 60
  const timeStr = mins > 0 ? `${mins}m ${secs}s` : `${secs}s`

  const ticketLabel = qty === 1 ? '1 ticket' : `${qty} tickets`
  const sectionLabel = tier ? `${tier} – ${section}` : `Section ${section}`

  return (
    <div className="bg-white text-ink min-h-screen flex flex-col">
      <UtilityBar />
      <Header />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        {/* Trophy / success icon */}
        <div className="w-20 h-20 rounded-full bg-[#ecfdf5] flex items-center justify-center mb-8">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12 5 5L20 7"/>
          </svg>
        </div>

        <h1 className="text-4xl sm:text-[48px] font-extrabold tracking-tight leading-tight m-0 mb-4">
          Congrats! 🎉
        </h1>

        <p className="text-lg sm:text-[22px] text-ink-2 leading-relaxed m-0 mb-2 max-w-[640px]">
          You secured{' '}
          <span className="text-ink font-bold">{ticketLabel}</span>
          {' '}at{' '}
          <span className="text-ink font-bold">{sectionLabel}</span>
        </p>

        <div className="mt-6 mb-10 inline-flex items-center gap-3 bg-brand-light rounded-2xl px-8 py-5">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1e5fd9" strokeWidth="2">
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 7v5l3 2"/>
          </svg>
          <span className="text-[36px] font-extrabold font-mono text-brand tracking-tight">
            {timeStr}
          </span>
        </div>

        <p className="text-ink-3 text-[15px] mb-10">
          Total time from seat selection to payment
        </p>

        <Link
          to="/event?id=bts-arirang"
          className="inline-flex items-center gap-2 px-8 py-4 bg-brand text-white rounded-full font-bold text-[16px] hover:bg-brand-dark transition-colors"
        >
          Practice again
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M13 5l7 7-7 7"/>
          </svg>
        </Link>
      </main>
    </div>
  )
}
