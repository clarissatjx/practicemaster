import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import UtilityBar from '../components/layout/UtilityBar'
import Header from '../components/layout/Header'
import CheckoutStepper from '../components/shared/CheckoutStepper'
import TimeoutModal from '../components/shared/TimeoutModal'

const DIFFICULTY_TIMEOUTS: Record<string, number> = { easy: 15, medium: 10, hard: 5 }

const ALPHA = 'abcdefghijkmnpqrstuvwxyz'

function rand(min: number, max: number) { return Math.random() * (max - min) + min }

export default function CaptchaPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const captchaTimeout = DIFFICULTY_TIMEOUTS[params.get('difficulty') ?? 'hard'] ?? 15
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const answerRef = useRef('')
  const pageLoadedAtRef = useRef(Date.now())  // scenario 3 clock
  const [code, setCode] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [err, setErr] = useState('')
  const [timerSec, setTimerSec] = useState(10 * 60)
  const [timedOut, setTimedOut] = useState(false)
  const [processingSubmit, setProcessingSubmit] = useState(false)

  function drawCaptcha() {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let answer = ''
    for (let i = 0; i < 4; i++) answer += ALPHA[Math.floor(Math.random() * ALPHA.length)]
    answerRef.current = answer

    const W = canvas.width, H = canvas.height
    ctx.clearRect(0, 0, W, H)
    ctx.fillStyle = '#0c3f73'; ctx.fillRect(0, 0, W, H)
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(255,255,255,${rand(0.03, 0.12).toFixed(3)})`
      ctx.fillRect(rand(0, W), rand(0, H), rand(1, 2.5), rand(1, 2.5))
    }
    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = `rgba(255,255,255,${rand(0.12, 0.22).toFixed(3)})`
      ctx.lineWidth = rand(1, 2)
      ctx.beginPath()
      ctx.moveTo(0, rand(0, H))
      ctx.bezierCurveTo(rand(0, W), rand(0, H), rand(0, W), rand(0, H), W, rand(0, H))
      ctx.stroke()
    }
    const slot = W / 5
    for (let i = 0; i < 4; i++) {
      ctx.save()
      ctx.translate(slot * (i + 1) + rand(-6, 6), H / 2 + rand(-8, 8))
      ctx.rotate(rand(-0.32, 0.32))
      ctx.font = `700 ${rand(58, 70).toFixed(0)}px "Plus Jakarta Sans", system-ui, sans-serif`
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillStyle = '#ffffff'
      ctx.fillText(answer[i], 0, 0)
      ctx.restore()
    }
  }

  useEffect(() => { drawCaptcha() }, [])

  // Display timer (cosmetic)
  useEffect(() => {
    const t = setInterval(() => setTimerSec((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [])

  function fmtTimer() {
    const m = Math.floor(timerSec / 60), s = timerSec % 60
    return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const val = code.trim().toLowerCase()
    if (!val) { setErr('Please enter the verification code.'); return }
    if (val !== answerRef.current) {
      setErr('The verification code is incorrect. A new code has been generated — please try again.')
      drawCaptcha(); setCode(''); return
    }
    if (!agreed) { setErr('Please acknowledge the Purchase Policy and terms to continue.'); return }
    // Scenario 3: show processing loader, then popup if too slow
    if (Date.now() - pageLoadedAtRef.current > captchaTimeout * 1000) {
      setProcessingSubmit(true)
      setTimeout(() => { setProcessingSubmit(false); setTimedOut(true) }, 1500)
      return
    }
    navigate(`/securing?${params.toString()}`)
  }

  return (
    <div className="bg-surface-soft text-ink min-h-screen">
      {timedOut && (
        <TimeoutModal
          message="Oh-no! These tickets went fast and we don't have enough for your whole order right now. [#E0004]"
          onOk={() => navigate('/event?id=bts-arirang')}
        />
      )}
      <UtilityBar />
      <Header />
      <CheckoutStepper current={0} />

      <main className="max-w-[1180px] mx-auto px-4 sm:px-6 py-6 sm:py-9 pb-14 sm:pb-18">
        <form onSubmit={handleSubmit} noValidate className="bg-[#fcfcfd] border border-border rounded-card px-4 py-7 sm:px-12 sm:py-11 shadow-sm">

          {/* Captcha image */}
          <div className="flex flex-col items-center gap-2.5 mb-9">
            <canvas
              ref={canvasRef}
              width={248}
              height={184}
              className="rounded-md cursor-pointer shadow-[0_4px_14px_rgba(12,63,115,.22)]"
              onClick={drawCaptcha}
              title="Click to refresh"
              role="img"
              aria-label="Verification code image"
            />
            <button
              type="button"
              onClick={drawCaptcha}
              className="inline-flex items-center gap-1.5 text-[13px] text-ink-3 font-mono hover:text-brand transition-colors"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 4v5h-5"/></svg>
              refresh image
            </button>
          </div>

          {err && <div className="text-center text-rose font-semibold text-sm mb-1.5 min-h-5">{err}</div>}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 flex-wrap mb-6">
            <label htmlFor="code" className="text-base sm:text-[18px] font-medium text-ink text-center sm:text-left">Please enter the verification code</label>
            <input
              id="code"
              type="text"
              value={code}
              onChange={(e) => { setCode(e.target.value); setErr('') }}
              inputMode="text"
              autoComplete="off"
              maxLength={4}
              placeholder="Verification Code"
              className={`h-12 w-full sm:w-[220px] border rounded-md bg-white text-base px-4 text-ink tracking-[.14em] lowercase focus:outline-none focus:border-brand focus:shadow-[0_0_0_4px_rgba(30,95,217,.14)] ${err && !code ? 'border-rose shadow-[0_0_0_4px_rgba(225,29,72,.12)]' : 'border-border'}`}
            />
          </div>

          <p className="text-center text-ink-2 text-[15px] leading-[1.7] max-w-[720px] mx-auto mb-0">
            The verification code consists of only alphabetic letters and can be refreshed by clicking on its image.<br />
            Please do not operate on more than one window and submit this page as soon as possible to avoid verification failure.
          </p>

          <hr className="border-0 border-t border-border my-8" />

          <p className="text-ink-2 text-[15px] leading-[1.65] mb-6">
            If you have already opted in to receiving updates by electronic means (e.g. email, SMS etc.), including exclusive presales
            and offers from practicemaster, you will continue to receive them. If you want to stop receiving practicemaster marketing,
            you can update your preferences by visiting "My Profile" within your account.
          </p>

          <label className="flex items-start gap-3.5 mb-9 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => { setAgreed(e.target.checked); setErr('') }}
              className="mt-0.5 shrink-0 appearance-none w-[22px] h-[22px] border-[1.5px] border-[#b8bdc8] rounded cursor-pointer relative checked:bg-brand checked:border-brand transition-colors"
              style={agreed ? {} : undefined}
            />
            <span className="text-[15px] leading-[1.65] text-ink">
              I hereby acknowledge that I have read and agreed to{' '}
              <a href="#" className="text-brand font-semibold">Purchase Policy</a> and the terms and conditions of this
              event (including the Exchange and Refund Policy, Admission Policy and Conditions of Entry for the event), and authorize
              practicemaster to collect, process, utilize and internationally transmit my personal data in accordance with the{' '}
              <a href="#" className="text-brand font-semibold">Privacy Policy</a>.
            </span>
          </label>

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={processingSubmit}
              className="inline-flex items-center gap-2 px-11 py-3.5 bg-brand text-white rounded-md font-extrabold text-base hover:bg-brand-dark disabled:bg-[#c2c8d3] disabled:cursor-not-allowed active:translate-y-px transition-all"
            >
              {processingSubmit ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Processing…
                </>
              ) : 'Submit'}
            </button>
          </div>

          <p className="text-center mt-5 font-mono text-[13px] text-ink-3">
            session expires in <span className="text-rose font-medium">{fmtTimer()}</span> · do not refresh the browser
          </p>
        </form>
      </main>
    </div>
  )
}
