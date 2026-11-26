import { useCallback, useEffect, useRef, useState } from 'react'
import type { Media } from '../data/media'
import SmartImage from './SmartImage'
import { IconClose } from './Icons'
import { trackEvent } from '../lib/tracking'

export interface GalleryItem extends Media {
  legenda: string
  /** Classes de grid para a composição editorial assimétrica. */
  span?: string
  position?: string
}

/** Lightbox acessível: setas, ESC, swipe e foco gerenciado. */
export function Lightbox({ items, index, onClose, onIndex }: { items: GalleryItem[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const item = items[index]
  const touch = useRef<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex])
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, prev, next])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Galeria de fotografias ampliada"
      className="fixed inset-0 z-[70] flex flex-col bg-black/95"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return
        const d = e.changedTouches[0].clientX - touch.current
        if (Math.abs(d) > 50) (d > 0 ? prev : next)()
        touch.current = null
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-ivory md:px-8">
        <span className="text-xs tracking-[0.2em] text-ivory/60">{index + 1} / {items.length}</span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Fechar galeria" className="flex h-12 w-12 items-center justify-center hover:text-gold"><IconClose /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 md:px-20" onClick={onClose}>
        <button type="button" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); prev() }} className="absolute left-1 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black/40 text-3xl text-ivory hover:text-gold md:left-6">‹</button>
        <img key={item.src} src={item.src} alt={item.alt} onClick={(e) => e.stopPropagation()} className="max-h-full max-w-full object-contain" style={{ animation: 'fade-up .5s both' }} />
        <button type="button" aria-label="Próxima foto" onClick={(e) => { e.stopPropagation(); next() }} className="absolute right-1 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black/40 text-3xl text-ivory hover:text-gold md:right-6">›</button>
      </div>
      <p className="px-4 py-4 text-center text-sm text-ivory/80">
        {item.legenda}{item.ilustrativa ? ' — imagem ilustrativa' : ''}
      </p>
    </div>
  )
}

/** Hook para controlar o lightbox em qualquer composição. */
export function useLightbox() {
  const [i, setI] = useState<number | null>(null)
  return { index: i, open: (n: number) => { setI(n); trackEvent('gallery_open', { indice: n }) }, close: () => setI(null), set: setI }
}

/** Composição editorial assimétrica (mosaico com tamanhos variados). */
export default function Gallery({ items }: { items: GalleryItem[] }) {
  const lb = useLightbox()
  return (
    <>
      <ul className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-2.5 sm:auto-rows-[190px] md:grid-cols-4 md:gap-4 lg:auto-rows-[230px]">
        {items.map((it, n) => (
          <li key={it.src} className={it.span ?? ''}>
            <button type="button" onClick={() => lb.open(n)} aria-label={`Ampliar: ${it.legenda}`} className="img-zoom group relative block h-full w-full text-left">
              <SmartImage media={it} position={it.position} className="h-full w-full" />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <span className="absolute bottom-3 left-4 right-4 font-serif text-lg text-ivory md:text-2xl">{it.legenda}</span>
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-ivory/50 text-ivory opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">+</span>
            </button>
          </li>
        ))}
      </ul>
      {lb.index !== null && <Lightbox items={items} index={lb.index} onClose={lb.close} onIndex={lb.set} />}
    </>
  )
}
