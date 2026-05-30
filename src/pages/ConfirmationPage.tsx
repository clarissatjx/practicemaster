import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import UtilityBar from '../components/layout/UtilityBar'
import Header from '../components/layout/Header'
import CheckoutStepper from '../components/shared/CheckoutStepper'
import DarkFooter from '../components/layout/DarkFooter'
import { PRICES } from '../lib/seatmap'

const EVENT = { name: "BTS World Tour 'Arirang' in Singapore", date: '17 Dec 2026 (Thu.) 07:00 pm', venue: 'National Stadium' }

function bookingFee(price: number) { return price >= 300 ? 20 : 10 }

interface Ticket { type: string; price: number; fee: number; subtotal: number }

function fmt(n: number) { return '$' + n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }

const DELIVERY_OPTS = [
  { value: '', label: 'Please Select', fee: 0 },
  { value: 'mobile', label: 'Mobile Ticket', fee: 0 },
  { value: 'delay', label: 'Ticket Delivery Delay', fee: 0 },
  { value: 'courier', label: 'Courier', fee: 15 },
]

const DELIVERY_DESC: Record<string, { title: string; body: string; fee: number }> = {
  mobile: {
    title: 'Mobile Ticket',
    body: 'Find your ticket(s) in your practicemaster Account. Your tickets will not be emailed to you. You will receive a confirmation email containing your order details after completing the transaction.',
    fee: 0,
  },
  delay: {
    title: 'Ticket Delivery Delay',
    body: "Tickets will only be issued to your practicemaster Account in the lead up to the event, typically around two (2) weeks before the event. Your tickets will not be emailed to you.",
    fee: 0,
  },
  courier: {
    title: 'Courier',
    body: 'Courier deliveries will occur during business hours and to Singapore addresses only. Please ensure a daytime address and a valid local contact number are provided.',
    fee: 15,
  },
}

