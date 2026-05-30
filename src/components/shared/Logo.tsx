import { Link } from 'react-router-dom'

interface LogoProps {
  dark?: boolean
  className?: string
}

export default function Logo({ dark = false, className = '' }: LogoProps) {
  const textColor = dark ? 'text-white' : 'text-ink'
  const markColor = dark ? 'text-brand-bright' : 'text-brand'
  const dotBg = dark ? 'bg-brand-bright' : 'bg-brand'

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2 font-extrabold text-[22px] tracking-tight no-underline ${textColor} ${className}`}
      aria-label="practicemaster home"
    >
      <span
        className={`w-2.5 h-2.5 rounded-[3px] ${dotBg} inline-block rotate-45 shrink-0`}
        aria-hidden="true"
      />
      <span>
        practice<span className={markColor}>master</span>
      </span>
    </Link>
  )
}
