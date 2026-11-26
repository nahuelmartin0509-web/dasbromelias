import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import SmartImage from '../components/SmartImage'
import Reveal from '../components/Reveal'
import Gallery from '../components/Gallery'
import type { GalleryItem } from '../components/Gallery'
import LotCard from '../components/LotCard'
import RegionMap from '../components/RegionMap'
import { SectionHead } from '../components/Section'
import { IconArrow, IconCondominio, IconEnergia, IconFace, IconFruta, IconGourmet, IconInfra, IconLago, IconPaisagismo, IconPortaria, IconRua, IconWhatsApp } from '../components/Icons'
import { MEDIA } from '../data/media'
import { LOTES_DESTAQUE } from '../data/lotes'
import { SITE, WA_GERAL, waLink } from '../data/site'
import { useLotes } from '../lib/lotesStore'
import { trackEvent } from '../lib/tracking'

const DIFERENCIAIS = [
  { Icon: IconCondominio, t: 'Condomínio fechado', d: 'Privacidade e tranquilidade em um ambiente residencial reservado e seguro.' },
  { Icon: IconPortaria, t: 'Portaria 24 horas', d: 'Controle de acesso permanente para a proteção e paz da sua família.' },
  { Icon: IconFace, t: 'Reconhecimento facial', d: 'Tecnologia biométrica de ponta para entrada ágil e segura.' },
  { Icon: IconInfra, t: 'Infraestrutura 100% pronta', d: 'Tudo pronto para construir imediatamente sem esperar obras.' },
  { Icon: IconEnergia, t: 'Água e energia', d: 'Redes subterrâneas e suprimentos prontos na porta de cada lote.' },
  { Icon: IconRua, t: 'Ruas pavimentadas', d: 'Vias com piso intertravado de alta resistência e calçadas amplas.' },
  { Icon: IconGourmet, t: 'Área gourmet equipada', d: 'Espaço com churrasqueira, forno de pizza e lounge integrado.' },
  { Icon: IconPaisagismo, t: 'Paisagismo exuberante', d: 'Jardins de bromélias e vegetação nativa harmonizada.' },
  { Icon: IconLago, t: 'Lago ornamental com peixes', d: 'Espelho d’água para relaxar contemplando a natureza.' },
  { Icon: IconFruta, t: 'Pomar de frutas', d: 'Árvores frutíferas com limões e frutos frescos no seu quintal.' },
]

const GALERIA: GalleryItem[] = [
  { ...MEDIA.portaria, legenda: 'Portaria Imponente', span: 'col-span-2 row-span-2' },
  { ...MEDIA.lago, legenda: 'Lago com Peixes', span: 'row-span-2' },
  { ...MEDIA.jardimTrilha, legenda: 'Jardim de Bromélias' },
  { ...MEDIA.gourmetVaranda, legenda: 'Área Gourmet' },
  { ...MEDIA.rua, legenda: 'Vias Pavimentadas', span: 'row-span-2' },
  { ...MEDIA.colinas, legenda: 'Vista das Montanhas', span: 'col-span-2', position: 'center 62%' },
  { ...MEDIA.limoeiro, legenda: 'Pomar Frutífero' },
  { ...MEDIA.aereaSul, legenda: 'Disposição dos Lotes', span: 'col-span-2' },
  { ...MEDIA.bromelia, legenda: 'Flora Nativa' },
]

const EXPERIENCIA = [
  { m: MEDIA.gourmetVaranda, t: 'Espaço Gourmet Completo', desc: 'Estrutura premium para reunir sua família e amigos com privacidade.', span: 'md:col-span-2 md:row-span-2' },
  { m: MEDIA.gourmetChurrasqueira, t: 'Churrasqueira & Grill', desc: 'Bancada em granito equipada e pronta para seus finais de semana.' },
  { m: MEDIA.lago, t: 'Lago Ornamental', desc: 'Um recanto de paz com deck e peixes ornamentais.', span: 'md:row-span-2' },
  { m: MEDIA.jardimBromelias, t: 'Paisagismo com Bromélias', desc: 'Espécies selecionadas emoldurando os caminhos do condomínio.' },
  { m: MEDIA.portaoEntrada, t: 'Acesso Controlado 24h', desc: 'Segurança e comodidade com controle de acesso biométrico.' },
  { m: MEDIA.gourmetSombra, t: 'Lounge ao Ar Livre', desc: 'Ambientes integrados com sombra natural e brisa das montanhas.', span: 'md:col-span-2' },
]

