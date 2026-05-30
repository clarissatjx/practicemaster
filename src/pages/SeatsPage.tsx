import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import UtilityBar from '../components/layout/UtilityBar'
import Header from '../components/layout/Header'
import CheckoutStepper from '../components/shared/CheckoutStepper'
import TimeoutModal from '../components/shared/TimeoutModal'
import { render as renderMap, setSelected, PRICES } from '../lib/seatmap'
import type { SectionInfo } from '../lib/seatmap'
import btsPng from '@assets/bts.png'

const DIFFICULTY_TIMEOUTS: Record<string, number> = { easy: 15, medium: 10, hard: 5 }
const LOADING_DELAY = 1500 // ms availability check animation before showing ticket panel

const MSG_SECTION = 'This section is sold out.'
const MSG_TICKETS = "Oh-no! These tickets went fast and we don't have enough for your whole order right now. [#E0004]"

export default function SeatsPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { state } = useLocation()
  const date = params.get('date') || '17 Dec 2026'
  const difficulty = (state as { difficulty?: string } | null)?.difficulty ?? 'hard'
  const stepTimeout = DIFFICULTY_TIMEOUTS[difficulty] ?? 15
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement | null>(null)

  // Record when seat selection page loaded — used for the total speed timer
  useEffect(() => { sessionStorage.setItem('pm_race_start', String(Date.now())) }, [])
  const [selected, setSelectedSection] = useState<SectionInfo | null>(null)
  const [ticketPanelReady, setTicketPanelReady] = useState(false)
  const [qty, setQty] = useState(0)
  const [armyCode, setArmyCode] = useState<string | null>(null)
  const [armyInput, setArmyInput] = useState('')
  const [timedOut, setTimedOut] = useState<'section' | 'tickets' | null>(null)
  const [processingBest, setProcessingBest] = useState(false)
  const loadingTimerRef   = useRef<ReturnType<typeof setTimeout> | null>(null)
  const mapShownAtRef     = useRef<number>(0)
  const ticketShownAtRef  = useRef<number>(0)

  // Render seat map once ARMY code is submitted
  useEffect(() => {
    if (!containerRef.current || !armyCode) return
    mapShownAtRef.current = Date.now()
    svgRef.current = renderMap(containerRef.current, {
      onPick(s) {
        const tooSlow = Date.now() - mapShownAtRef.current > stepTimeout * 1000
        if (loadingTimerRef.current) clearTimeout(loadingTimerRef.current)
        // Always start the visual flow so the loader plays before any popup
        setSelectedSection(s)
        setTicketPanelReady(false)
        setQty(0)
        if (svgRef.current) setSelected(svgRef.current, s.id)
        setTimeout(() => {
          document.getElementById('tickets-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 80)
        loadingTimerRef.current = setTimeout(() => {
          if (tooSlow) {
            setTimedOut('section')        // popup after loader
          } else {
            ticketShownAtRef.current = Date.now()
            setTicketPanelReady(true)     // normal flow
          }
        }, LOADING_DELAY)
      },
    })
  }, [armyCode])

  const isVip = selected?.cat === 'VIP'
  const price = isVip ? 388 : (selected ? (PRICES[selected.cat] ?? 0) : 0)
  const canProceed = qty > 0 && ticketPanelReady && !processingBest

  function handleBestAvailable() {
    if (!selected) return
    // Scenario 2: check elapsed time, show brief processing before popup
    if (Date.now() - ticketShownAtRef.current > stepTimeout * 1000) {
      setProcessingBest(true)
      setTimeout(() => { setProcessingBest(false); setTimedOut('tickets') }, LOADING_DELAY)
      return
    }
    const sp = new URLSearchParams({
      id: 'bts-arirang',
      tier: selected.cat,
      section: selected.id,
      qty: String(qty),
      difficulty,
    })
    navigate(`/captcha?${sp}`)
  }

  function handleTimeoutOk() {
    setTimedOut(null)
    navigate('/event?id=bts-arirang')
  }

  return (
    <div className="bg-white text-ink min-h-screen">
      {timedOut && (
        <TimeoutModal
          message={timedOut === 'section' ? MSG_SECTION : MSG_TICKETS}
          onOk={handleTimeoutOk}
        />
      )}
      <UtilityBar />
      <Header />

      <nav className="max-w-content mx-auto px-6 pt-4 pb-1.5 text-[13px] text-ink-3 font-mono tracking-[.02em]" aria-label="Breadcrumb">
        <Link to="/" className="text-ink-2 hover:text-brand transition-colors">home</Link>
        {' / '}
        <Link to="/event?id=bts-arirang" className="text-ink-2 hover:text-brand transition-colors">bts world tour 'arirang' in singapore</Link>
        {' / '}
        <span className="text-ink">seat selection</span>
      </nav>

      <CheckoutStepper current={0} />

      {/* Event summary */}
      <div className="max-w-content mx-auto mt-7 px-6 grid grid-cols-[280px_1fr] gap-5 items-start">
        <div
          className="aspect-[16/9] rounded-lg overflow-hidden"
          style={{
            backgroundImage: `url(${btsPng})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div>
          <h1 className="m-0 mb-3.5 text-[28px] font-extrabold tracking-[-0.01em]">BTS World Tour 'Arirang' in Singapore</h1>
          <button className="w-full flex items-center justify-between px-4 py-3.5 border border-border rounded-md bg-white text-[15px] text-ink hover:border-brand transition-colors cursor-pointer">
            <span>{date} (Thu.) 07:00 pm  &lt;National Stadium&gt;  BTS World Tour 'ARIRANG' in Singapore</span>
            <svg className="text-ink-3 shrink-0 ml-2" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6"/></svg>
          </button>
        </div>
      </div>

      {/* ARMY membership gate */}
      <div className="max-w-content mx-auto mt-6 px-6">
        <div className="bg-brand-light rounded-lg px-8 py-6">
          {armyCode ? (
            <div className="text-[15px] text-ink leading-relaxed text-center">
              <span>You can only use one ARMY membership code at a time,</span>
              <div className="flex items-center justify-center gap-3 mt-1">
                <span className="font-mono font-bold tracking-widest">{armyCode}</span>
                <button
                  onClick={() => { setArmyCode(null); setArmyInput('') }}
                  className="text-rose hover:text-[#c01840] transition-colors"
                  aria-label="Remove code"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                    <path d="M10 11v6M14 11v6"/>
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                  </svg>
                </button>
              </div>
            </div>
          ) : (
            <>
              <h3 className="text-brand font-bold text-center text-[17px] m-0 mb-1">ARMY membership</h3>
              <p className="text-center text-ink text-[14px] m-0 mb-5">Please enter your ARMY membership code in the box below.</p>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <label className="text-[14px] text-ink-2 shrink-0">
                  Please enter your membership code (if applicable)
                </label>
                <input
                  type="text"
                  value={armyInput}
                  onChange={(e) => setArmyInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && armyInput.trim()) setArmyCode(armyInput.trim()) }}
                  className="h-10 border border-border rounded px-3 font-mono text-sm text-ink bg-white focus:outline-none focus:border-brand focus:shadow-[0_0_0_3px_rgba(30,95,217,.15)] w-44"
                />
                <button
                  onClick={() => { if (armyInput.trim()) setArmyCode(armyInput.trim()) }}
                  className="h-10 px-5 bg-brand text-white rounded font-bold text-sm hover:bg-brand-dark transition-colors"
                >
                  Submit
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Seat map — only visible after ARMY code is entered */}
      {armyCode && (<>

      <div className="max-w-content mx-auto mt-6 px-6">
        <div className="flex items-center gap-3.5 px-5 py-4 bg-[#f3f4f7] border-l-4 border-brand text-[18px] font-semibold">
          Choose your section
        </div>
      </div>

      <div className="max-w-content mx-auto mt-6 px-6">
        <div className="bg-white border border-border rounded-xl p-4 overflow-hidden">
          <div ref={containerRef} />
          <div className="mt-2.5 px-3.5 py-2.5 bg-brand-light text-brand-dark rounded-md text-[13px] flex gap-2 items-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 9h6v6H9z"/><path d="m21 21-4.3-4.3"/><circle cx="11" cy="11" r="7"/></svg>
            Hover any section to see its name. Click to choose your tickets — only one section per session.
          </div>
          <div className="mt-3.5 text-[13px] text-ink-3 leading-[1.7]">
            <strong>Notes:</strong>
            <ul className="mt-1.5 pl-4 m-0">
              <li>Ticket prices starting from $148. Please carefully select your preferred area on the map, check the price and then proceed.</li>
              <li>Seat plan is not drawn to scale.</li>
              <li>Ticket prices exclude booking fees.</li>
              <li>Seating layout subject to change.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Ticket panel */}
      {selected && (
        <section id="tickets-panel" className="max-w-content mx-auto mt-9 px-6" aria-live="polite">
          <div className="flex items-center gap-3.5 px-5 py-4 bg-[#f3f4f7] border-l-4 border-brand text-[18px] font-semibold">
            Choose your tickets
          </div>
          <div className="mt-3.5 px-5 py-4 bg-brand-light rounded-md text-center text-[16px] text-ink">
            The section that you have selected is <strong>{selected.cat} – {selected.id}</strong>
          </div>

          {/* Loading state while checking availability */}
          {!ticketPanelReady && (
            <div className="mt-6 flex flex-col items-center justify-center py-14 gap-4">
              <div className="w-10 h-10 border-4 border-border border-t-brand rounded-full animate-spin" />
              <p className="text-ink-3 text-[15px] m-0">Checking availability…</p>
            </div>
          )}

          {ticketPanelReady && <table className="mt-3.5 w-full border-collapse bg-white border border-border rounded-lg overflow-hidden">
            <thead>
              <tr>
                {['Ticket Type','Price','Quantity','Ticket Info'].map((h) => (
                  <th key={h} className="bg-[#f3f4f7] text-center font-bold text-[15px] px-4 py-4 border-b border-border">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-5 py-5 font-bold text-center w-[18%]">{isVip ? 'VIP' : 'Standard'}</td>
                <td className="px-5 py-5 text-center font-semibold tabular-nums w-[12%]">${price.toFixed(2)}</td>
                <td className="px-5 py-5 text-center w-[16%]">
                  <select
                    value={qty}
                    onChange={(e) => setQty(Math.min(4, parseInt(e.target.value)))}
                    className="w-full h-11 border border-border rounded px-3 font-[inherit] text-ink bg-white focus:outline-none focus:border-brand focus:shadow-[0_0_0_3px_rgba(30,95,217,.15)]"
                  >
                    <option value={0}>Please Select</option>
                    {[1,2,3,4].map((v) => <option key={v} value={v}>{v}</option>)}
                  </select>
                </td>
                <td className="px-5 py-5 text-[14px] text-ink-2 leading-[1.7]">
                  {isVip && (
                    <>
                      <p className="m-0 mb-2 font-bold text-ink">VIP BENEFITS</p>
                      <ul className="m-0 pl-4 flex flex-col gap-1">
                        <li>One (1) premium reserved seated ticket</li>
                        <li>Access to soundcheck party</li>
                        <li>Commemorative VIP laminate and lanyard</li>
                        <li>Limited edition VIP gift</li>
                        <li>Dedicated VIP merchandise booth lane (subject to availability)</li>
                      </ul>
                    </>
                  )}
                </td>
              </tr>
            </tbody>
          </table>}

          {ticketPanelReady && <div className="flex justify-center mt-6 pb-20">
            <button
              onClick={handleBestAvailable}
              disabled={!canProceed}
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand text-white rounded-md font-extrabold text-[15px] hover:bg-brand-dark disabled:bg-[#c2c8d3] disabled:cursor-not-allowed active:translate-y-px transition-all"
            >
              {processingBest ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Processing…
                </>
              ) : (
                <>
                  Best available
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                </>
              )}
            </button>
          </div>}
        </section>
      )}

      </>)}
    </div>
  )
}
