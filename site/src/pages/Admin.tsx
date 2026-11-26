import Seo from '../components/Seo'
import { STATUS_LABEL, formatArea } from '../data/lotes'
import type { LoteStatus } from '../data/lotes'
import { resetLotes, setLoteArea, setLoteStatus, useLotes } from '../lib/lotesStore'

/** Painel demonstrativo de administração (salvo no navegador). Em produção: autenticação + API/CMS. */
export default function Admin() {
  const lotes = useLotes()
  return (
    <section className="min-h-screen bg-sand pb-20 pt-32">
      <Seo title="Administração do catálogo | Estância das Bromélias" description="Painel demonstrativo de status dos lotes." path="/admin" noindex />
      <div className="container-x">
        <p className="eyebrow">Painel demonstrativo</p>
        <h1 className="h-section mt-3 text-forest">Administração do catálogo</h1>
        <p className="mt-4 max-w-2xl text-sm text-ink/70">Altere o status e a metragem de cada unidade. As mudanças são aplicadas imediatamente no catálogo, nas páginas individuais e no plano, e ficam salvas apenas neste navegador. Lotes vendidos deixam de aparecer como disponíveis.</p>
        <button type="button" onClick={resetLotes} className="btn btn-line mt-6 !min-h-11">Restaurar dados originais</button>
        <div className="mt-8 overflow-x-auto bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-forest text-xs uppercase tracking-wider text-ivory"><tr><th className="p-4">Lote</th><th className="p-4">Metragem (m²)</th><th className="p-4">Status</th><th className="p-4">Exibição</th></tr></thead>
            <tbody>
              {lotes.map((l) => (
                <tr key={l.id} className="border-b border-forest/10">
                  <td className="p-4 font-semibold">Lote {l.numero}</td>
                  <td className="p-4"><input aria-label={`Metragem do lote ${l.numero}`} type="number" min={100} className="field !w-28 !py-2" value={l.area} onChange={(e) => e.target.value && setLoteArea(l.id, Number(e.target.value))} /></td>
                  <td className="p-4">
                    <select aria-label={`Status do lote ${l.numero}`} className="field !py-2" value={l.status} onChange={(e) => setLoteStatus(l.id, e.target.value as LoteStatus)}>
                      {(Object.keys(STATUS_LABEL) as LoteStatus[]).map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                    </select>
                  </td>
                  <td className="p-4 text-ink/70">{STATUS_LABEL[l.status]} · {formatArea(l.area)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
