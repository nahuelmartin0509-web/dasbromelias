import { useState } from 'react'
import { COMO_CHEGAR_URL } from '../data/site'
import { Pendente } from './Section'

// Mapa ESQUEMÁTICO (não geográfico): serve para dar noção de contexto regional.
// As distâncias comerciais só devem ser exibidas depois de confirmadas pelo cliente —
// preencha `distancia` abaixo para que passem a aparecer.
interface Ponto { id: string; nome: string; x: number; y: number; descricao: string; distancia?: string; principal?: boolean }

const PONTOS: Ponto[] = [
  { id: 'estancia', nome: 'Estância das Bromélias', x: 360, y: 290, descricao: 'Vale do Maracujá, Ouro Preto — Estr. Glaura, Amarantina.', principal: true },
  { id: 'glaura', nome: 'Glaura', x: 470, y: 360, descricao: 'Distrito de Ouro Preto, ao longo da estrada de acesso.' },
  { id: 'maracuja', nome: 'Vale do Maracujá', x: 250, y: 345, descricao: 'Região em que o condomínio está inserido.' },
  { id: 'ouropreto', nome: 'Ouro Preto', x: 500, y: 215, descricao: 'Cidade histórica, Patrimônio Mundial da UNESCO.' },
  { id: 'itabirito', nome: 'Itabirito', x: 200, y: 215, descricao: 'Município vizinho, na região metropolitana de Belo Horizonte.' },
  { id: 'bh', nome: 'Belo Horizonte', x: 330, y: 85, descricao: 'Capital de Minas Gerais.' },
]

export default function RegionMap() {
  const [sel, setSel] = useState('estancia')
  const p = PONTOS.find((x) => x.id === sel)!
  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <div className="relative overflow-hidden border border-gold/30 bg-deep">
        <svg viewBox="0 0 640 440" className="block w-full" role="img" aria-label="Mapa esquemático da região: Estância das Bromélias, Glaura, Vale do Maracujá, Ouro Preto, Itabirito e Belo Horizonte">
          <defs>
            <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#C4A36A" strokeOpacity=".08" /></pattern>
          </defs>
          <rect width="640" height="440" fill="#1d3226" />
          <rect width="640" height="440" fill="url(#grid)" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M-10 ${70 + i * 78} C 120 ${30 + i * 78}, 220 ${120 + i * 78}, 350 ${80 + i * 78} S 560 ${40 + i * 78}, 660 ${95 + i * 78}`} fill="none" stroke="#C4A36A" strokeOpacity=".09" />
          ))}
          <path d="M360 290 L470 360 M360 290 L250 345 M360 290 L500 215 M360 290 L200 215 M200 215 L330 85 M500 215 L330 85" stroke="#C4A36A" strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="5 6" fill="none" />
          {PONTOS.map((pt) => {
            const active = pt.id === sel
            return (
              <g key={pt.id} transform={`translate(${pt.x} ${pt.y})`} onClick={() => setSel(pt.id)} style={{ cursor: 'pointer' }}>
                {pt.principal && <circle r="20" fill="#C4A36A" fillOpacity=".18" style={{ animation: 'pulse-ring 2.4s ease-out infinite', transformOrigin: 'center', transformBox: 'fill-box' }} />}
                <circle r={pt.principal ? 9 : 6} fill={active || pt.principal ? '#C4A36A' : '#17291F'} stroke="#C4A36A" strokeWidth="2" />
                <text y={pt.principal ? -20 : -14} textAnchor="middle" fontSize={pt.principal ? 15 : 13} fill="#F7F6F1" fontFamily="Manrope, sans-serif" fontWeight={pt.principal ? 700 : 500}>{pt.nome}</text>
                <circle r="22" fill="transparent" />
              </g>
            )
          })}
        </svg>
        <p className="absolute bottom-2 left-3 right-3 text-[0.65rem] text-ivory/55">Diagrama esquemático e demonstrativo — não representa a localização exata nem as distâncias reais.</p>
      </div>

      <div className="flex flex-col bg-deep p-6 md:p-8">
        <p className="eyebrow light">Referência regional</p>
        <h3 className="mt-3 font-serif text-4xl text-ivory">{p.nome}</h3>
        <p className="mt-3 text-sm text-ivory/70">{p.descricao}</p>
        {!p.principal && (
          <p className="mt-5 text-sm text-ivory/80">
            Distância até o condomínio: {p.distancia ?? <Pendente>Distância a confirmar</Pendente>}
          </p>
        )}
        <ul className="mt-6 flex flex-wrap gap-2">
          {PONTOS.map((x) => (
            <li key={x.id}>
              <button type="button" onClick={() => setSel(x.id)} aria-pressed={x.id === sel} className={`min-h-10 border px-3 text-xs font-semibold uppercase tracking-wider transition-colors ${x.id === sel ? 'border-gold bg-gold text-forest' : 'border-ivory/25 text-ivory/80 hover:border-gold'}`}>{x.nome}</button>
            </li>
          ))}
        </ul>
        <a href={COMO_CHEGAR_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-auto w-full !mt-8">Como chegar</a>
      </div>
    </div>
  )
}
