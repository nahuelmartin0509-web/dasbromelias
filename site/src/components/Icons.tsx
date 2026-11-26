import type { ReactNode, SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const base = (p: P): P => ({
  width: 40,
  height: 40,
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  ...p,
})
const S = ({ p, children }: { p: P; children: ReactNode }) => <svg {...base(p)}>{children}</svg>

export const IconCondominio = (p: P) => (
  <S p={p}><path d="M6 40V20l18-12 18 12v20" /><path d="M16 40V28h16v12" /><path d="M6 40h36" /><path d="M24 8v6" /></S>
)
export const IconPortaria = (p: P) => (
  <S p={p}><path d="M8 40V12M40 40V12M8 12h32" /><path d="M14 40V20h20v20" /><path d="M24 20v20M14 30h20" /><circle cx="24" cy="6" r="1.5" /></S>
)
export const IconFace = (p: P) => (
  <S p={p}><path d="M6 15V9a3 3 0 0 1 3-3h6M33 6h6a3 3 0 0 1 3 3v6M42 33v6a3 3 0 0 1-3 3h-6M15 42H9a3 3 0 0 1-3-3v-6" /><path d="M18 19v3M30 19v3M24 22v6h-2M18 32c3 3 9 3 12 0" /></S>
)
export const IconCamera = (p: P) => (
  <S p={p}><rect x="6" y="14" width="28" height="20" rx="3" /><path d="M34 22l8-5v14l-8-5" /><circle cx="20" cy="24" r="4" /></S>
)
export const IconInfra = (p: P) => (
  <S p={p}><path d="M6 40h36" /><path d="M10 40V24l8-6 8 6v16" /><path d="M26 40V16l8-6 8 6v24" /><path d="M16 40v-8h4v8" /></S>
)
export const IconEnergia = (p: P) => (
  <S p={p}><path d="M27 6L12 26h10l-2 16 16-22H26z" /></S>
)
export const IconAgua = (p: P) => (
  <S p={p}><path d="M24 6C17 16 12 22 12 29a12 12 0 0 0 24 0c0-7-5-13-12-23z" /><path d="M18 30a6 6 0 0 0 6 6" /></S>
)
export const IconRua = (p: P) => (
  <S p={p}><path d="M18 6L8 42M30 6l10 36" /><path d="M24 8v6M24 21v6M24 34v6" /></S>
)
export const IconGourmet = (p: P) => (
  <S p={p}><path d="M8 24h32a0 0 0 0 1 0 0 16 16 0 0 1-32 0z" /><path d="M16 12c0 3 3 3 3 6M24 10c0 3 3 3 3 6M32 12c0 3 3 3 3 6" /><path d="M16 40l-2 4M32 40l2 4" /></S>
)
export const IconPaisagismo = (p: P) => (
  <S p={p}><path d="M24 42V22" /><path d="M24 30c-8 0-12-6-12-14 8 0 12 6 12 14zM24 24c6 0 10-5 10-12-6 0-10 5-10 12z" /><path d="M14 42h20" /></S>
)
export const IconLago = (p: P) => (
  <S p={p}><path d="M6 28c4 0 4 3 9 3s5-3 9-3 5 3 9 3 5-3 9-3" /><path d="M6 36c4 0 4 3 9 3s5-3 9-3 5 3 9 3 5-3 9-3" /><path d="M14 18c4-5 12-5 16 0-4 4-12 4-16 0z" /><circle cx="24" cy="18" r="1" /></S>
)
export const IconFruta = (p: P) => (
  <S p={p}><circle cx="24" cy="29" r="12" /><path d="M24 17c0-5 3-8 8-9-1 5-3 8-8 9z" /><path d="M24 17v-4" /></S>
)
export const IconMapPin = (p: P) => (
  <S p={p}><path d="M24 43s13-12 13-23a13 13 0 1 0-26 0c0 11 13 23 13 23z" /><circle cx="24" cy="20" r="4.5" /></S>
)
export const IconBanco = (p: P) => (
  <S p={p}><path d="M6 18L24 8l18 10" /><path d="M10 20v16M20 20v16M28 20v16M38 20v16" /><path d="M6 40h36" /></S>
)
export const IconCalendar = (p: P) => (
  <S p={p}><rect x="7" y="11" width="34" height="30" rx="2" /><path d="M7 20h34M15 7v8M33 7v8" /><path d="M16 28h4M28 28h4M16 34h4" /></S>
)

export const IconWhatsApp = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
    <path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.12.55 4.19 1.6 6.02L4 28l7.1-1.86a12 12 0 0 0 4.94 1.06h.01C22.68 27.2 28 21.8 28 15.17 28 8.4 22.7 3 16.04 3zm0 21.9h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-4.2 1.1 1.12-4.1-.24-.38a9.9 9.9 0 0 1-1.52-5.3c0-5.5 4.47-9.97 9.97-9.97 5.5 0 9.96 4.47 9.96 9.97 0 5.5-4.46 9.98-9.96 9.98zm5.47-7.47c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.2 5.08 4.48.7.3 1.26.48 1.69.62.7.22 1.35.2 1.86.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35z" />
  </svg>
)

export const IconArrow = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 12" width="22" height="11" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M0 6h22M17 1l5 5-5 5" />
  </svg>
)

export const IconClose = (p: P) => (
  <svg {...base({ viewBox: '0 0 24 24', width: 24, height: 24, ...p })}><path d="M5 5l14 14M19 5L5 19" /></svg>
)
export const IconInstagram = (p: P) => (
  <svg {...base({ viewBox: '0 0 24 24', width: 22, height: 22, ...p })}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></svg>
)
