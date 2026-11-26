import { MEDIA } from '../data/media'
import type { Lote } from '../data/lotes'
import SmartImage from './SmartImage'
import { Pendente } from './Section'

const RATIO = 1116 / 2000

/** Plano geral com o lote destacado (zoom + miniatura da planta completa). */
export default function LotMiniMap({ lote }: { lote: Lote }) {
  const p = lote.plano
  const ZOOM = 3.2
  return (
    <div className="grid gap-4 md:grid-cols-[1.5fr_1fr]">
      <div className="relative aspect-[16/10] overflow-hidden border border-gold/30 bg-forest [container-type:size]">
        {p ? (
          <>
            <img
              src={MEDIA.implantacao.src}
              alt={`Detalhe da planta de implantação com o Lote ${lote.numero} destacado`}
              loading="lazy"
              className="absolute max-w-none"
              style={{ width: `${ZOOM * 100}cqw`, left: `calc(50cqw - ${(p.x / 100) * ZOOM * 100}cqw)`, top: `calc(50cqh - ${((p.y - 3.2) / 100) * ZOOM * RATIO * 100}cqw)` }}
            />
            <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <span className="absolute h-12 w-12 rounded-full border-2 border-gold" style={{ animation: 'pulse-ring 2s ease-out infinite' }} />
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gold text-xs font-bold text-forest shadow-lg">{lote.numero}</span>
            </span>
          </>
        ) : (
          <SmartImage media={MEDIA.implantacao} className="absolute inset-0 !bg-forest" />
        )}
      </div>

      <div className="flex flex-col gap-4">
        <div className="relative aspect-[2000/1116] overflow-hidden border border-gold/30 bg-forest">
          <SmartImage media={MEDIA.implantacao} className="absolute inset-0 !bg-forest" />
          {p && (
            <span className="absolute flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center" style={{ left: `${p.x}%`, top: `${p.y - 3.2}%` }}>
              <span className="absolute h-5 w-5 rounded-full bg-gold/70" style={{ animation: 'pulse-ring 1.8s ease-out infinite' }} />
              <span className="relative h-3 w-3 rounded-full border border-forest bg-gold" />
            </span>
          )}
        </div>
        {p ? (
          <p className="text-sm text-ink/75">
            O <strong className="text-forest">Lote {lote.numero}</strong> está destacado sobre a planta de implantação do condomínio, na fileira {p.y < 55 ? 'norte' : 'sul'} da via principal.
          </p>
        ) : (
          <p className="text-sm text-ink/75">
            A posição exata do <strong className="text-forest">Lote {lote.numero}</strong> na planta de implantação será indicada assim que o cliente confirmar. <Pendente>Posição a confirmar</Pendente>
          </p>
        )}
        <p className="text-xs text-ink/50">Planta ilustrativa. Consulte o projeto registrado para limites e medidas oficiais.</p>
      </div>
    </div>
  )
}
