import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import RegionMap from '../components/RegionMap'
import { PageBanner, Pendente, SectionHead } from '../components/Section'
import { MEDIA } from '../data/media'
import { COMO_CHEGAR_URL, SITE } from '../data/site'

const CIDADES = [
  { n: 'Ouro Preto', d: 'Patrimônio Mundial da UNESCO: ladeiras de pedra, igrejas barrocas, museus e a gastronomia mineira.', m: MEDIA.ouroPreto6 },
  { n: 'Itabirito', d: 'Município vizinho, referência regional em serviços e comércio, no caminho para Belo Horizonte.', m: MEDIA.ouroPreto2 },
  { n: 'Glaura', d: 'Distrito tranquilo de Ouro Preto, às margens da estrada que dá acesso ao condomínio.', m: MEDIA.colinas },
  { n: 'Vale do Maracujá', d: 'A região de campos e colinas em que o Estância das Bromélias está inserido.', m: MEDIA.aereaCampo },
  { n: 'Belo Horizonte', d: 'A capital mineira, com aeroporto, hospitais e serviços completos.', m: MEDIA.ouroPreto5 },
]

export default function Localizacao() {
  return (
    <>
      <Seo title="Localização | Terrenos em Ouro Preto e próximo a Belo Horizonte" description="Estância das Bromélias fica no Vale do Maracujá, em Ouro Preto, perto de Itabirito e Glaura. Veja o entorno e como chegar." path="/localizacao" image={MEDIA.ouroPreto4.src} />
      <PageBanner eyebrow="Localização" title="Entre as montanhas de Ouro Preto." subtitle="Vale do Maracujá, em Ouro Preto, com a natureza como vizinha e a história de Minas Gerais por perto." image={MEDIA.ouroPreto4} position="center 40%" />

      <section className="section bg-ivory">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead eyebrow="Endereço" title="Como chegar ao condomínio." />
            <Reveal delay={120}>
              <address className="mt-8 text-lg not-italic text-ink/80">{SITE.endereco}<br />{SITE.localizacao}</address>
              <p className="mt-4 text-xs text-ink/60">Endereço de referência publicado. A portaria do condomínio será indicada pela equipe comercial no agendamento da visita.</p>
              <a href={COMO_CHEGAR_URL} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-8">Como chegar</a>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7"><RegionMap /></Reveal>
        </div>
      </section>

      <section className="section bg-sand">
        <div className="container-x">
          <SectionHead eyebrow="Entorno" title="Cidades e lugares ao redor." />
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CIDADES.map((c, i) => (
              <li key={c.n}>
                <Reveal delay={(i % 3) * 80} className="h-full bg-white">
                  <div className="img-zoom aspect-[16/10]"><SmartImage media={c.m} badge className="h-full" /></div>
                  <div className="p-6">
                    <h3 className="font-serif text-3xl text-forest">{c.n}</h3>
                    <p className="mt-2 text-sm text-ink/70">{c.d}</p>
                    <p className="mt-4 text-xs text-ink/60">Distância: <Pendente>A confirmar</Pendente></p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-ink/55">Fotografias de Ouro Preto e região são imagens de referência temporárias e devem ser substituídas por material licenciado.</p>
        </div>
      </section>

      <section className="section on-dark bg-forest">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHead light eyebrow="Natureza" title="Floresta Estadual do Uaimií e as montanhas ao redor.">
              A região combina áreas preservadas, trilhas, cachoeiras e o patrimônio histórico de Ouro Preto, um convite constante ao ar livre.
            </SectionHead>
            <Link to="/contato#agenda" className="btn btn-gold mt-8">Agendar uma visita</Link>
          </div>
          <Reveal className="grid grid-cols-2 gap-3">
            <div className="img-zoom aspect-[3/4]"><SmartImage media={MEDIA.colinas} className="h-full" /></div>
            <div className="img-zoom mt-8 aspect-[3/4]"><SmartImage media={MEDIA.jardimTrilha} className="h-full" /></div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
