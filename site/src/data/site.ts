// Fonte central de informações institucionais.
export const SITE = {
  nome: 'Estância das Bromélias',
  categoria: 'Condomínio residencial de alto padrão',
  url: 'https://www.estanciadasbromelias.com.br',
  localizacao: 'Vale do Maracujá, Ouro Preto, Minas Gerais',
  endereco: 'Estr. Glaura - Amarantina, Ouro Preto - MG, 35400-000',
  telefone: '+55 31 99872-4805',
  whatsappNumero: '5531998724805',
  email: 'contato@estanciadasbromelias.com.br',
  instagram: 'https://www.instagram.com/estanciadasbromelias.mg/',
  faixaMetragem: 'de 500 a 676 m²',
}

export const NAV = [
  { to: '/', label: 'Início' },
  { to: '/lotes', label: 'Lotes' },
  { to: '/experiencia', label: 'Experiência' },
  { to: '/localizacao', label: 'Localização' },
  { to: '/contato', label: 'Contato' },
]

export const waLink = (mensagem: string) =>
  `https://wa.me/${SITE.whatsappNumero}?text=${encodeURIComponent(mensagem)}`

export const WA_GERAL =
  'Olá! Gostaria de receber mais informações sobre o Estância das Bromélias.'

export const COMO_CHEGAR_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  SITE.endereco,
)}`
