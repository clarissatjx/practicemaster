const STEPS = ['Seat selection', 'Confirmation', 'Payment', 'Finish']

interface Props {
  current: number // 0-indexed
}

export default function CheckoutStepper({ current }: Props) {
  const fillPct = current === 0 ? 0 : (current / (STEPS.length - 1)) * 100

  return (
    <nav className="max-w-[1100px] mx-auto mt-8 px-6" aria-label="Checkout progress">
      <ol className="list-none p-0 m-0 grid grid-cols-4 relative">
        {/* Track inside the ol — top-4 = 16px = centre of the 32px circles */}
        <div className="absolute left-[12.5%] right-[12.5%] top-4 h-0.5 bg-border pointer-events-none">
          <div
            className="absolute inset-y-0 left-0 bg-brand transition-all duration-400"
            style={{ width: `${fillPct}%` }}
          />
        </div>

        {STEPS.map((label, i) => {
          const done = i < current
          const active = i === current
          return (
            <li key={label} className="text-center">
              <div
                className={[
                  'w-8 h-8 rounded-full mx-auto mb-2.5 grid place-items-center font-bold text-[13px] font-mono border-2 relative z-10',
                  done || active
                    ? 'bg-brand border-brand text-white'
                    : 'bg-white border-border text-ink-3',
                  active ? 'shadow-[0_0_0_6px_rgba(30,95,217,.14)]' : '',
                ].join(' ')}
              >
                {done ? '✓' : i + 1}
              </div>
              <div className={`text-sm font-semibold ${done || active ? 'text-ink' : 'text-ink-3'}`}>
                {label}
              </div>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
