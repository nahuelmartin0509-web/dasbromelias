import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <section className="on-dark flex min-h-[80svh] items-center bg-forest pt-28 text-center">
      <Seo title="Página não encontrada | Estância das Bromélias" description="A página procurada não foi encontrada." path="/404" noindex />
      <div className="container-x">
        <p className="eyebrow light mb-4">Erro 404</p>
        <h1 className="h-section text-ivory">Não encontramos esta página.</h1>
        <p className="mx-auto mt-5 max-w-md text-ivory/70">O endereço pode ter mudado ou o lote não existe. Volte ao catálogo para continuar explorando.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/lotes" className="btn btn-gold">Ver os lotes</Link>
          <Link to="/" className="btn btn-outline">Página inicial</Link>
        </div>
      </div>
    </section>
  )
}
