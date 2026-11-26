import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import type { Media } from '../data/media'
import { MEDIA } from '../data/media'

interface Props {
  media: Media
  className?: string
  imgClassName?: string
  priority?: boolean
  sizes?: string
  style?: CSSProperties
  /** Mostra selo "Imagem ilustrativa" quando a mídia estiver marcada como ilustrativa. */
  badge?: boolean
  position?: string
  children?: ReactNode
}

/** Imagem com carregamento otimizado e placeholder elegante caso o arquivo não exista. */
export default function SmartImage({ media, className = '', imgClassName = '', priority, sizes, style, badge, position, children }: Props) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const ref = useRef<HTMLImageElement>(null)

  useEffect(() => {
    setFailed(false)
    setLoaded(false)
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true)
  }, [media.src])

  // Si className ya especifica absolute o fixed, no agregamos relative por defecto
  const isPos = className.includes('absolute') || className.includes('fixed')
  const basePos = isPos ? '' : 'relative'

  return (
    <div className={`${basePos} overflow-hidden bg-sand ${className}`} style={style}>
      {failed ? (
        <Placeholder label={media.alt} />
      ) : (
        <img
          ref={ref}
          src={media.src}
          alt={media.alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={{ objectPosition: position }}
          className={`h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
      {badge && media.ilustrativa && !failed && (
        <span className="absolute bottom-2 left-2 bg-forest/70 px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-sm">
          Imagem ilustrativa
        </span>
      )}
      {children}
    </div>
  )
}

export function Placeholder({ label }: { label?: string }) {
  return (
    <div role="img" aria-label={label ?? 'Imagem a ser inserida'} className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-deep to-forest text-center">
      <img src={MEDIA.logo.src} alt="" className="h-16 opacity-50" />
      <span className="px-4 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-gold/80">Fotografia a ser inserida</span>
    </div>
  )
}
