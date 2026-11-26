import { Link, useParams } from 'react-router-dom'
import Seo from '../components/Seo'
import SmartImage from '../components/SmartImage'
import Reveal from '../components/Reveal'
import Gallery from '../components/Gallery'
import type { GalleryItem } from '../components/Gallery'
import LotMiniMap from '../components/LotMiniMap'
import LeadForm from '../components/LeadForm'
import LotCard, { StatusBadge } from '../components/LotCard'
import { ConceitoPlaceholder } from '../components/Tour3D'
import { Pendente, SectionHead } from '../components/Section'
import { IconWhatsApp } from '../components/Icons'
import { MEDIA } from '../data/media'
import { SITE, waLink } from '../data/site'
import { formatArea, loteMensagemWhatsApp, STATUS_LABEL } from '../data/lotes'
import { useLote, useLotes } from '../lib/lotesStore'
import { trackEvent } from '../lib/tracking'
import { useEffect } from 'react'
import NotFound from './NotFound'

export default function LoteDetalhe() {
  const { id } = useParams()
  const lote = useLote(id)
  const lotes = useLotes()

  useEffect(() => {
    if (lote) trackEvent('lote_view', { lote: lote.id })
  }, [lote?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!lote) return <NotFound />

  const idx = lotes.findIndex((l) => l.id === lote.id)
  const prev = lotes[(idx - 1 + lotes.length) % lotes.length]
  const next = lotes[(idx + 1) % lotes.length]
  const vendido = lote.status === 'vendido'
  const outros = lotes.filter((l) => l.id !== lote.id && l.status !== 'vendido').slice(0, 3)

  const fotos: GalleryItem[] = [
    { ...lote.imagem, legenda: `Lote ${lote.numero}`, span: 'col-span-2 row-span-2' },
    ...(lote.galeria ?? [MEDIA.colinas, MEDIA.aereaNorte, MEDIA.rua, MEDIA.aereaCampo]).map((m, i) => ({ ...m, legenda: ['Vista das colinas', 'Fileira de lotes', 'Vias do condomínio', 'Áreas verdes'][i] ?? 'Condomínio', span: i === 3 ? 'col-span-2' : '' })),
  ]

  const caracteristicas: [string, React.ReactNode][] = [
    ['Superfície Privativa', <>{formatArea(lote.area)} {!lote.areaConfirmada && <Pendente>Metragem provisória</Pendente>}</>],
    ['Localização no Empreendimento', <>Estância das Bromélias — {SITE.localizacao}. {lote.plano ? 'Identificado na planta de implantação.' : <Pendente>Posição na planta a confirmar</Pendente>}</>],
    ['Disponibilidade Atual', <>{STATUS_LABEL[lote.status]}</>],
    ['Infraestrutura Concluída', 'Ruas pavimentadas com piso intertravado, rede de água e eletricidade na porta.'],
    ['Controle de Acesso', 'Condomínio fechado com guarita 24 horas, reconhecimento facial e monitoramento por câmeras.'],
    ['Condições Comerciais', 'Facilidades de aquisição: financiamento bancário aprovado e financiamento próprio sob medida.'],
    ['Topografia e Limites', <Pendente>Consulte memorial descritivo</Pendente>],
  ]

  return (
    <>
      <Seo
        title={`Lote ${lote.numero} | ${formatArea(lote.area)} | Estância das Bromélias - Ouro Preto`}
        description={`Lote ${lote.numero} com ${formatArea(lote.area)} no Estância das Bromélias, condomínio de alto padrão em Ouro Preto, MG. Infraestrutura completa e financiamento facilitado.`}
        path={lote.url}
        image={lote.imagem.src}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'RealEstateListing',
          name: `Lote ${lote.numero} — Estância das Bromélias`,
          url: SITE.url + lote.url,
          image: SITE.url + lote.imagem.src,
          inLanguage: 'pt-BR',
          about: { '@type': 'Place', name: `Lote ${lote.numero}`, floorSize: { '@type': 'QuantitativeValue', value: lote.area, unitCode: 'MTK' }, address: { '@type': 'PostalAddress', addressLocality: 'Ouro Preto', addressRegion: 'MG', addressCountry: 'BR' } },
        }}
      />

      {/* HERO INDIVIDUAL FULL RESPONSIVE */}
      <section className="on-dark relative isolate flex min-h-[90svh] items-end overflow-hidden bg-forest pb-12 pt-32 md:pb-20 md:pt-40">
        <SmartImage media={lote.imagem} priority className={`absolute inset-0 -z-20 !bg-forest ${vendido ? 'grayscale' : ''}`} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/60 to-black/40" />
        <div className="container-x w-full">
          {/* Breadcrumb */}
          <nav aria-label="Navegação" className="fade-up mb-4 md:mb-6 text-xs uppercase tracking-[0.2em] text-ivory/70">
            <Link to="/lotes" className="hover:text-gold transition-colors">Catálogo de Lotes</Link> <span className="mx-2 text-gold">/</span> Lote {lote.numero}
          </nav>

          <h1 className="h-display fade-up-2 max-w-4xl text-ivory font-serif leading-[1.08]">
            Lote {lote.numero} — Seu espaço para construir.
          </h1>

          <div className="fade-up-3 mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="font-serif text-4xl sm:text-5xl md:text-6xl text-gold font-medium">{formatArea(lote.area)}</p>
            <StatusBadge status={lote.status} />
            {!lote.areaConfirmada && <span className="text-xs text-ivory/60">Metragem provisória</span>}
          </div>

          <div className="fade-up-3 mt-8 flex flex-col gap-3 sm:flex-row">
            {vendido ? (
              <Link to="/lotes" className="btn btn-gold w-full sm:w-auto">Ver Outros Lotes</Link>
            ) : (
              <a href="#interesse" className="btn btn-gold w-full sm:w-auto">Tenho Interesse</a>
            )}
            <Link to={`/contato?lote=${lote.id}#agenda`} onClick={() => trackEvent('schedule_visit_click', { lote: lote.id })} className="btn btn-outline w-full sm:w-auto">
              Agendar Visita
            </Link>
            <a href="#galeria" className="btn btn-outline w-full sm:w-auto">Ver Fotos</a>
          </div>
        </div>
      </section>

      {vendido && (
        <div role="alert" className="bg-ink px-5 py-4 text-center text-sm text-ivory">
          Este lote já foi reservado/vendido. Conheça as unidades disponíveis abaixo.
        </div>
      )}

      {/* GALERIA */}
      <section id="galeria" className="section scroll-mt-16 bg-ivory">
        <div className="container-x">
          <SectionHead eyebrow="Galeria do Terreno" title={`O entorno do Lote ${lote.numero}.`}>
            {lote.fotoProvisoria ? 'Imagens de referência do condomínio e da região. As fotografias exclusivas deste terreno serão atualizadas em breve.' : 'Fotografias do terreno e do entorno natural.'}
          </SectionHead>
          <Reveal className="mt-8 md:mt-10"><Gallery items={fotos} /></Reveal>
        </div>
      </section>

      {/* LOCALIZAÇÃO NO CONDOMÍNIO */}
      <section className="section on-dark bg-forest">
        <div className="container-x">
          <SectionHead light eyebrow="Implantação Geral" title="Localização exata no condomínio." />
          <Reveal className="mt-8 md:mt-10 [&_p]:text-ivory/75 [&_strong]:text-gold"><LotMiniMap lote={lote} /></Reveal>
        </div>
      </section>

      {/* CARACTERÍSTICAS */}
      <section className="section bg-ivory">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHead eyebrow="Ficha Técnica" title="Informações e especificações." /></div>
          <dl className="divide-y divide-forest/10 border-y border-forest/10 lg:col-span-8">
            {caracteristicas.map(([k, v]) => (
              <Reveal key={k} className="grid gap-1 py-4 sm:grid-cols-[240px_1fr] sm:gap-6 md:py-5">
                <dt className="eyebrow">{k}</dt>
                <dd className="text-ink/85 text-sm md:text-base leading-relaxed">{v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* VISUALIZAÇÃO CONCEITUAL */}
      <section className="section bg-sand">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Inspiração Construtiva" title="Imagine sua residência aqui.">
              Uma referência arquitetônica conceitual ilustrando como uma casa moderna pode se harmonizar perfeitamente com a topografia do terreno.
            </SectionHead>
          </div>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-lg">
              {lote.renderConceitual ? <SmartImage media={lote.renderConceitual} className="absolute inset-0" /> : <ConceitoPlaceholder />}
              <span className="absolute inset-x-0 bottom-0 bg-forest/90 px-4 py-2 text-center text-[0.7rem] text-ivory">
                Imagem ilustrativa. Projeto arquitetônico não incluído na venda do terreno.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FORMULÁRIO DE INTERESSE */}
      {!vendido && (
        <section id="interesse" className="section on-dark scroll-mt-16 bg-forest">
          <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHead light eyebrow="Atendimento Comercial" title={`Receba informações completas sobre o Lote ${lote.numero}.`}>
                Preencha seus dados para receber a tabela de valores, opções de financiamento e agendar um horário com nossa equipe.
              </SectionHead>
              <div className="mt-8">
                <a href={waLink(loteMensagemWhatsApp(lote))} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { local: 'lote-form', lote: lote.id })} className="btn btn-gold">
                  <IconWhatsApp className="h-5 w-5" /> Atendimento via WhatsApp
                </a>
              </div>
            </div>
            <LeadForm key={lote.id} defaultLote={lote.id} origem={`lote-${lote.numero}`} title={`Interesse no Lote ${lote.numero}`} />
          </div>
        </section>
      )}

      {/* OUTROS LOTES */}
      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHead eyebrow="Outras Opções" title="Conheça mais lotes no empreendimento." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {outros.map((l) => <LotCard key={l.id} lote={l} />)}
          </div>
          <div className="mt-12 flex flex-wrap justify-between items-center gap-4 border-t border-forest/10 pt-6 text-xs font-bold uppercase tracking-[0.18em]">
            <Link to={prev.url} className="text-forest hover:text-gold-dark transition-colors">← Lote {prev.numero}</Link>
            <Link to="/lotes" className="text-forest hover:text-gold-dark transition-colors">Ver Todos os Lotes</Link>
            <Link to={next.url} className="text-forest hover:text-gold-dark transition-colors">Lote {next.numero} →</Link>
          </div>
        </div>
      </section>
    </>
  )
}
