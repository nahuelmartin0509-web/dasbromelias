import { Link, useSearchParams } from 'react-router-dom'
import Seo from '../components/Seo'
import LeadForm from '../components/LeadForm'
import { PageBanner, SectionHead } from '../components/Section'
import { IconCalendar, IconMapPin, IconWhatsApp } from '../components/Icons'
import { MEDIA } from '../data/media'
import { COMO_CHEGAR_URL, SITE, WA_GERAL, waLink } from '../data/site'
import { trackEvent } from '../lib/tracking'

export default function Contato() {
  const [params] = useSearchParams()
  const lote = params.get('lote') ?? ''
  const financ = params.get('assunto') === 'financiamento'

  return (
    <>
      <Seo title="Contato e agendamento de visita | Estância das Bromélias" description="Agende sua visita ao Estância das Bromélias em Ouro Preto ou fale com um consultor pelo WhatsApp, telefone ou e-mail." path="/contato" image={MEDIA.portaria.src} />
      <PageBanner eyebrow="Contato" title="Vamos conversar." subtitle="Agende uma visita ou tire suas dúvidas com a nossa equipe comercial." image={MEDIA.portaria} position="center 50%" />

      <section id="agenda" className="section scroll-mt-16 bg-ivory">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead eyebrow={financ ? 'Financiamento' : 'Agende sua visita'} title={financ ? 'Consulte as condições para o seu lote.' : 'Conheça o condomínio pessoalmente.'}>
              Preencha o formulário. Um consultor entra em contato pelo WhatsApp para combinar o melhor dia e horário.
            </SectionHead>
            <ul className="mt-10 space-y-6" id="contato">
              <li className="flex gap-4"><IconWhatsApp className="mt-1 h-6 w-6 text-forest" /><div><p className="eyebrow">WhatsApp e telefone</p><a href={waLink(WA_GERAL)} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { local: 'contato' })} className="text-lg text-forest underline-offset-4 hover:underline">{SITE.telefone}</a></div></li>
              <li className="flex gap-4"><IconCalendar className="mt-1 h-6 w-6 text-forest" /><div><p className="eyebrow">E-mail</p><a href={`mailto:${SITE.email}`} className="break-all text-forest underline-offset-4 hover:underline">{SITE.email}</a></div></li>
              <li className="flex gap-4"><IconMapPin className="mt-1 h-6 w-6 text-forest" /><div><p className="eyebrow">Endereço de referência</p><p className="text-ink/80">{SITE.endereco}</p><a href={COMO_CHEGAR_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-gold-dark hover:underline">Como chegar →</a></div></li>
            </ul>
            <p className="mt-8 text-sm text-ink/60">Horários de atendimento e visitas: a definir com o cliente. Veja também o <Link to="/lotes" className="underline">catálogo de lotes</Link>.</p>
          </div>
          <div className="lg:col-span-7"><LeadForm defaultLote={lote} origem="contato" /></div>
        </div>
      </section>
    </>
  )
}
