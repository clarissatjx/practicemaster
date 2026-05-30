import Logo from '../shared/Logo'

export default function Footer() {
  return (
    <footer className="mt-24 pt-12 pb-8 bg-surface-soft border-t border-border text-ink-2">
      <div className="max-w-content mx-auto px-6">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-9">
          <div>
            <Logo className="mb-3.5" />
            <p className="text-sm text-ink-3 mt-3.5 max-w-[340px]">
              A practice marketplace for learning how to grab tickets fast. Not a real ticket seller.
            </p>
          </div>
          {[
            { heading: 'Explore', links: ['Concerts', 'Sports', 'Theatre', 'Family'] },
            { heading: 'Help', links: ['Buying tickets', 'Account', 'Refunds', 'Contact'] },
            { heading: 'Company', links: ['About', 'Careers', 'Press', 'Partners'] },
          ].map(({ heading, links }) => (
            <div key={heading}>
              <h4 className="text-[12px] font-sans tracking-[.12em] uppercase text-ink-3 mb-3.5">{heading}</h4>
              <ul className="flex flex-col gap-2.5 text-sm list-none p-0 m-0">
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-brand transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-9 pt-5 border-t border-border flex justify-between flex-wrap gap-3 text-[13px] text-ink-3">
          <span>© 2026 practicemaster. A learning sandbox.</span>
          <span className="font-mono text-[11px]">build · sg-2026.05</span>
        </div>
      </div>
    </footer>
  )
}
