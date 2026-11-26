// ============================================================================
//  FONTE CENTRAL DE DADOS DOS LOTES
//  Para adicionar um lote: inclua um item em LOTES_BASE (a página /lotes/lote-XX,
//  o catálogo, o sitemap e o WhatsApp são gerados automaticamente).
//  Para alterar status/metragem: edite aqui ou use o painel /admin (demonstrativo).
// ============================================================================
import { LOTE_FOTOS_PROVISORIAS, MEDIA } from './media'
import type { Media } from './media'

export type LoteStatus = 'disponivel' | 'consultar' | 'reservado' | 'vendido'

export const STATUS_LABEL: Record<LoteStatus, string> = {
  disponivel: 'Disponível',
  consultar: 'Consultar disponibilidade',
  reservado: 'Reservado',
  vendido: 'Vendido',
}

export interface LoteBase {
  id: string
  numero: string
  /** Metragem em m². */
  area: number
  /** false = metragem provisória (demonstração) — substituir pela metragem registrada. */
  areaConfirmada: boolean
  /** Só use "disponivel" quando a disponibilidade estiver confirmada pelo cliente. */
  status: LoteStatus
  /** Posição do lote sobre a planta de implantação (%), apenas quando visível na planta. */
  plano?: { x: number; y: number }
  /** Imagem principal. Se omitida, usa uma imagem provisória do condomínio. */
  imagem?: Media
  /** Fotos adicionais do terreno (galeria da página individual). */
  galeria?: Media[]
  /** Render conceitual de residência (nunca apresentado como foto real). */
  renderConceitual?: Media
}

export interface Lote extends LoteBase {
  url: string
  imagem: Media
  fotoProvisoria: boolean
}

// Coordenadas lidas dos rótulos "LT xx" da planta de implantação (mapa.jpg, 2000×1116 px).
// Lotes sem rótulo legível na planta ficam sem marcador: posição "a confirmar".
const px = (x: number, y: number) => ({
  x: +((x / 2000) * 100).toFixed(2),
  y: +((y / 1116) * 100).toFixed(2),
})

// Metragens PROVISÓRIAS (faixa informada: 500 a 676 m²). Substituir pelos valores oficiais.
const LOTES_BASE: LoteBase[] = [
  { id: 'lote-01', numero: '01', area: 502, areaConfirmada: false, status: 'consultar' },
  { id: 'lote-02', numero: '02', area: 512, areaConfirmada: false, status: 'consultar', plano: px(788, 695) },
  { id: 'lote-03', numero: '03', area: 520, areaConfirmada: false, status: 'consultar', plano: px(851, 694) },
  { id: 'lote-04', numero: '04', area: 535, areaConfirmada: false, status: 'consultar', plano: px(917, 692) },
  { id: 'lote-05', numero: '05', area: 548, areaConfirmada: false, status: 'consultar', plano: px(985, 690) },
  { id: 'lote-06', numero: '06', area: 560, areaConfirmada: false, status: 'consultar', plano: px(1056, 688) },
  { id: 'lote-07', numero: '07', area: 575, areaConfirmada: false, status: 'consultar', plano: px(1129, 688) },
  { id: 'lote-08', numero: '08', area: 590, areaConfirmada: false, status: 'consultar', plano: px(1194, 686) },
  { id: 'lote-09', numero: '09', area: 604, areaConfirmada: false, status: 'consultar', plano: px(1255, 686) },
  { id: 'lote-10', numero: '10', area: 618, areaConfirmada: false, status: 'consultar', plano: px(1312, 685) },
  { id: 'lote-11', numero: '11', area: 630, areaConfirmada: false, status: 'consultar', plano: px(1368, 684) },
  { id: 'lote-12', numero: '12', area: 645, areaConfirmada: false, status: 'consultar', plano: px(1421, 683) },
  { id: 'lote-13', numero: '13', area: 676, areaConfirmada: false, status: 'consultar', plano: px(1489, 682) },
  { id: 'lote-14', numero: '14', area: 500, areaConfirmada: false, status: 'consultar' },
  { id: 'lote-15', numero: '15', area: 508, areaConfirmada: false, status: 'consultar' },
  { id: 'lote-16', numero: '16', area: 526, areaConfirmada: false, status: 'consultar' },
  { id: 'lote-17', numero: '17', area: 540, areaConfirmada: false, status: 'consultar' },
  { id: 'lote-18', numero: '18', area: 556, areaConfirmada: false, status: 'consultar' },
  { id: 'lote-19', numero: '19', area: 582, areaConfirmada: false, status: 'consultar' },
  { id: 'lote-20', numero: '20', area: 610, areaConfirmada: false, status: 'consultar' },
]

export interface LoteOverride {
  status?: LoteStatus
  area?: number
}

export function buildLote(base: LoteBase, index: number, override?: LoteOverride): Lote {
  const fallback = MEDIA[LOTE_FOTOS_PROVISORIAS[index % LOTE_FOTOS_PROVISORIAS.length]]
  const area = override?.area ?? base.area
  return {
    ...base,
    area,
    areaConfirmada: override?.area ? true : base.areaConfirmada,
    status: override?.status ?? base.status,
    url: `/lotes/${base.id}`,
    imagem: base.imagem ?? fallback,
    fotoProvisoria: !base.imagem,
  }
}

export const LOTES_PADRAO: Lote[] = LOTES_BASE.map((l, i) => buildLote(l, i))
export const LOTES_IDS = LOTES_BASE.map((l) => l.id)

/** Seis lotes em destaque na página principal (ids). */
export const LOTES_DESTAQUE = ['lote-02', 'lote-05', 'lote-08', 'lote-10', 'lote-13', 'lote-01']

export const loteMensagemWhatsApp = (l: Pick<Lote, 'numero'>) =>
  `Olá! Tenho interesse no Lote ${l.numero} do Estância das Bromélias. Gostaria de receber mais informações e consultar as condições disponíveis.`

export const formatArea = (n: number) => `${n.toLocaleString('pt-BR')} m²`

export { LOTES_BASE }
