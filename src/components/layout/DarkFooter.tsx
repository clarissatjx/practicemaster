export default function DarkFooter() {
  return (
    <footer className="bg-[#141414] text-[#c9ccd2]">
      <div className="max-w-content mx-auto px-6 pt-12 pb-7">
        <div className="grid grid-cols-[1.4fr_repeat(4,1fr)] gap-7">
          <div>
            <a href="/" className="inline-flex items-center gap-2 font-extrabold text-[20px] tracking-tight text-white">
              <span className="w-2.5 h-2.5 rounded-[3px] bg-brand inline-block rotate-45 shrink-0" />
              <span>practice<span className="text-white">master</span></span>
            </a>
            <div className="mt-7 text-[13px] text-[#9aa0ab]">Let's Connect</div>
            <div className="flex gap-3 mt-3.5">
              {[
                <path key="fb" d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v6h3v-6h2.5l.5-3H14V9.5c0-.3.2-.5.5-.5z" />,
                <path key="x" d="M18 3h3l-7 8 8 10h-6l-5-6-5 6H3l8-9L3 3h6l4 5 5-5z" />,
              ].map((p, i) => (
                <a key={i} href="#" className="w-[34px] h-[34px] rounded-md bg-[#262626] grid place-items-center text-white hover:bg-[#333] transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">{p}</svg>
                </a>
              ))}
            </div>
            <p className="mt-6 text-[13px] text-[#9aa0ab] leading-relaxed max-w-[240px]">
              By continuing past this page, you agree to our <b className="text-white font-bold">terms of use</b>
            </p>
          </div>
          {[
            { h: 'Categories', l: ['Concerts', 'Sports', 'Arts, Theatre & Comedy', 'Family Entertainment'] },
            { h: 'Customer Care', l: ['Help Center', 'Contact Us', 'Terms of Use', 'News'] },
            { h: 'Be Part Of It', l: ['Ticket Your Event', 'Blog'] },
            { h: 'Corporate', l: ['Who We Are', 'Careers', 'Across The Globe'] },
          ].map(({ h, l }) => (
            <div key={h}>
              <h4 className="text-white font-bold text-base mb-4 m-0">{h}</h4>
              <ul className="list-none m-0 p-0 flex flex-col gap-3.5">
                {l.map((link) => (
                  <li key={link}><a href="#" className="text-sm text-[#c9ccd2] hover:text-white transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <hr className="border-0 border-t border-[#2a2a2a] my-8" />
        <div className="flex items-center justify-between gap-4 flex-wrap text-[13px] text-[#9aa0ab]">
          <div className="flex gap-3.5 flex-wrap">
            {['Purchase Policy', 'Privacy Policy', 'Cookies', 'Manage my cookies'].map((l, i) => (
              <span key={l} className="flex items-center gap-3.5">
                {i > 0 && <span className="text-[#4a4a4a]">|</span>}
                <a href="#" className="hover:text-white transition-colors">{l}</a>
              </span>
            ))}
          </div>
          <div>© 1999–2026 practicemaster. All rights reserved.</div>
        </div>
      </div>
    </footer>
  )
}