export default function Home() {
  const lotes = useLotes()
  const destaque = LOTES_DESTAQUE.map((id) => lotes.find((l) => l.id === id)).filter((l) => !!l)

  return (
    <>
      <Seo
        title="Estância das Bromélias | Lotes de Alto Padrão em Ouro Preto"
        description="Viva com exclusividade, natureza e segurança no Estância das Bromélias em Ouro Preto, MG. Lotes de 500 a 676 m² com infraestrutura concluída e financiamento facilitado."
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'WebSite', name: SITE.nome, url: SITE.url, inLanguage: 'pt-BR' },
            {
              '@type': 'Organization',
              name: SITE.nome,
              url: SITE.url,
              logo: `${SITE.url}${MEDIA.logo.src}`,
              telephone: SITE.telefone,
              email: SITE.email,
              sameAs: [SITE.instagram],
              address: { '@type': 'PostalAddress', streetAddress: 'Estr. Glaura - Amarantina', addressLocality: 'Ouro Preto', addressRegion: 'MG', postalCode: '35400-000', addressCountry: 'BR' },
            },
          ],
        }}
      />

      {/* 01 — HERO DE ALTO IMPACTO (Otimizado Desktop & Mobile) */}
      <section className="on-dark relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-forest">
        {/* Background Responsive: Mobile / Desktop */}
        <picture className="absolute inset-0 -z-20 h-full w-full">
          <source media="(max-width: 767px)" srcSet="/assets/hero/hero-mobile.webp" />
          <img
            src="/assets/hero/hero-principal.webp"
            alt="Entrada imponente do condomínio Estância das Bromélias ao entardecer"
            fetchPriority="high"
            loading="eager"
            className="h-full w-full object-cover object-[55%_50%] scale-105 transition-transform duration-1000 ease-out"
          />
        </picture>

        {/* Gradientes e Vinheta para Contraste Editorial Perfeito */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/40 to-black/60" />
        <div className="absolute inset-0 -z-10 bg-radial-gradient from-transparent via-black/25 to-forest/80" />

        {/* Conteúdo Centralizado e Estratificado */}
        <div className="container-x relative z-10 flex flex-col items-center text-center pt-28 pb-20 md:pt-36 md:pb-24">
          {/* Badge de Localização */}
          <div className="fade-up inline-flex items-center gap-2 rounded-full border border-gold/40 bg-forest/80 px-4 py-1.5 backdrop-blur-md mb-6 md:mb-8">
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
            <span className="eyebrow light text-[0.68rem] tracking-[0.25em]">Ouro Preto · Minas Gerais</span>
          </div>

          {/* Título Principal */}
          <h1 className="h-display fade-up-2 max-w-5xl text-ivory drop-shadow-md font-serif font-medium leading-[1.05]">
            Seu refúgio entre <br className="hidden sm:inline" />
            <span className="italic font-light text-gold">montanhas</span> e memórias.
          </h1>

          {/* Subtítulo */}
          <p className="fade-up-3 mt-6 max-w-2xl text-base font-light text-ivory/90 leading-relaxed md:text-xl md:leading-normal">
            Um condomínio exclusivo em Ouro Preto, onde natureza, segurança e liberdade se encontram para criar momentos inesquecíveis.
          </p>

          {/* Destaque Comercial */}
          <div className="fade-up-3 mt-6 flex items-center justify-center gap-3 text-xs md:text-sm font-semibold tracking-wider text-sand">
            <span className="h-px w-6 bg-gold/60" />
            <span>LOTES DE 500 A 676 M²</span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <span className="text-gold">INFRAESTRUTURA 100% CONCLUÍDA</span>
            <span className="h-px w-6 bg-gold/60" />
          </div>

          {/* Botões de Ação Imediata */}
          <div className="fade-up-3 mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <Link to="/lotes" className="btn btn-gold w-full sm:w-auto shadow-xl hover:shadow-gold/20">
              Conhecer os Lotes
            </Link>
            <Link to="/contato#agenda" onClick={() => trackEvent('schedule_visit_click', { local: 'hero' })} className="btn btn-outline w-full sm:w-auto backdrop-blur-sm">
              Agendar uma Visita
            </Link>
          </div>

          {/* Métricas Rápidas na Base do Hero */}
          <div className="fade-up-3 mt-14 grid w-full max-w-3xl grid-cols-2 gap-4 border-t border-ivory/15 pt-8 sm:grid-cols-4 text-center">
            <div>
              <p className="font-serif text-2xl md:text-3xl text-gold">100%</p>
              <p className="text-[0.62rem] uppercase tracking-wider text-ivory/70 mt-1">Obras Concluídas</p>
            </div>
            <div>
              <p className="font-serif text-2xl md:text-3xl text-gold">24h</p>
              <p className="text-[0.62rem] uppercase tracking-wider text-ivory/70 mt-1">Portaria & Segurança</p>
            </div>
            <div>
              <p className="font-serif text-2xl md:text-3xl text-gold">500 a 676m²</p>
              <p className="text-[0.62rem] uppercase tracking-wider text-ivory/70 mt-1">Área Privativa</p>
            </div>
            <div>
              <p className="font-serif text-2xl md:text-3xl text-gold">Financiamento</p>
              <p className="text-[0.62rem] uppercase tracking-wider text-ivory/70 mt-1">Bancário & Próprio</p>
            </div>
          </div>
        </div>

        {/* Indicador de rolagem */}
        <a href="#apresentacao" aria-label="Rolar para o conteúdo" className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[0.55rem] uppercase tracking-[0.3em] text-ivory/60 hover:text-gold transition-colors">
          <span>Explorar</span>
          <span className="h-6 w-px bg-gradient-to-b from-gold to-transparent" />
        </a>
      </section>

      {/* 02 — APRESENTAÇÃO EDITORIAL */}
      <section id="apresentacao" className="section overflow-hidden bg-ivory">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead eyebrow="O Empreendimento" title="Mais do que um terreno. Um lugar para construir sua história." />
            <Reveal delay={150}>
              <p className="mt-6 text-base md:text-lg leading-relaxed text-ink/80">
                Entre as montanhas e o clima ameno de Minas Gerais, o Estância das Bromélias foi planejado para quem busca exclusividade com liberdade. Cada metro quadrado preserva a tranquilidade da natureza aliada à segurança de um condomínio fechado de alto padrão.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-6">
                <Link to="/experiencia" className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-forest hover:text-gold-dark transition-colors">
                  Conhecer a infraestrutura <IconArrow />
                </Link>
                <a href={waLink(WA_GERAL)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-ink/70 hover:text-forest">
                  <IconWhatsApp className="h-4 w-4 text-[#1fa855]" /> Atendimento personalizado
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal className="relative lg:col-span-7">
            <div className="grid grid-cols-12 gap-3 md:gap-5">
              <div className="img-zoom col-span-7 row-span-2 aspect-[3/4] shadow-lg rounded-sm"><SmartImage media={MEDIA.jardimTrilha} className="h-full" /></div>
              <div className="img-zoom col-span-5 aspect-square shadow-lg rounded-sm"><SmartImage media={MEDIA.limoeiro} className="h-full" /></div>
              <div className="img-zoom col-span-5 aspect-[4/5] shadow-lg rounded-sm"><SmartImage media={MEDIA.lago} className="h-full" /></div>
            </div>
            <div className="absolute -bottom-6 left-4 bg-forest px-6 py-4 text-ivory shadow-2xl border-l-2 border-gold md:px-8 md:py-6">
              <p className="font-serif text-3xl md:text-4xl text-gold">500 a 676 m²</p>
              <p className="text-[0.62rem] uppercase tracking-[0.22em] text-ivory/70 mt-1">Terrenos Prontos para Construir</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 03 — DIFERENCIAIS EXCLUSIVOS */}
      <section className="section on-dark bg-forest relative">
        <div className="container-x">
          <SectionHead light eyebrow="Diferenciais" title="Tudo o que importa, já pronto para você.">
            Infraestrutura concluída, segurança permanente e uma natureza preservada em cada detalhe.
          </SectionHead>
          <ul className="mt-14 grid gap-px bg-gold/15 sm:grid-cols-2 lg:grid-cols-5">
            {DIFERENCIAIS.map(({ Icon, t, d }, i) => (
              <li key={t} className="group bg-forest">
                <Reveal delay={(i % 5) * 60} className="h-full p-6 md:p-7 transition-colors duration-500 group-hover:bg-deep">
                  <Icon className="mb-5 h-9 w-9 text-gold transition-transform duration-500 group-hover:-translate-y-1" />
                  <h3 className="font-serif text-xl md:text-2xl leading-snug text-ivory">{t}</h3>
                  <p className="mt-2 text-xs md:text-sm leading-relaxed text-ivory/65">{d}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 — GALERIA EDITORIAL */}
      <section className="section bg-sand">
        <div className="container-x">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHead eyebrow="Galeria do Empreendimento" title="O condomínio em cada ângulo." />
            <p className="max-w-sm text-xs md:text-sm text-ink/70">Toque em qualquer imagem para expandir em tela cheia e conferir os detalhes.</p>
          </div>
          <Reveal><Gallery items={GALERIA} /></Reveal>
        </div>
      </section>

      {/* 05 — CATÁLOGO DESTACADO */}
      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHead center eyebrow="Catálogo Selecionado" title="Encontre o espaço ideal para o seu próximo capítulo." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destaque.map((l, i) => (
              <Reveal key={l.id} delay={(i % 3) * 80}><LotCard lote={l} /></Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/lotes" className="btn btn-dark">Ver Todos os 20 Lotes</Link>
          </div>
        </div>
      </section>

      {/* 06 — EXPERIÊNCIA DO CONDOMÍNIO */}
      <section className="section on-dark bg-deep">
        <div className="container-x">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHead light eyebrow="Estrutura de Lazer" title="Cada detalhe pensado para viver melhor." />
            <Link to="/experiencia" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold hover:text-ivory transition-colors">
              Ver todos os detalhes <IconArrow />
            </Link>
          </div>
          <ul className="grid auto-rows-[200px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[240px] md:grid-cols-4">
            {EXPERIENCIA.map((x) => (
              <li key={x.t} className={x.span ?? ''}>
                <div className="img-zoom group relative h-full rounded-sm overflow-hidden shadow-md">
                  <SmartImage media={x.m} className="h-full" />
                  <span className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/30 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5">
                    <h3 className="font-serif text-2xl text-ivory md:text-3xl">{x.t}</h3>
                    {x.desc && <p className="mt-1 hidden text-xs text-ivory/75 md:block">{x.desc}</p>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 07 — NATUREZA E ENTORNO */}
      <section className="section bg-ivory">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="grid grid-cols-6 gap-3 md:gap-4">
            <div className="img-zoom col-span-4 aspect-[4/5] shadow-lg rounded-sm"><SmartImage media={MEDIA.colinas} className="h-full" /></div>
            <div className="col-span-2 flex flex-col gap-3 md:gap-4">
              <div className="img-zoom aspect-square shadow-lg rounded-sm"><SmartImage media={MEDIA.bromelia} className="h-full" /></div>
              <div className="img-zoom flex-1 shadow-lg rounded-sm"><SmartImage media={MEDIA.ouroPreto4} badge className="h-full" /></div>
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Natureza e Entorno" title="Localização privilegiada cercada pela natureza de Minas Gerais." />
            <Reveal delay={150}>
              <p className="mt-6 text-base md:text-lg leading-relaxed text-ink/80">
                O Estância das Bromélias integra o cenário bucólico do Vale do Maracujá com a rica herança cultural de Ouro Preto e a conveniência de Itabirito.
              </p>
              <ul className="mt-8 divide-y divide-forest/10 border-y border-forest/10">
                {[
                  ['Floresta Estadual do Uaimií', 'Reserva de mata atlântica vizinha, garantindo ar puro e biodiversidade perene.'],
                  ['Ouro Preto Histórica', 'Igrejas centenárias, arte barroca e gastronomia consagrada a poucos minutos.'],
                  ['Trilhas & Cachoeiras', 'Opções de ecoturismo e passeios ao ar livre para toda a família.'],
                ].map(([t, d]) => (
                  <li key={t} className="flex gap-4 py-4 md:py-5">
                    <span className="mt-1 font-serif text-xl text-gold-dark">◆</span>
                    <div><h3 className="font-serif text-xl md:text-2xl text-forest">{t}</h3><p className="text-xs md:text-sm text-ink/70 mt-0.5">{d}</p></div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 08 — LOCALIZAÇÃO */}
      <section className="section on-dark bg-forest">
        <div className="container-x">
          <SectionHead light eyebrow="Localização Estratégica" title="Entre a história de Ouro Preto e o acesso fácil a Belo Horizonte.">
            Vale do Maracujá, rota de Glaura e Amarantina. Acesso facilitado por vias pavimentadas.
          </SectionHead>
          <Reveal className="mt-10"><RegionMap /></Reveal>
          <div className="mt-8 text-center">
            <Link to="/localizacao" className="text-xs font-bold uppercase tracking-[0.2em] text-gold hover:text-ivory transition-colors">
              Explorar mapa detalhado e rotas →
            </Link>
          </div>
        </div>
      </section>

      {/* 09 — FINANCIAMENTO FACILITADO */}
      <section className="section relative overflow-hidden bg-sand">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead eyebrow="Facilidades de Aquisição" title="Seu próximo terreno pode estar mais próximo do que você imagina." />
            <Reveal delay={150}>
              <p className="mt-6 max-w-xl text-base md:text-lg text-ink/80">
                Oferecemos flexibilidade com financiamento bancário aprovado nas principais instituições ou condições de financiamento próprio direto.
              </p>
              <Link to="/contato?assunto=financiamento#contato" className="btn btn-dark mt-8">
                Consultar Condições Comerciais
              </Link>
            </Reveal>
          </div>
          <Reveal className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="border border-forest/15 bg-ivory p-6 shadow-sm">
              <p className="eyebrow mb-2">Modalidade</p>
              <h3 className="font-serif text-2xl text-forest">Financiamento Bancário</h3>
              <p className="mt-2 text-xs md:text-sm text-ink/65 leading-relaxed">Utilize seu banco de preferência com apoio da nossa equipe de assessoria.</p>
            </div>
            <div className="border border-forest/15 bg-ivory p-6 shadow-sm">
              <p className="eyebrow mb-2">Modalidade</p>
              <h3 className="font-serif text-2xl text-forest">Financiamento Próprio</h3>
              <p className="mt-2 text-xs md:text-sm text-ink/65 leading-relaxed">Negociação direta e sem burocracia adequada ao seu fluxo financeiro.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10 — CTA FINAL */}
      <section className="on-dark relative isolate overflow-hidden bg-forest py-20 text-center md:py-32">
        <SmartImage media={MEDIA.portaria} position="center 45%" className="absolute inset-0 -z-20 !bg-forest" />
        <div className="absolute inset-0 -z-10 bg-forest/80" />
        <div className="container-x relative z-10">
          <Reveal>
            <p className="eyebrow light mb-4">Venha Sentir o Lugar</p>
            <h2 className="h-display mx-auto max-w-4xl text-ivory">Conheça pessoalmente o Estância das Bromélias.</h2>
            <p className="mx-auto mt-5 max-w-xl text-base md:text-lg text-ivory/80 leading-relaxed">
              Agende sua visita exclusiva com um de nossos consultores e sinta o ar puro de Ouro Preto.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/contato#agenda" onClick={() => trackEvent('schedule_visit_click', { local: 'cta-final' })} className="btn btn-gold">
                Agendar Minha Visita
              </Link>
              <a href={waLink(WA_GERAL)} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { local: 'cta-final' })} className="btn btn-outline">
                <IconWhatsApp className="h-5 w-5" /> Falar com um Consultor
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
