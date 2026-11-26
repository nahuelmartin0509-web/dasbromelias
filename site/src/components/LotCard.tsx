import { Link } from 'react-router-dom'
import type { Lote, LoteStatus } from '../data/lotes'
import { STATUS_LABEL, formatArea } from '../data/lotes'
import SmartImage from './SmartImage'
import { IconArrow } from './Icons'

const COLORS: Record<LoteStatus, string> = {
  disponivel: 'bg-[#2f6b45] text-white',
  consultar: 'bg-gold text-forest',
  reservado: 'bg-[#8a6a2b] text-white',
  vendido: 'bg-ink text-white',
}

export function StatusBadge({ status, className = '' }: { status: LoteStatus; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] ${COLORS[status]} ${className}`}>
      <i className={`h-1.5 w-1.5 rounded-full ${status === 'disponivel' ? 'bg-white' : 'bg-current opacity-70'}`} />
      {STATUS_LABEL[status]}
    </span>
  )
}

export default function LotCard({ lote }: { lote: Lote }) {
  const vendido = lote.status === 'vendido'
  return (
    <article className="group flex flex-col bg-white shadow-[0_1px_0_rgba(23,41,31,.06)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(23,41,31,.45)]">
      <Link to={lote.url} className="img-zoom relative block aspect-[4/3]" aria-label={`Ver Lote ${lote.numero}`}>
        <SmartImage media={lote.imagem} className={`h-full w-full ${vendido ? 'grayscale' : ''}`} />
        <span className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent" />
        <StatusBadge status={lote.status} className="absolute left-4 top-4" />
        <span className="absolute bottom-4 left-5 font-serif text-4xl leading-none text-ivory">
          <span className="mb-1 block font-sans text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-gold">Lote</span>
          {lote.numero}
        </span>
      </Link>
      <div className="flex flex-1 flex-col justify-between gap-6 p-6">
        <div>
          <p className="font-serif text-3xl text-forest">{formatArea(lote.area)}</p>
          <p className="mt-1 text-xs text-ink/60">
            {lote.areaConfirmada ? 'Metragem do lote' : 'Metragem provisória — a confirmar'}
          </p>
        </div>
        <Link to={lote.url} className="btn btn-line w-full">
          {vendido ? 'Ver detalhes' : 'Conhecer lote'} <IconArrow />
        </Link>
      </div>
    </article>
  )
}