export default function ConfirmationPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const tier = params.get('tier') || 'CAT 2'
  const section = params.get('section') || '210'
  const qty = parseInt(params.get('qty') || '1', 10)
  const isVip = tier === 'VIP'
  const ticketPrice = isVip ? 388 : (PRICES[tier] ?? 288)
  const ticketType = isVip ? 'VIP' : 'Standard'
  const orderNo = useRef((18000000 + Math.floor(Math.random() * 1999999)).toString())
  const orderRef = useRef(Math.random().toString(16).slice(2, 9))

  const fee = bookingFee(ticketPrice)
  const initTickets: Ticket[] = Array.from({ length: Math.max(1, qty) }, () => ({
    type: ticketType, price: ticketPrice, fee, subtotal: ticketPrice + fee,
  }))

  const [tickets, setTickets] = useState<Ticket[]>(initTickets)
  const [delivery, setDelivery] = useState('')
  const [secureYes, setSecureYes] = useState<boolean | null>(null)
  const [partnersYes, setPartnersYes] = useState<boolean | null>(null)
  const [checkoutErr, setCheckoutErr] = useState('')
  const [timerSec, setTimerSec] = useState(10 * 60)

  useEffect(() => {
    const t = setInterval(() => setTimerSec((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [])

  function fmtTimer() {
    const m = Math.floor(timerSec / 60), s = timerSec % 60
    return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`
  }

  const deliveryFee = DELIVERY_OPTS.find((o) => o.value === delivery)?.fee ?? 0
  const secureFee = secureYes ? tickets.length * 70.22 : 0
  const ticketTotal = tickets.reduce((sum, t) => sum + t.subtotal, 0)
  const grandTotal = ticketTotal + deliveryFee + secureFee

  function removeTicket(i: number) {
    if (tickets.length === 1) { alert('At least one ticket is required. To cancel, use "Cancel Order".'); return }
    setTickets((prev) => prev.filter((_, idx) => idx !== i))
  }

  function handleCheckout() {
    setCheckoutErr('')
    const missing: string[] = []
    if (!delivery) missing.push('Delivery Method')
    if (secureYes === null) missing.push('Secure Ticket')
    if (partnersYes === null) missing.push('Event Partners')
    if (missing.length) { setCheckoutErr('Please make a selection under: ' + missing.join(', ') + '.'); return }
    const out = new URLSearchParams()
    ;['id','tier','section','qty'].forEach((k) => { const v = params.get(k); if (v != null) out.set(k, v) })
    out.set('delivery', delivery)
    out.set('total', grandTotal.toFixed(2))
    out.set('order', orderNo.current)
    navigate(`/payment?${out}`)
  }

  return (
    <div className="bg-white text-ink min-h-screen">
      <UtilityBar />
      <Header />
      <CheckoutStepper current={1} />

      <main className="max-w-content mx-auto px-6 py-6 pb-15">
        {/* Deadline */}
        <div className="bg-[#fdecef] border border-[#f6cdd5] rounded-md px-5 py-4 text-center text-rose text-base font-semibold mb-7">
          Please fill out all the details below and submit your order within <span className="tabular-nums">{fmtTimer()}</span>.
        </div>

        {/* Contact Details */}
        <section className="mb-7">
          <h2 className="text-brand text-[17px] font-bold m-0 mb-3">Contact Details</h2>
          <div className="bg-[#f1f2f5] border border-[#d8dbe1] rounded px-7 py-6">
            <div className="grid grid-cols-[160px_1fr] gap-y-4 gap-x-3 text-[15px]">
              <div className="text-ink-2">Full Name</div><div className="font-bold">Your Name</div>
              <div className="text-ink-2">Email</div><div className="font-bold">your@email.com</div>
              <div className="text-ink-2">Mobile No.</div><div className="font-bold">+65 XXXX XXXX</div>
            </div>
          </div>
        </section>

        {/* Payment Method */}
        <section className="mb-7">
          <h2 className="text-brand text-[17px] font-bold m-0 mb-3">Payment Method</h2>
          <div className="bg-[#f1f2f5] border border-[#d8dbe1] rounded px-7 py-6">
            <label className="flex items-start gap-3.5">
              <input type="radio" defaultChecked name="payment" className="mt-0.5 shrink-0" />
              <span>
                <span className="font-bold block">Payment</span>
                <span className="text-ink-2 text-sm mt-1 block">Credit Cards (Visa / Mastercard / American Express), Atome, GrabPay, Apple Pay, Google Pay and WeChat are accepted</span>
              </span>
            </label>
          </div>
        </section>

        {/* Delivery Method */}
        <section className="mb-7">
          <h2 className="text-brand text-[17px] font-bold m-0 mb-3">Delivery Method</h2>
          <div className="bg-[#f1f2f5] border border-[#d8dbe1] rounded px-7 py-6">
            <select
              value={delivery}
              onChange={(e) => setDelivery(e.target.value)}
              className="w-full h-[50px] border border-[#c4c8d0] rounded bg-white font-[inherit] text-[15px] px-4 text-ink focus:outline-none focus:border-brand focus:shadow-[0_0_0_3px_rgba(30,95,217,.15)]"
            >
              {DELIVERY_OPTS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            {delivery && DELIVERY_DESC[delivery] && (
              <div className="mt-5">
                <h3 className="m-0 mb-3 text-base font-bold text-ink">{DELIVERY_DESC[delivery].title}</h3>
                <p className="m-0 text-[15px] leading-[1.65] text-ink">{DELIVERY_DESC[delivery].body}</p>
                <p className="mt-4 text-[15px] text-ink">Delivery Fee: {fmt(DELIVERY_DESC[delivery].fee)}</p>
              </div>
            )}
          </div>
        </section>

        {/* Secure Ticket */}
        <section className="mb-7">
          <h2 className="text-brand text-[17px] font-bold m-0 mb-3">Secure Ticket</h2>
          <div className="bg-[#f1f2f5] border border-[#d8dbe1] rounded px-7 py-6">
            <p className="text-[15px] leading-[1.7] text-ink m-0 mb-4">
              By upgrading to <strong>Secure Ticket</strong> you will be eligible to <strong>receive a refund if you are unable to attend</strong> for any of the listed conditions.
            </p>
            <ul className="list-none m-0 p-0 flex flex-col gap-3.5 mb-5">
              {['Illness (incl Covid-19) or injury happening to you, or a member of your immediate family', 'Mechanical breakdown, accident, fire or theft en route of a private vehicle', 'Adverse weather conditions including snow, frost, fog or storm where travel warnings are issued'].map((item) => (
                <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
                  <svg className="text-[#1f9d4d] shrink-0 mt-0.5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m5 12 5 5L20 7"/></svg>
                  <span><strong>{item.split(' ')[0]}</strong> {item.slice(item.split(' ')[0].length)}</span>
                </li>
              ))}
            </ul>
            <label className="flex items-start gap-3.5 mb-4 cursor-pointer">
              <input type="radio" name="secure" checked={secureYes === true} onChange={() => setSecureYes(true)} className="mt-0.5 shrink-0" />
              <span className="text-[15px] leading-relaxed">
                <span className="font-bold">Yes, please upgrade me to Secure Ticket for an additional {fmt(tickets.length * 70.22)}</span>
              </span>
            </label>
            <label className="flex items-start gap-3.5 cursor-pointer">
              <input type="radio" name="secure" checked={secureYes === false} onChange={() => setSecureYes(false)} className="mt-0.5 shrink-0" />
              <span className="text-[15px]">No, thank you. I do not wish to upgrade to a Secure Ticket.</span>
            </label>
          </div>
        </section>

        {/* Order Table */}
        <section className="mb-7">
          <h2 className="text-brand font-bold text-base m-0 mb-3">Order No. <span>{orderNo.current}</span></h2>
          <table className="w-full border-collapse bg-white border border-[#d8dbe1] text-[14px]">
            <thead>
              <tr>
                {['Item','Seat Info','Ticket Info','Booking Fee','Subtotal','Action'].map((h) => (
                  <th key={h} className="bg-brand text-white font-bold text-[15px] px-3.5 py-4 text-center border-r border-white/18 last:border-r-0">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tickets.map((t, i) => (
                <tr key={i} className="border-b border-border last:border-0">
                  <td className="px-3.5 py-4 w-[28%] text-left">
                    <div className="font-bold text-[15px] mb-1.5">{EVENT.name}</div>
                    <div className="flex items-center gap-1.5 text-ink-2 text-[13px] mt-0.5">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                      {EVENT.date}
                    </div>
                    <div className="flex items-center gap-1.5 text-ink-2 text-[13px] mt-0.5">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                      {EVENT.venue}
                    </div>
                  </td>
                  <td className="px-3.5 py-4 text-center">{section}<br/>Row 21 , Seat {5 + i}</td>
                  <td className="px-3.5 py-4 text-center">{tier}<br/>{t.type} {fmt(t.price)}</td>
                  <td className="px-3.5 py-4 text-center tabular-nums">{fmt(t.fee)}</td>
                  <td className="px-3.5 py-4 text-center tabular-nums">{fmt(t.subtotal)}</td>
                  <td className="px-3.5 py-4 text-center">
                    <button onClick={() => removeTicket(i)} className="bg-rose text-white px-4 py-2 rounded font-bold text-sm hover:bg-[#c01840] transition-colors">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-[#f1f2f5] border-b border-border">
                <td colSpan={4} className="px-3.5 py-4 text-right font-bold text-ink">Ticket Qty.</td>
                <td className="px-3.5 py-4 text-right font-bold text-brand tabular-nums">{tickets.length} ticket{tickets.length !== 1 ? 's' : ''}</td>
                <td className="bg-[#f1f2f5]" />
              </tr>
              <tr className="bg-[#f1f2f5] border-b border-border">
                <td colSpan={4} className="px-3.5 py-4 text-right font-bold text-ink">Delivery Fee</td>
                <td className="px-3.5 py-4 text-right font-bold text-brand tabular-nums">{fmt(deliveryFee)}</td>
                <td className="bg-[#f1f2f5]" />
              </tr>
              <tr className="bg-[#f1f2f5]">
                <td colSpan={4} className="px-3.5 py-4 text-right font-bold text-ink">Total</td>
                <td className="px-3.5 py-4 text-right font-bold text-rose text-base tabular-nums">{fmt(grandTotal)}</td>
                <td className="bg-[#f1f2f5]" />
              </tr>
            </tfoot>
          </table>
        </section>

        {/* Event Partners */}
        <section className="mb-7">
          <h2 className="text-brand text-[17px] font-bold m-0 mb-3">Event Partners</h2>
          <div className="bg-[#f1f2f5] border border-[#d8dbe1] rounded px-7 py-6">
            <p className="m-0 mb-3 text-[15px] leading-[1.65] text-ink">Don't miss out! You can receive updates about events from the organisers of this event.</p>
            <label className="flex items-start gap-3.5 mb-4 cursor-pointer">
              <input type="radio" name="partners" checked={partnersYes === true} onChange={() => setPartnersYes(true)} className="mt-0.5 shrink-0" />
              <span className="font-bold text-[15px]">Yes! I want to be kept updated by electronic means (email, SMS, etc.)</span>
            </label>
            <label className="flex items-start gap-3.5 cursor-pointer">
              <input type="radio" name="partners" checked={partnersYes === false} onChange={() => setPartnersYes(false)} className="mt-0.5 shrink-0" />
              <span className="text-[15px]">No, I don't want to hear from them</span>
            </label>
          </div>
        </section>

        {checkoutErr && (
          <div className="max-w-[640px] mx-auto mb-7 bg-[#fdecef] border border-[#f6cdd5] rounded-md px-5 py-3.5 text-center text-rose text-[15px] font-semibold">
            {checkoutErr}
          </div>
        )}

        <div className="flex justify-center gap-3.5 mt-9 flex-wrap">
          <button onClick={() => navigate('/')} className="inline-flex items-center gap-2 px-6 py-3.5 rounded border border-[#c4c8d0] bg-white text-ink font-bold text-[15px] hover:bg-surface-soft transition-colors">
            Cancel Order
          </button>
          <button onClick={() => navigate('/seats?id=bts-arirang')} className="inline-flex items-center gap-2 px-6 py-3.5 rounded border border-[#c4c8d0] bg-white text-ink font-bold text-[15px] hover:bg-surface-soft transition-colors">
            Continue Ordering
          </button>
          <button onClick={handleCheckout} className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-[#1f9d4d] border border-[#1f9d4d] text-white font-bold text-[15px] hover:bg-[#178040] active:translate-y-px transition-all">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m5 12 5 5L20 7"/></svg>
            Checkout
          </button>
        </div>

        {/* Ad slot */}
        <div className="mt-11 mx-auto max-w-[970px]">
          <div className="h-[110px] rounded-md border border-dashed border-border grid place-items-center text-ink-3 font-mono text-[12px] tracking-[.04em]"
            style={{ background: 'repeating-linear-gradient(135deg, #f4f6fa 0 12px, #eef1f6 12px 24px)' }}>
            [ 970 × 110 sponsored advertisement ]
          </div>
          <div className="mt-2 text-center text-[11px] text-ink-3 uppercase tracking-[.12em]">Advertisement</div>
        </div>
      </main>

      <DarkFooter />
    </div>
  )
}
