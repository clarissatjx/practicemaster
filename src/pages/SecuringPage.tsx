import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import UtilityBar from '../components/layout/UtilityBar'
import Header from '../components/layout/Header'
import DarkFooter from '../components/layout/DarkFooter'

export default function SecuringPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const spinnerRef = useRef<HTMLDivElement>(null)
  const [statusText, setStatusText] = useState("Sit tight, we're securing your tickets…")

  useEffect(() => {
    // Build spinner ticks
    const el = spinnerRef.current
    if (el) {
      const N = 12
      for (let i = 0; i < N; i++) {
        const tick = document.createElement('i')
        tick.style.cssText = `
          position:absolute; left:50%; top:0;
          width:5px; height:14px; margin-left:-2.5px;
          border-radius:3px; background:#1e5fd9;
          transform-origin:2.5px 38px;
          opacity:.18;
          transform:rotate(${i * (360 / N)}deg);
          animation:spinner-tick 1s linear ${(i / N).toFixed(3)}s infinite;
        `
        el.appendChild(tick)
      }
    }

    const t1 = setTimeout(() => setStatusText('Almost there — finalising your seats…'), 2600)
    const t2 = setTimeout(() => {
      navigate(`/confirmation?${params.toString()}`)
    }, 4200)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [navigate, params])

  return (
    <div className="bg-white text-ink min-h-screen flex flex-col">
      <UtilityBar />
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 pt-24 pb-18 text-center">
        <div ref={spinnerRef} className="relative w-[76px] h-[76px]" role="status" aria-label="Securing your tickets" />
        <p className="mt-10 text-[18px] text-ink-2">{statusText}</p>
        <p className="mt-3 font-mono text-[13px] text-ink-3">do not refresh or close this window</p>

        <div className="mt-16 w-full max-w-[728px]">
          <div
            className="h-24 rounded-md border border-dashed border-border grid place-items-center text-ink-3 font-mono text-[12px] tracking-[.04em]"
            style={{ background: 'repeating-linear-gradient(135deg, #f4f6fa 0 12px, #eef1f6 12px 24px)' }}
          >
            [ 728 × 90 advertisement ]
          </div>
          <div className="mt-2 text-[11px] text-ink-3 uppercase tracking-[.12em]">Advertisement</div>
        </div>
      </main>

      <DarkFooter />
    </div>
  )
}
