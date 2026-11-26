// Camada de rastreamento — PRONTA PARA INTEGRAÇÃO. Nesta maquete nada é enviado a terceiros.
// Para ativar: carregue GTM/GA4/Meta Pixel no index.html; os eventos abaixo passam a ser
// repassados automaticamente (dataLayer / fbq). Para Conversion API, envie o mesmo evento
// (com event_id) a um endpoint server-side dentro de `sendServerEvent`.
type Params = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    dataLayer?: unknown[]
    fbq?: (...args: unknown[]) => void
  }
}

export type EventName =
  | 'page_view'
  | 'lead_submit'
  | 'whatsapp_click'
  | 'schedule_visit_click'
  | 'lote_view'
  | 'lote_select_plan'
  | 'gallery_open'

const META_MAP: Partial<Record<EventName, string>> = {
  lead_submit: 'Lead',
  whatsapp_click: 'Contact',
  schedule_visit_click: 'Schedule',
  lote_view: 'ViewContent',
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
async function sendServerEvent(_event: string, _params: Params, _eventId: string) {
  // TODO: POST /api/conversions (Meta Conversion API / GA4 Measurement Protocol)
}

export function trackEvent(name: EventName, params: Params = {}) {
  const eventId = `${name}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  window.dataLayer?.push({ event: name, event_id: eventId, ...params })
  const meta = META_MAP[name]
  if (meta && window.fbq) window.fbq('track', meta, params, { eventID: eventId })
  void sendServerEvent(name, params, eventId)
  if (import.meta.env.DEV) console.debug('[tracking]', name, params)
}
