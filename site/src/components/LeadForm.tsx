import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { SITE, waLink } from '../data/site'
import { loteMensagemWhatsApp } from '../data/lotes'
import { useLotes } from '../lib/lotesStore'
import { maskPhone, submitLead, validEmail, validPhone } from '../lib/leads'
import { IconWhatsApp } from './Icons'
import { trackEvent } from '../lib/tracking'

interface Props {
  defaultLote?: string
  origem: string
  dark?: boolean
  title?: string
}

type Errors = Partial<Record<'nome' | 'whatsapp' | 'email' | 'lote' | 'objetivo' | 'prazo' | 'financiamento', string>>

const OBJETIVOS = ['Construir minha residência', 'Investir', 'Construir e investir']
const PRAZOS = ['Imediatamente', 'Em até 3 meses', 'De 3 a 6 meses', 'De 6 a 12 meses', 'Ainda estou pesquisando']
const FINANC = ['Sim, financiamento bancário', 'Sim, financiamento próprio', 'Quero conhecer as opções', 'Não, pagamento à vista']


function Field({ id, name, children, o, e, lc }: { id: keyof Errors; name: string; children: ReactNode; o: string; e: Errors; lc: string }) {
  return (
    <div>
      <label htmlFor={`${o}-${id}`} className={`mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] ${lc}`}>{name}</label>
      {children}
      {e[id] && <p id={`${o}-${id}-err`} className="field-error" role="alert">{e[id]}</p>}
    </div>
  )
}
export default function LeadForm({ defaultLote = '', origem, dark, title }: Props) {
  const lotes = useLotes()
  const [v, setV] = useState({ nome: '', whatsapp: '', email: '', lote: defaultLote, objetivo: '', prazo: '', financiamento: '' })
  const [err, setErr] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')

  const validate = (x = v): Errors => {
    const e: Errors = {}
    if (x.nome.trim().split(/\s+/).filter(Boolean).length < 2 || x.nome.trim().length < 5) e.nome = 'Informe seu nome completo.'
    if (!validPhone(x.whatsapp)) e.whatsapp = 'Informe um WhatsApp válido com DDD.'
    if (x.email && !validEmail(x.email)) e.email = 'Informe um e-mail válido.'
    if (!x.lote) e.lote = 'Selecione um lote ou "Ainda não escolhi".'
    if (!x.objetivo) e.objetivo = 'Selecione uma opção.'
    if (!x.prazo) e.prazo = 'Selecione uma opção.'
    if (!x.financiamento) e.financiamento = 'Selecione uma opção.'
    return e
  }
  const set = (k: keyof typeof v, val: string) => {
    const next = { ...v, [k]: k === 'whatsapp' ? maskPhone(val) : val }
    setV(next)
    if (err[k]) setErr((p) => ({ ...p, [k]: validate(next)[k] }))
  }
  const blur = (k: keyof Errors) => setErr((p) => ({ ...p, [k]: validate()[k] }))

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErr(e)
    if (Object.keys(e).length) {
      document.getElementById(`${origem}-${Object.keys(e)[0]}`)?.focus()
      return
    }
    setState('sending')
    await submitLead({ ...v, origem })
    setState('done')
  }

  const label = dark ? 'text-ivory/80' : 'text-ink/80'
  const loteSel = lotes.find((l) => l.id === v.lote)

  if (state === 'done') {
    const msg = loteSel ? loteMensagemWhatsApp(loteSel) : `Olá! Acabei de enviar uma solicitação pelo site do ${SITE.nome} e gostaria de continuar o atendimento.`
    return (
      <div role="status" className={`p-8 text-center md:p-10 ${dark ? 'bg-deep text-ivory' : 'bg-white'}`}>
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-2xl text-forest">✓</div>
        <h3 className="font-serif text-3xl">Solicitação recebida, {v.nome.trim().split(' ')[0]}!</h3>
        <p className={`mt-3 ${dark ? 'text-ivory/75' : 'text-ink/75'}`}>Um consultor do Estância das Bromélias entrará em contato pelo WhatsApp informado.</p>
        <p className="mx-auto mt-4 max-w-md border border-dashed border-gold-dark/50 bg-gold/10 px-3 py-2 text-xs text-gold-dark">
          Confirmação demonstrativa: nesta maquete os dados não são enviados nem armazenados.
        </p>
        <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('whatsapp_click', { local: 'confirmacao', lote: v.lote })} className="btn btn-gold mt-6">
          <IconWhatsApp className="h-5 w-5" /> Continuar no WhatsApp
        </a>
      </div>
    )
  }

  const cls = (k: keyof Errors) => `field ${err[k] ? 'invalid' : ''}`
  const aria = (k: keyof Errors) => ({ 'aria-invalid': !!err[k], 'aria-describedby': err[k] ? `${origem}-${k}-err` : undefined })

  return (
    <form onSubmit={onSubmit} noValidate className={`space-y-5 p-6 md:p-9 ${dark ? 'bg-deep' : 'bg-white shadow-[0_30px_60px_-35px_rgba(23,41,31,.4)]'}`} data-form-origin={origem}>
      {title && <h3 className={`font-serif text-3xl ${dark ? 'text-ivory' : 'text-forest'}`}>{title}</h3>}
      <Field o={origem} e={err} lc={label} id="nome" name="Nome completo">
        <input id={`${origem}-nome`} className={cls('nome')} autoComplete="name" value={v.nome} onChange={(e) => set('nome', e.target.value)} onBlur={() => blur('nome')} placeholder="Seu nome" {...aria('nome')} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field o={origem} e={err} lc={label} id="whatsapp" name="WhatsApp">
          <input id={`${origem}-whatsapp`} className={cls('whatsapp')} type="tel" inputMode="tel" autoComplete="tel" value={v.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} onBlur={() => blur('whatsapp')} placeholder="(31) 99999-9999" {...aria('whatsapp')} />
        </Field>
        <Field o={origem} e={err} lc={label} id="email" name="E-mail (opcional)">
          <input id={`${origem}-email`} className={cls('email')} type="email" autoComplete="email" value={v.email} onChange={(e) => set('email', e.target.value)} onBlur={() => blur('email')} placeholder="voce@email.com" {...aria('email')} />
        </Field>
      </div>
      <Field o={origem} e={err} lc={label} id="lote" name="Lote de interesse">
        <select id={`${origem}-lote`} className={cls('lote')} value={v.lote} onChange={(e) => set('lote', e.target.value)} onBlur={() => blur('lote')} {...aria('lote')}>
          <option value="">Selecione…</option>
          <option value="indefinido">Ainda não escolhi</option>
          {lotes.map((l) => <option key={l.id} value={l.id}>Lote {l.numero}</option>)}
        </select>
      </Field>
      <Field o={origem} e={err} lc={label} id="objetivo" name="Pretende construir ou investir?">
        <select id={`${origem}-objetivo`} className={cls('objetivo')} value={v.objetivo} onChange={(e) => set('objetivo', e.target.value)} onBlur={() => blur('objetivo')} {...aria('objetivo')}>
          <option value="">Selecione…</option>
          {OBJETIVOS.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field o={origem} e={err} lc={label} id="prazo" name="Quando pretende comprar?">
          <select id={`${origem}-prazo`} className={cls('prazo')} value={v.prazo} onChange={(e) => set('prazo', e.target.value)} onBlur={() => blur('prazo')} {...aria('prazo')}>
            <option value="">Selecione…</option>
            {PRAZOS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
        <Field o={origem} e={err} lc={label} id="financiamento" name="Interesse em financiamento?">
          <select id={`${origem}-financiamento`} className={cls('financiamento')} value={v.financiamento} onChange={(e) => set('financiamento', e.target.value)} onBlur={() => blur('financiamento')} {...aria('financiamento')}>
            <option value="">Selecione…</option>
            {FINANC.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
      </div>
      <button type="submit" disabled={state === 'sending'} className="btn btn-gold w-full disabled:opacity-60">
        {state === 'sending' ? 'Enviando…' : 'Enviar solicitação'}
      </button>
      <p className={`text-center text-xs ${dark ? 'text-ivory/50' : 'text-ink/50'}`}>Seus dados serão usados apenas para o atendimento sobre o empreendimento.</p>
    </form>
  )
}
