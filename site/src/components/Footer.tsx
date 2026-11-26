import { Link } from 'react-router-dom'
import { NAV, SITE, WA_GERAL, waLink } from '../data/site'
import { Brand } from './Header'
import { IconInstagram, IconWhatsApp } from './Icons'
import { trackEvent } from '../lib/tracking'

export default function Footer() {
  return (
    <footer className="on-dark bg-forest pb-28 pt-20 text-ivory/80 md:pb-12">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Brand size="lg" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/65">
            {SITE.categoria} em {SITE.localizacao}. Natureza, segurança e liberdade a poucos minutos de um dos destinos mais encantadores do Brasil.
          </p>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm text-gold transition-colors hover:text-ivory">
            <IconInstagram /> @estanciadasbromelias.mg
          </a>
        </div>

        <nav aria-label="Rodapé" className="md:col-span-3">
          <h2 className="eyebrow mb-5 !font-sans">Navegação</h2>
          <ul className="space-y-3 text-sm">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="transition-colors hover:text-gold">{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="eyebrow mb-5 !font-sans">Contato</h2>
          <address className="space-y-3 text-sm not-italic">
            <p>{SITE.endereco}</p>
            <p><a href={`tel:${SITE.telefone.replace(/[^+\d]/g, '')}`} className="hover:text-gold">{SITE.telefone}</a></p>
            <p><a href={`mailto:${SITE.email}`} className="break-all hover:text-gold">{SITE.email}</a></p>
          </address>
          <a href={waLink(WA_GERAL)} onClick={() => trackEvent('whatsapp_click', { local: 'footer' })} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-6">
            <IconWhatsApp className="h-5 w-5" /> Falar no WhatsApp
          </a>
        </div>
      </div>

      <div className="container-x mt-16 flex flex-col gap-3 border-t border-ivory/10 pt-8 text-xs text-ivory/50 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} {SITE.nome}. Todos os direitos reservados.</p>
        <p>Imagens ilustrativas. Metragens, disponibilidade e condições comerciais sujeitas a confirmação. Maquete desenvolvida por ESFÁCIL | Soluções Digitais Imobiliárias.</p>
      </div>
    </footer>
  )
}
