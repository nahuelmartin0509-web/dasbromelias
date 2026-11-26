import { useState } from 'react'
import type { Media } from '../data/media'
import { MEDIA } from '../data/media'
import SmartImage from './SmartImage'
import { IconArrow } from './Icons'

// ---------------------------------------------------------------------------
// Preparado para receber um visor real: informe `viewerUrl` (Matterport, Kuula,
// Pannellum, 3DVista, Unreal Pixel Streaming etc.) e a seção passa a embutir o iframe.
// ---------------------------------------------------------------------------
export const TOUR_CONFIG: { viewerUrl: string | null } = { viewerUrl: null }

interface Slide { media?: Media; titulo: string; texto: string }
interface Etapa { id: string; nome: string; slides: Slide[] }

const ETAPAS: Etapa[] = [
  {
    id: 'entorno',
    nome: 'Entorno',
    slides: [
      { media: MEDIA.colinas, titulo: 'Colinas de Minas Gerais', texto: 'Horizontes abertos e vegetação ao redor do condomínio.' },
      { media: MEDIA.aereaCampo, titulo: 'Áreas verdes', texto: 'Vista aérea da paisagem natural no entorno dos lotes.' },
      { media: MEDIA.ouroPreto9, titulo: 'Ouro Preto', texto: 'O patrimônio histórico da região, a poucos minutos de distância.' },
    ],
  },
  {
    id: 'comuns',
    nome: 'Áreas comuns',
    slides: [
      { media: MEDIA.portaria, titulo: 'Portaria', texto: 'Acesso controlado, com portaria 24 horas.' },
      { media: MEDIA.gourmetVaranda, titulo: 'Área gourmet', texto: 'Espaço equipado para receber família e amigos.' },
      { media: MEDIA.lago, titulo: 'Lago e paisagismo', texto: 'Lago com peixes cercado por bromélias.' },
    ],
  },
  {
    id: 'terrenos',
    nome: 'Terrenos',
    slides: [
      { media: MEDIA.aereaNorte, titulo: 'Fileira norte', texto: 'Lotes distribuídos ao longo da via principal.' },
      { media: MEDIA.aereaSul, titulo: 'Fileira sul', texto: 'Lotes distribuídos ao longo da via principal.' },
      { media: MEDIA.rua, titulo: 'Ruas pavimentadas', texto: 'Infraestrutura concluída em todo o condomínio.' },
    ],
  },
  {
    id: 'conceito',
    nome: 'Conceito construtivo',
    slides: [{ titulo: 'Visualização conceitual', texto: 'Aqui entrarão renders de residências possíveis para os lotes. Imagem ilustrativa — projeto arquitetônico não incluído.' }],
  },
]

export function ConceitoPlaceholder({ legenda }: { legenda?: string }) {
  return (
    <div className="relative flex h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-deep via-forest to-deep">
      <svg viewBox="0 0 400 220" className="w-4/5 max-w-md text-gold/70" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
        <path d="M20 190h360" />
        <path d="M60 190v-70h130v70" />
        <path d="M40 120l85-48 85 48" />
        <path d="M190 190v-110h150v110" />
        <path d="M190 80h150" />
        <path d="M215 190v-55h30v55M270 110h45v40h-45zM80 140h30v30H80zM130 140h30v30h-30z" />
        <path d="M335 190c0-25 20-40 40-40" opacity=".5" />
        <circle cx="370" cy="42" r="14" opacity=".6" />
      </svg>
      <p className="mt-5 px-6 text-center text-[0.68rem] font-semibold uppercase tracking-[0.25em] text-gold">Render conceitual a ser inserido</p>
      {legenda && <p className="mt-2 px-6 text-center text-xs text-ivory/60">{legenda}</p>}
    </div>
  )
}

export default function Tour3D() {
  const [e, setE] = useState(0)
  const [s, setS] = useState(0)
  const etapa = ETAPAS[e]
  const slide = etapa.slides[s]
  const total = ETAPAS.reduce((a, x) => a + x.slides.length, 0)
  const pos = ETAPAS.slice(0, e).reduce((a, x) => a + x.slides.length, 0) + s

  const go = (dir: 1 | -1) => {
    let ne = e, ns = s + dir
    if (ns >= etapa.slides.length) { ne = (e + 1) % ETAPAS.length; ns = 0 }
    if (ns < 0) { ne = (e - 1 + ETAPAS.length) % ETAPAS.length; ns = ETAPAS[ne].slides.length - 1 }
    setE(ne); setS(ns)
  }

  if (TOUR_CONFIG.viewerUrl) {
    return <iframe src={TOUR_CONFIG.viewerUrl} title="Recorrido virtual do Estância das Bromélias" className="aspect-video w-full border-0" allowFullScreen loading="lazy" />
  }

  return (
    <div>
      <div role="tablist" aria-label="Etapas do recorrido" className="mb-4 flex flex-wrap gap-2">
        {ETAPAS.map((x, i) => (
          <button key={x.id} role="tab" aria-selected={i === e} type="button" onClick={() => { setE(i); setS(0) }} className={`min-h-11 border px-5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${i === e ? 'border-gold bg-gold text-forest' : 'border-ivory/25 text-ivory/80 hover:border-gold hover:text-gold'}`}>
            {x.nome}
          </button>
        ))}
      </div>

      <div className="relative aspect-[4/3] overflow-hidden bg-forest md:aspect-[16/8]">
        {slide.media ? <SmartImage key={slide.media.src} media={slide.media} badge className="absolute inset-0" imgClassName="scale-[1.02]" /> : <div className="absolute inset-0"><ConceitoPlaceholder /></div>}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-8">
          <div className="max-w-xl">
            <p className="eyebrow light mb-2">{etapa.nome} · {pos + 1}/{total}</p>
            <h3 className="font-serif text-3xl text-ivory md:text-5xl">{slide.titulo}</h3>
            <p className="mt-2 hidden text-sm text-ivory/80 md:block">{slide.texto}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Cena anterior" className="flex h-12 w-12 items-center justify-center border border-ivory/50 bg-black/30 text-ivory backdrop-blur-sm hover:bg-gold hover:text-forest"><IconArrow className="rotate-180" /></button>
            <button type="button" onClick={() => go(1)} aria-label="Próxima cena" className="flex h-12 w-12 items-center justify-center border border-ivory/50 bg-black/30 text-ivory backdrop-blur-sm hover:bg-gold hover:text-forest"><IconArrow /></button>
          </div>
        </div>
        <div className="absolute inset-x-0 top-0 h-0.5 bg-ivory/15"><div className="h-full bg-gold transition-all duration-500" style={{ width: `${((pos + 1) / total) * 100}%` }} /></div>
      </div>
      <p className="mt-4 text-xs text-ivory/55 md:hidden">{slide.texto}</p>
      <p className="mt-4 border-l-2 border-gold pl-4 text-xs leading-relaxed text-ivory/60">
        Navegação simulada por imagens. O recorrido 360° / 3D real ainda não foi implementado — esta seção está preparada para receber o visor definitivo.
      </p>
    </div>
  )
}
