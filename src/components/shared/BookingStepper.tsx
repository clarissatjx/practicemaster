const STEPS = ['The Lobby', 'Waiting Room', 'Queue', 'Pick Your Seats']

type StepState = 'done' | 'current' | 'upcoming'

interface Props {
  current: number // 0-indexed
}

export default function BookingStepper({ current }: Props) {
  const fillPct = current === 0 ? 0 : (current / (STEPS.length - 1)) * 100

  return (
    <nav className="mx-auto max-w-[880px] px-4 sm:px-10 pt-6 sm:pt-8 pb-5 sm:pb-7" aria-label="Booking progress">
      <ol className="list-none p-0 m-0 grid grid-cols-4 relative">
        {/* Track sits inside the ol so its top is relative to the circles, not the nav padding.
            left/right 12.5% = centre of the first/last column in a 4-col equal grid. */}
        <div className="absolute left-[12.5%] right-[12.5%] top-3 h-0.5 bg-white/20 pointer-events-none">
          <div
            className="absolute inset-y-0 left-0 bg-brand-bright transition-all duration-400"
            style={{ width: `${fillPct}%` }}
          />
        </div>

        {STEPS.map((label, i) => {
          const state: StepState = i < current ? 'done' : i === current ? 'current' : 'upcoming'
          return (
            <li key={label} className="flex flex-col items-center gap-2.5 text-center">
              <span
                className={[
                  'w-6 h-6 rounded-full grid place-items-center relative z-10 border-2',
                  state === 'upcoming'
                    ? 'bg-black border-white/40'
                    : 'bg-brand-bright border-brand-bright',
                  state === 'current' ? 'shadow-[0_0_0_6px_rgba(47,123,255,.18)]' : '',
                ].join(' ')}
              >
                {state !== 'upcoming' && (
                  <span className="w-2 h-2 rounded-full bg-white" />
                )}
              </span>
              <span
                className={[
                  'text-[12px] font-extrabold tracking-[.14em] uppercase',
                  state === 'upcoming' ? 'text-white/50' : 'text-white',
                ].join(' ')}
              >
                {label}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
