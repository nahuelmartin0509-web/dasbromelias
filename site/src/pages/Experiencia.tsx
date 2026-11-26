import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import Gallery from '../components/Gallery'
import type { GalleryItem } from '../components/Gallery'
import PlanInteractive from '../components/PlanInteractive'
import Tour3D from '../components/Tour3D'
import { PageBanner, SectionHead } from '../components/Section'
import { MEDIA } from '../data/media'

const BLOCOS = [
  { id: 'gourmet', t: 'Área gourmet', d: 'Um espaço equipado, com churrasqueira, bancada e varanda voltada para o jardim, pensado para reunir família e amigos.', m: [MEDIA.gourmetVaranda, MEDIA.gourmetChurrasqueira, MEDIA.gourmetBalcao] },
  { id: 'natureza', t: 'Natureza e paisagismo', d: 'Jardins de bromélias, lago com peixes e árvores frutíferas compõem um cenário que muda a cada estação.', m: [MEDIA.lago, MEDIA.jardimBromelias, MEDIA.limoeiro] },
  { id: 'portaria', t: 'Portaria e segurança', d: 'Portaria 24 horas, câmeras de segurança e reconhecimento facial para um cotidiano com tranquilidade.', m: [MEDIA.portaria, MEDIA.portaoEntrada, MEDIA.portaoAcesso] },
]

const GALERIA: GalleryItem[] = [
  { ...MEDIA.gourmetVaranda, legenda: 'Área gourmet', span: 'row-span-2' },
  { ...MEDIA.lago, legenda: 'Lago com peixes', span: 'row-span-2' },
  { ...MEDIA.jardimTrilha, legenda: 'Paisagismo', span: 'col-span-2' },
  { ...MEDIA.calcada, legenda: 'Passeios', },
  { ...MEDIA.bromelia, legenda: 'Bromélias' },
]

export default function Experiencia() {
  return (
    <>
      <Seo title="Infraestrutura e experiência | Condomínio de alto padrão em Ouro Preto" description="Conheça a infraestrutura do Estância das Bromélias: portaria 24 horas, reconhecimento facial, área gourmet, lago, paisagismo e ruas pavimentadas." path="/experiencia" image={MEDIA.lago.src} />
      <PageBanner eyebrow="Experiência" title="Cada detalhe pensado para viver melhor." subtitle="Infraestrutura concluída, áreas de convivência e uma natureza cuidada em cada canto do condomínio." image={MEDIA.gourmetVaranda} position="center 60%" />

      {BLOCOS.map((b, i) => (
        <section key={b.id} id={b.id} className={`section ${i % 2 ? 'bg-sand' : 'bg-ivory'}`}>
          <div className={`container-x grid items-center gap-12 lg:grid-cols-2 ${i % 2 ? '' : ''}`}>
            <div className={i % 2 ? 'lg:order-2' : ''}>
              <SectionHead eyebrow={`0${i + 1}`} title={b.t}>{b.d}</SectionHead>
            </div>
            <Reveal className={`grid grid-cols-3 gap-3 ${i % 2 ? 'lg:order-1' : ''}`}>
              <div className="img-zoom col-span-2 row-span-2 aspect-[4/5]"><SmartImage media={b.m[0]} badge className="h-full" /></div>
              <div className="img-zoom aspect-square"><SmartImage media={b.m[1]} badge className="h-full" /></div>
              <div className="img-zoom aspect-square"><SmartImage media={b.m[2]} badge className="h-full" /></div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section bg-ivory">
        <div className="container-x">
          <SectionHead eyebrow="Galeria" title="Momentos do condomínio." />
          <Reveal className="mt-10"><Gallery items={GALERIA} /></Reveal>
        </div>
      </section>

      <section id="plano" className="section on-dark scroll-mt-16 bg-forest">
        <div className="container-x">
          <SectionHead light eyebrow="Plano interativo" title="Explore o condomínio pela planta.">
            Selecione um lote para ver a metragem e abrir a página individual da unidade.
          </SectionHead>
          <Reveal className="mt-12"><PlanInteractive /></Reveal>
        </div>
      </section>

      <section id="recorrido" className="section on-dark scroll-mt-16 bg-deep">
        <div className="container-x">
          <SectionHead light eyebrow="Recorrido" title="Percorra o empreendimento.">
            Entorno, áreas comuns, terrenos e exemplos conceituais de construção em uma apresentação visual guiada.
          </SectionHead>
          <Reveal className="mt-12"><Tour3D /></Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20 text-center">
        <div className="container-x">
          <h2 className="h-section text-forest">Sinta o lugar pessoalmente.</h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/contato#agenda" className="btn btn-dark">Agendar visita</Link>
            <Link to="/lotes" className="btn btn-line">Ver lotes</Link>
          </div>
        </div>
      </section>
    </>
  )
}
