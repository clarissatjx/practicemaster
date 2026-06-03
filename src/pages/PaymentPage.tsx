import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import UtilityBar from '../components/layout/UtilityBar'
import Header from '../components/layout/Header'
import CheckoutStepper from '../components/shared/CheckoutStepper'

function fmt(n: number) { return '$' + n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }

export default function PaymentPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const total = parseFloat(params.get('total') || '119')
  const orderNo = params.get('order') || (18000000 + Math.floor(Math.random() * 1999999)).toString()
  const [timerSec, setTimerSec] = useState(15 * 60)
  const [paying, setPaying] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setTimerSec((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [])

  function fmtTimer() {
    const m = Math.floor(timerSec / 60), s = timerSec % 60
    return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`
  }

  function handlePay() {
    setPaying(true)
    setTimeout(() => {
      // Stop the race timer
      const start = parseInt(sessionStorage.getItem('pm_race_start') || '0', 10)
      const elapsed = start ? Math.round((Date.now() - start) / 1000) : 0
      sessionStorage.removeItem('pm_race_start')
      navigate('/finish', {
        state: {
          elapsed,
          qty:     parseInt(params.get('qty')  || '1', 10),
          section: params.get('section') || '',
          tier:    params.get('tier')    || '',
        },
      })
    }, 1400)
  }

  return (
    <div className="bg-white text-ink min-h-screen">
      <UtilityBar />
      <Header />
      <CheckoutStepper current={2} />

      <main className="max-w-content mx-auto px-6 py-7 pb-14">
        <h1 className="text-[26px] font-extrabold tracking-[-0.01em] m-0 mb-5">Payment</h1>

        <div className="bg-[#fdecef] border border-[#f6cdd5] rounded-md px-5 py-4 text-center text-rose text-base font-semibold mb-7">
          Please fill out all the details below and submit your order within <span className="tabular-nums">{fmtTimer()}</span>.
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 items-start">
          {/* Left */}
          <div>
            <section>
              <h2 className="text-brand text-[17px] font-bold m-0 mb-3">Contact Details</h2>
              <div className="bg-[#f1f2f5] border border-[#d8dbe1] rounded px-7 py-6">
                <div className="grid grid-cols-[auto_1fr] gap-y-4 gap-x-4 text-[15px]">
                  <div className="text-ink-2">Full Name</div><div className="font-bold">Your Name</div>
                  <div className="text-ink-2">Email</div><div className="font-bold">your@email.com</div>
                  <div className="text-ink-2">Mobile No.</div><div className="font-bold">+65 XXXX XXXX</div>
                  <div className="text-ink-2">Address</div>
                  <div className="font-bold">
                    <div>Blk XXX</div>
                    <div>Street Name</div>
                    <div>Singapore XXXXXX</div>
                  </div>
                </div>
              </div>
              <div className="mt-4 bg-[#f1f2f5] border border-[#d8dbe1] rounded px-5 py-4 text-sm leading-relaxed text-ink-2">
                Please note your credit card/e-wallet will be reflected as <strong>practicemaster Singapore</strong> for your ticket purchase.
              </div>
            </section>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-6">
            <section>
              <h2 className="text-brand text-[17px] font-bold m-0 mb-3">Order Information</h2>
              <div className="bg-[#f1f2f5] border border-[#d8dbe1] rounded px-7 py-6">
                <div className="grid grid-cols-[auto_1fr] gap-y-4 gap-x-4 text-[15px]">
                  <div className="text-ink-2">Order No.</div><div className="font-bold tabular-nums">{orderNo}</div>
                  <div className="text-ink-2">Total Payable</div><div className="font-bold tabular-nums">{fmt(total)}</div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-brand text-[17px] font-bold m-0 mb-3">Payment Details</h2>
              <div className="bg-[#f1f2f5] border border-[#d8dbe1] rounded px-7 py-6">
                <button
                  onClick={handlePay}
                  disabled={paying}
                  className="w-full py-4 px-6 bg-brand text-white rounded font-extrabold text-base tracking-[.02em] hover:bg-brand-dark disabled:bg-[#9fb4dd] disabled:cursor-progress active:translate-y-px transition-all"
                >
                  {paying ? 'Processing…' : `PAY ${fmt(total)}`}
                </button>
              </div>
            </section>
          </div>
        </div>

        {/* Discover more banner */}
        <a
          href="/"
          className="mt-10 sm:mt-12 mx-auto max-w-[970px] flex rounded-lg overflow-hidden relative min-h-[160px] sm:min-h-[220px] items-center justify-end px-5 py-7 sm:px-12 sm:py-10 no-underline block"
          style={{ background: 'linear-gradient(110deg, #0c3f73 0%, #123a63 42%, #0b1220 100%)' }}
        >
          <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 90% at 12% 70%, rgba(78,195,224,.32), transparent 55%), radial-gradient(90% 80% at 0% 100%, rgba(30,95,217,.4), transparent 60%)' }} />
          <span className="absolute top-3 left-3.5 font-mono text-[10px] text-white/55 border border-dashed border-white/30 rounded px-1.5 py-1 uppercase tracking-[.08em]">[ promo banner art ]</span>
          <div className="relative text-right">
            <h2 className="m-0 mb-3 sm:mb-4 text-white text-2xl sm:text-[38px] font-extrabold tracking-[-0.01em]">Discover More Events!</h2>
            <span className="inline-flex items-center gap-2 bg-white text-ink px-4 sm:px-5 py-2.5 sm:py-3 rounded-full font-bold text-[14px] sm:text-[15px] hover:bg-brand-light transition-colors">
              Browse what's on
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </span>
          </div>
        </a>
      </main>
    </div>
  )
}
