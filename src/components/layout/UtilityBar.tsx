export default function UtilityBar() {
  return (
    <div className="bg-ink text-[#d7dae0] text-[13px]">
      <div className="max-w-content mx-auto px-6 py-[10px] flex items-center gap-[22px]">
        <button className="inline-flex items-center gap-2 px-1.5 py-1 rounded-md text-[#d7dae0] hover:text-white transition-colors">
          <span
            className="w-[18px] h-[18px] rounded-full border border-white/20 inline-block shrink-0"
            style={{
              background: 'linear-gradient(180deg, #ee2536 0 50%, #ffffff 50% 100%)',
            }}
            aria-hidden="true"
          />
          <span>SG</span>
        </button>
        <button className="inline-flex items-center gap-2 px-1.5 py-1 rounded-md text-[#d7dae0] hover:text-white transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>
          </svg>
          <span>EN</span>
        </button>
        <span className="flex-1" />
        <a href="#" className="inline-flex items-center gap-2 px-1.5 py-1 rounded-md text-[#d7dae0] hover:text-white transition-colors">
          Help
        </a>
      </div>
    </div>
  )
}
