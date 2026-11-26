// Envio de leads — DEMONSTRATIVO. Nenhum dado sai do navegador nesta maquete.
// Para integrar ao CRM, troque o corpo de `submitLead` por um fetch ao endpoint
// (RD Station, HubSpot, Pipedrive, Kommo, webhook etc.). O formato do payload já é estável.
import { trackEvent } from './tracking'

export interface LeadPayload {
  nome: string
  whatsapp: string
  email?: string
  lote: string
  objetivo: string
  prazo: string
  financiamento: string
  origem: string
}

export async function submitLead(lead: LeadPayload): Promise<{ ok: true }> {
  await new Promise((r) => setTimeout(r, 700)) // simula latência de rede
  trackEvent('lead_submit', { lote: lead.lote, origem: lead.origem, objetivo: lead.objetivo })
  return { ok: true }
}

export const onlyDigits = (v: string) => v.replace(/\D/g, '')

export function maskPhone(v: string) {
  const d = onlyDigits(v).slice(0, 11)
  if (d.length <= 2) return d
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export const validPhone = (v: string) => {
  const d = onlyDigits(v)
  return d.length === 10 || d.length === 11
}
export const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
