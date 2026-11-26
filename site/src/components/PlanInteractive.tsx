import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MEDIA } from '../data/media'
import { formatArea, STATUS_LABEL } from '../data/lotes'
import { useLotes } from '../lib/lotesStore'
import { trackEvent } from '../lib/tracking'
import SmartImage from './SmartImage'
import { IconArrow } from './Icons'
import { StatusBadge } from './LotCard'

/** Planta de implantação com marcadores clicáveis sobre os rótulos "LT xx" visíveis na planta. */
export default function PlanInteractive() {
  const lotes = useLotes()
  const [sel, setSel] = useState<string | null>(null)
  const [hover, setHover] = useState<string | null>(null)
  const atual = lotes.find((l) => l.id === sel)
  const semPlano = lotes.filter((l) => !l.plano)

  const select = (id: string) => {
    setSel(id)
    trackEvent('lote_select_plan', { lote: id })
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div>
        <div className="overflow-x-auto border border-gold/30 bg-forest [scrollbar-color:#C4A36A_#17291F]" tabIndex={0} aria-label="Planta de implantação interativa — role para os lados no celular">
          <div className="relative min-w-[860px]" style={{ aspectRatio: '2000 / 1116' }}>
            <SmartImage media={MEDIA.implantacao} className="absolute inset-0 !bg-forest" />
            {lotes.filter((l) => l.plano).map((l) => {
              const ativo = sel === l.id
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => select(l.id)}
                  onMouseEnter={() => setHover(l.id)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(l.id)}
                  onBlur={() => setHover(null)}
                  aria-pressed={ativo}
                  aria-label={`Lote ${l.numero}, ${formatArea(l.area)}`}
                  className="group absolute z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                  style={{ left: `${l.plano!.x}%`, top: `${l.plano!.y - 3.2}%` }}
                >
                  {ativo && <span className="absolute h-7 w-7 rounded-full bg-gold/60" style={{ animation: 'pulse-ring 1.8s ease-out infinite' }} />}
                  <span className={`relative flex h-7 w-7 items-center justify-center rounded-full border text-[0.62rem] font-bold transition-all ${l.status === 'vendido' ? 'border-ivory/40 bg-ink/80 text-ivory/70' : ativo || hover === l.id ? 'scale-125 border-ivory bg-gold text-forest' : 'border-gold bg-forest/80 text-gold'}`}>
                    {l.numero}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-ivory/55">
          Planta ilustrativa. Os marcadores foram posicionados sobre os rótulos de lote visíveis na planta de implantação; limites e medidas exatas devem ser consultados no projeto registrado.
          {semPlano.length > 0 && <> Posição no plano a confirmar: {semPlano.map((l) => l.numero).join(', ')}.</>}
        </p>
      </div>

      <aside aria-live="polite" className="flex flex-col bg-deep p-6 md:p-7">
        {atual ? (
          <>
            <p className="eyebrow light">Lote selecionado</p>
            <p className="mt-2 font-serif text-6xl text-ivory">{atual.numero}</p>
            <p className="mt-2 font-serif text-3xl text-gold">{formatArea(atual.area)}</p>
            <p className="mt-1 text-xs text-ivory/55">{atual.areaConfirmada ? 'Metragem do lote' : 'Metragem provisória — a confirmar'}</p>
            <div className="mt-4"><StatusBadge status={atual.status} /></div>
            <div className="img-zoom mt-5 aspect-[16/10]"><SmartImage media={atual.imagem} className="h-full w-full" /></div>
            <Link to={atual.url} className="btn btn-gold mt-6 w-full">Ver página do lote <IconArrow /></Link>
          </>
        ) : (
          <>
            <p className="eyebrow light">Explore o plano</p>
            <p className="mt-3 font-serif text-3xl text-ivory">Selecione um lote na planta.</p>
            <p className="mt-3 text-sm text-ivory/65">Toque em um marcador numerado para ver a metragem e acessar a página individual da unidade.</p>
            <ul className="mt-6 grid grid-cols-5 gap-2" aria-label="Lista de lotes">
              {lotes.map((l) => (
                <li key={l.id}>
                  <button type="button" onClick={() => (l.plano ? select(l.id) : undefined)} disabled={!l.plano} title={l.plano ? STATUS_LABEL[l.status] : 'Posição no plano a confirmar'} className="h-10 w-full border border-gold/40 text-sm text-ivory transition-colors hover:bg-gold hover:text-forest disabled:cursor-not-allowed disabled:border-ivory/15 disabled:text-ivory/35 disabled:hover:bg-transparent">
                    {l.numero}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        <Link to="/lotes" className="mt-auto pt-6 text-xs font-semibold uppercase tracking-[0.18em] text-gold hover:text-ivory">Ver catálogo completo →</Link>
      </aside>
    </div>
  )
}
