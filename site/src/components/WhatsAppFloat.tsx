import { useLocation, useMatch } from 'react-router-dom'
import { WA_GERAL, waLink } from '../data/site'
import { loteMensagemWhatsApp } from '../data/lotes'
import { useLote } from '../lib/lotesStore'
import { IconWhatsApp } from './Icons'
import { trackEvent } from '../lib/tracking'

export default function WhatsAppFloat() {
  const { pathname } = useLocation()
  const match = useMatch('/lotes/:id')
  const lote = useLote(match?.params.id)
  if (pathname.startsWith('/admin')) return null
  const msg = lote ? loteMensagemWhatsApp(lote) : WA_GERAL
  return (
    <a
      href={waLink(msg)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('whatsapp_click', { local: 'flutuante', lote: lote?.id })}
      aria-label={lote ? `Falar no WhatsApp sobre o Lote ${lote.numero}` : 'Falar no WhatsApp'}
      className="group fixed bottom-5 right-4 z-30 flex items-center gap-2.5 rounded-full bg-[#1fa855] p-3 text-white shadow-[0_10px_25px_-5px_rgba(0,0,0,.5)] transition-all hover:-translate-y-1 hover:bg-[#25c062] md:bottom-8 md:right-8 md:py-3.5 md:pl-4 md:pr-6"
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-[#1fa855]" style={{ animation: 'pulse-ring 2.8s ease-out infinite' }} aria-hidden="true" />
      <IconWhatsApp className="h-6 w-6 md:h-7 md:w-7" />
      <span className="hidden text-xs font-bold uppercase tracking-wider md:inline">{lote ? `Lote ${lote.numero}` : 'WhatsApp'}</span>
    </a>
  )
}
