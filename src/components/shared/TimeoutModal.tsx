import { useEffect } from 'react'

interface Props {
  message: string
  onOk: () => void
}

export default function TimeoutModal({ message, onOk }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === 'Escape') onOk() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onOk])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded shadow-[0_8px_32px_rgba(0,0,0,.28)] max-w-[400px] w-full mx-4 overflow-hidden">
        <div className="bg-[#4a4a6a] px-4 py-2.5 text-white text-[13px] font-medium tracking-wide">
          practicemaster.sg says
        </div>
        <div className="px-5 py-4">
          <p className="text-[14px] text-ink leading-[1.6] m-0">{message}</p>
        </div>
        <div className="px-5 pb-4 flex justify-end">
          <button
            onClick={onOk}
            className="px-7 py-1.5 border border-[#a0a8b8] rounded text-[13px] text-ink hover:bg-surface-soft transition-colors focus:outline-none focus:ring-2 focus:ring-brand"
            autoFocus
          >
            OK
          </button>
        </div>
      </div>
    </div>
  )
}
