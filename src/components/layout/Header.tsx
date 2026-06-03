import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../shared/Logo'

export default function Header() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (query.trim()) navigate(`/event?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-border">
      <div className="max-w-content mx-auto px-4 sm:px-6 py-3 sm:py-4 flex sm:grid sm:grid-cols-[auto_auto_1fr_auto] items-center gap-4 sm:gap-7">
        <Logo />

        <nav className="hidden sm:flex items-center gap-1" aria-label="Primary">
          {['Events', 'Categories', 'Venues'].map((label) => (
            <a
              key={label}
              href="#"
              className="px-3.5 py-2 rounded-full font-medium text-[15px] text-ink-2 hover:bg-surface-soft hover:text-ink transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>

        <form
          role="search"
          onSubmit={handleSearch}
          className="hidden sm:flex items-center bg-surface-soft border border-border rounded-full px-4 h-11 max-w-[520px] w-full justify-self-center focus-within:bg-white focus-within:border-brand focus-within:shadow-[0_0_0_4px_rgba(30,95,217,.12)] transition-all"
        >
          <svg className="text-ink-3 shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7"/>
            <path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            name="q"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search artists, events or venues"
            autoComplete="off"
            className="flex-1 bg-transparent outline-none font-[inherit] px-2.5 text-ink placeholder:text-ink-3"
          />
          <button
            type="submit"
            className="h-8 px-3.5 bg-brand text-white rounded-full font-semibold text-sm hover:bg-brand-dark transition-colors"
          >
            Search
          </button>
        </form>

        <a
          href="#"
          className="ml-auto sm:ml-0 inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 border border-border rounded-full font-semibold text-sm hover:bg-surface-soft transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          <span className="hidden sm:inline">My Account</span>
        </a>
      </div>
    </header>
  )
}
