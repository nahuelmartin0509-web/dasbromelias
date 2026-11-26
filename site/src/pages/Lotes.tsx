import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import LotCard from '../components/LotCard'
import Reveal from '../components/Reveal'
import { PageBanner } from '../components/Section'
import { MEDIA } from '../data/media'
import { SITE, WA_GERAL, waLink } from '../data/site'
import { useLotes } from '../lib/lotesStore'
import { IconWhatsApp } from '../components/Icons'

type Filtro = 'todos' | 'disponiveis'
type Ordem = 'numero' | 'menor' | 'maior'

export default function Lotes() {
  const lotes = useLotes()
  const [filtro, setFiltro] = useState<Filtro>('todos')
  const [ordem, setOrdem] = useState<Ordem>('numero')

  const lista = useMemo(() => {
    const base = filtro === 'disponiveis' ? lotes.filter((l) => l.status === 'disponivel') : [...lotes]
    return base.sort((a, b) => (ordem === 'menor' ? a.area - b.area : ordem === 'maior' ? b.area - a.area : a.numero.localeCompare(b.numero)))
  }, [lotes, filtro, ordem])
  const nDisp = lotes.filter((l) => l.status === 'disponivel').length

  return (
    <>
      <Seo
        title="Lotes em condomínio fechado em Ouro Preto | Estância das Bromélias"
        description="Conheça os lotes do Estância das Bromélias, condomínio de alto padrão em Ouro Preto. Terrenos de 500 a 676 m² com infraestrutura concluída e financiamento."
        path="/lotes"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Lotes do Estância das Bromélias',
          itemListElement: lotes.map((l, i) => ({ '@type': 'ListItem', position: i + 1, name: `Lote ${l.numero}`, url: SITE.url + l.url })),
        }}
      />
      <PageBanner eyebrow="Catálogo de lotes" title="Encontre seu espaço." subtitle="Conheça os lotes disponíveis no Estância das Bromélias e encontre aquele que combina com seus planos." image={MEDIA.aereaLotes} position="center 62%" />

      <section className="section !pt-12 bg-ivory">
        <div className="container-x">
          <div className="sticky top-[60px] z-30 -mx-5 mb-10 flex flex-col gap-4 border-b border-forest/10 bg-ivory/95 px-5 py-4 backdrop-blur md:static md:mx-0 md:flex-row md:items-center md:justify-between md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-0">
            <div role="group" aria-label="Filtrar por disponibilidade" className="flex gap-2">
              {([['todos', `Todos os lotes (${lotes.length})`], ['disponiveis', `Disponíveis (${nDisp})`]] as const).map(([k, t]) => (
                <button key={k} type="button" aria-pressed={filtro === k} onClick={() => setFiltro(k)} className={`min-h-11 border px-5 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${filtro === k ? 'border-forest bg-forest text-ivory' : 'border-forest/25 text-forest hover:border-forest'}`}>{t}</button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <label htmlFor="ordem" className="text-xs font-bold uppercase tracking-[0.14em] text-ink/70">Metragem</label>
              <select id="ordem" className="field !w-auto !py-2.5 text-sm" value={ordem} onChange={(e) => setOrdem(e.target.value as Ordem)}>
                <option value="numero">Ordenar por número</option>
                <option value="menor">Menor metragem</option>
                <option value="maior">Maior metragem</option>
              </select>
            </div>
          </div>

          <p className="mb-8 text-sm text-ink/60" aria-live="polite">{lista.length} {lista.length === 1 ? 'lote encontrado' : 'lotes encontrados'}</p>

          {lista.length > 0 ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {lista.map((l, i) => (
                <li key={l.id}><Reveal delay={(i % 3) * 80}><LotCard lote={l} /></Reveal></li>
              ))}
            </ul>
          ) : (
            <div className="mx-auto max-w-xl border border-dashed border-forest/25 bg-white p-10 text-center">
              <h2 className="font-serif text-3xl text-forest">Nenhum lote com disponibilidade confirmada no momento.</h2>
              <p className="mt-3 text-ink/70">A disponibilidade é confirmada pela equipe comercial. Consulte um consultor para saber quais unidades estão liberadas.</p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <button type="button" onClick={() => setFiltro('todos')} className="btn btn-line">Ver todos os lotes</button>
                <a href={waLink(WA_GERAL)} target="_blank" rel="noopener noreferrer" className="btn btn-dark"><IconWhatsApp className="h-5 w-5" /> Consultar disponibilidade</a>
              </div>
            </div>
          )}

          <div className="mt-20 grid items-center gap-6 bg-forest p-8 text-ivory md:grid-cols-[1fr_auto] md:p-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl">Não encontrou o que procurava?</h2>
              <p className="mt-2 text-ivory/70">Um consultor apresenta as unidades liberadas e as condições de financiamento bancário ou próprio.</p>
            </div>
            <Link to="/contato" className="btn btn-gold">Falar com um consultor</Link>
          </div>
        </div>
      </section>
    </>
  )
}
