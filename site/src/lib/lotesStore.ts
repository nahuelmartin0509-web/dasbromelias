// Estado dos lotes: fonte de dados + sobreposições locais (painel /admin demonstrativo).
// Em produção, substitua loadOverrides/saveOverrides por chamada à API/CRM/CMS.
import { useSyncExternalStore } from 'react'
import { LOTES_BASE, buildLote } from '../data/lotes'
import type { Lote, LoteOverride, LoteStatus } from '../data/lotes'

const KEY = 'estancia:lotes:overrides:v1'
type Overrides = Record<string, LoteOverride>

let overrides: Overrides = load()
let snapshot: Lote[] = compute()
const listeners = new Set<() => void>()

function load(): Overrides {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') as Overrides
  } catch {
    return {}
  }
}

function compute(): Lote[] {
  return LOTES_BASE.map((l, i) => buildLote(l, i, overrides[l.id]))
}

function commit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(overrides))
  } catch {
    /* armazenamento indisponível: mantém apenas em memória */
  }
  snapshot = compute()
  listeners.forEach((fn) => fn())
}

export function setLoteStatus(id: string, status: LoteStatus) {
  overrides = { ...overrides, [id]: { ...overrides[id], status } }
  commit()
}

export function setLoteArea(id: string, area: number) {
  overrides = { ...overrides, [id]: { ...overrides[id], area } }
  commit()
}

export function resetLotes() {
  overrides = {}
  commit()
}

const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export const useLotes = () => useSyncExternalStore(subscribe, () => snapshot)
export const useLote = (id: string | undefined) => useLotes().find((l) => l.id === id)
