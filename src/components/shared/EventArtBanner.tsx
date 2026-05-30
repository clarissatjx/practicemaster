import btsPng from '@assets/bts.png'

interface Props {
  compact?: boolean
}

export default function EventArtBanner({ compact = false }: Props) {
  return (
    <div
      className={`relative rounded-xl overflow-hidden ${compact ? 'aspect-[16/5]' : ''}`}
      style={{
        backgroundImage: `url(${btsPng})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    />
  )
}
