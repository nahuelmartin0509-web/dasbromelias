import type { ReactNode } from 'react'
import Reveal from './Reveal'
import SmartImage from './SmartImage'
import type { Media } from '../data/media'

export function SectionHead({ eyebrow, title, children, center, light, as: Tag = 'h2' }: { eyebrow?: string; title: ReactNode; children?: ReactNode; center?: boolean; light?: boolean; as?: 'h1' | 'h2' }) {
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl`}>
      {eyebrow && <p className={`eyebrow mb-5 ${light ? 'light' : ''}`}>{eyebrow}</p>}
      <Tag className={`h-section ${light ? 'text-ivory' : 'text-forest'}`}>{title}</Tag>
      {children && <p className={`mt-6 text-base leading-relaxed md:text-lg ${light ? 'text-ivory/75' : 'text-ink/75'}`}>{children}</p>}
    </Reveal>
  )
}

/** Faixa de abertura das páginas internas (fundo fotográfico + título H1). */
export function PageBanner({ eyebrow, title, subtitle, image, position }: { eyebrow: string; title: string; subtitle: string; image: Media; position?: string }) {
  return (
    <section className="on-dark relative isolate flex min-h-[58vh] items-end overflow-hidden bg-forest pb-14 pt-40 md:min-h-[64vh] md:pb-20">
      <SmartImage media={image} priority position={position} className="absolute inset-0 -z-20 !bg-forest" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/55 to-forest/30" />
      <div className="container-x">
        <p className="eyebrow light fade-up mb-5">{eyebrow}</p>
        <h1 className="h-display fade-up-2 max-w-4xl text-ivory">{title}</h1>
        <p className="fade-up-3 mt-6 max-w-2xl text-base text-ivory/80 md:text-xl">{subtitle}</p>
      </div>
    </section>
  )
}

/** Marcador editável para dados ainda não fornecidos pelo cliente. */
export function Pendente({ children = 'A confirmar com o cliente' }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 border border-dashed border-gold-dark/60 bg-gold/10 px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider text-gold-dark">
      ✎ {children}
    </span>
  )
}
