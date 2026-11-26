import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV } from '../data/site'
import { MEDIA } from '../data/media'
import { IconClose } from './Icons'

export function Brand({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const h = size === 'lg' ? 'h-20' : 'h-11 md:h-12'
  return (
    <span className="flex items-center gap-3">
      <img src={MEDIA.logo.src} alt="Logotipo Estância das Bromélias" className={`${h} w-auto`} width={size === 'lg' ? 56 : 30} height={size === 'lg' ? 90 : 48} />
      <span className="font-serif leading-none text-ivory">
        <span className={`block tracking-[0.04em] ${size === 'lg' ? 'text-3xl' : 'text-xl md:text-[1.45rem]'}`}>Estância</span>
        <span className="block text-[0.58rem] font-sans font-semibold uppercase tracking-[0.34em] text-gold md:text-[0.62rem]">das Bromélias</span>
      </span>
    </span>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? 'bg-forest/95 shadow-[0_8px_30px_-12px_rgba(0,0,0,.5)] backdrop-blur-md' : 'bg-gradient-to-b from-black/45 to-transparent'}`}>
        <div className={`container-x flex items-center justify-between transition-all duration-500 ${solid ? 'py-2.5' : 'py-4 md:py-6'}`}>
          <Link to="/" aria-label="Estância das Bromélias — página inicial"><Brand /></Link>

          <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => `relative text-[0.72rem] font-semibold uppercase tracking-[0.2em] transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-gold after:transition-all ${isActive ? 'text-gold after:w-full' : 'text-ivory/85 after:w-0 hover:text-gold hover:after:w-full'}`}>
                {n.label}
              </NavLink>
            ))}
            <Link to="/contato" className="btn btn-gold !min-h-11 !px-6">Agendar visita</Link>
          </nav>

          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fechar menu' : 'Abrir menu'} className="flex h-12 w-12 items-center justify-center text-ivory lg:hidden">
            {open ? <IconClose /> : (
              <span className="flex flex-col gap-[7px]" aria-hidden="true"><i className="block h-px w-7 bg-ivory" /><i className="block h-px w-7 bg-ivory" /><i className="block h-px w-5 self-end bg-gold" /></span>
            )}
          </button>
        </div>
      </header>

      {/* Menu mobile colocado fora do header com backdrop-blur para evitar contenção de posição fixed */}
      <div id="menu-mobile" className={`fixed inset-x-0 bottom-0 top-[64px] z-50 overflow-y-auto bg-forest transition-all duration-500 lg:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <nav aria-label="Menu móvel" className="container-x flex min-h-full flex-col justify-between py-8 pb-24">
          <ul className="space-y-1">
            {NAV.map((n, i) => (
              <li key={n.to} style={{ transitionDelay: `${open ? 80 * i : 0}ms` }} className={`border-b border-ivory/10 transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `block py-4 font-serif text-4xl ${isActive ? 'text-gold' : 'text-ivory'}`}>{n.label}</NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-10 space-y-3">
            <Link to="/lotes" className="btn btn-gold w-full">Conhecer os lotes</Link>
            <Link to="/contato" className="btn btn-outline w-full">Agendar uma visita</Link>
          </div>
        </nav>
      </div>
    </>
  )
}
