import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import Home from './pages/Home'
import Lotes from './pages/Lotes'
import LoteDetalhe from './pages/LoteDetalhe'
import Experiencia from './pages/Experiencia'
import Localizacao from './pages/Localizacao'
import Contato from './pages/Contato'
import Admin from './pages/Admin'
import NotFound from './pages/NotFound'
import { trackEvent } from './lib/tracking'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    trackEvent('page_view', { path: pathname })
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 120)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lotes" element={<Lotes />} />
          <Route path="/lotes/:id" element={<LoteDetalhe />} />
          <Route path="/experiencia" element={<Experiencia />} />
          <Route path="/localizacao" element={<Localizacao />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </BrowserRouter>
  )
}
