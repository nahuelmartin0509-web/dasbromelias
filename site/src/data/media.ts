// Registro central de mídias. Para trocar uma foto, substitua o arquivo em public/assets
// (ou altere o caminho aqui). Quando o arquivo não existir, <SmartImage> exibe um placeholder elegante.
export interface Media {
  src: string
  alt: string
  /** true = imagem de referência/ilustrativa (não é fotografia final do empreendimento) */
  ilustrativa?: boolean
}

const A = '/assets'

export const MEDIA = {
  logo: { src: `${A}/logo/logo-estancia.png`, alt: 'Logotipo do Estância das Bromélias' },
  hero: {
    src: `${A}/hero/hero-principal.webp`,
    alt: 'Entrada do Estância das Bromélias ao entardecer, com palmeiras, muro de pedra e portaria',
    ilustrativa: true,
  },
  portaria: {
    src: `${A}/portaria/portaria-principal.webp`,
    alt: 'Portaria e acesso pavimentado do condomínio ao anoitecer',
    ilustrativa: true,
  },
  implantacao: {
    src: `${A}/mapa/implantacao-geral.webp`,
    alt: 'Planta de implantação geral do Estância das Bromélias com a numeração dos lotes',
  },
  aereaLotes: {
    src: `${A}/mapa/aerea-lotes.webp`,
    alt: 'Vista aérea do condomínio com a divisão dos lotes ao longo da via principal',
  },
  aereaNorte: {
    src: `${A}/lotes/aerea-norte.webp`,
    alt: 'Vista aérea da fileira de lotes ao norte da via principal',
  },
  aereaSul: {
    src: `${A}/lotes/aerea-sul.webp`,
    alt: 'Vista aérea da fileira de lotes ao sul da via principal',
  },
  aereaCampo: {
    src: `${A}/lotes/aerea-campo.webp`,
    alt: 'Vista aérea da vegetação e das áreas verdes no entorno do condomínio',
  },
  gourmetBalcao: { src: `${A}/gourmet/gourmet-balcao.webp`, alt: 'Balcão com banquetas na área gourmet, com vista para o jardim' },
  gourmetChurrasqueira: { src: `${A}/gourmet/gourmet-churrasqueira.webp`, alt: 'Churrasqueira e bancada equipada da área gourmet' },
  gourmetVaranda: { src: `${A}/gourmet/gourmet-varanda.webp`, alt: 'Área gourmet com deck, mesas e jardim com bromélias' },
  portaoAcesso: { src: `${A}/infraestrutura/portao-acesso-aerea.webp`, alt: 'Vista aérea do acesso pavimentado e do jardim junto à portaria' },
  portaoEntrada: { src: `${A}/infraestrutura/portao-entrada.webp`, alt: 'Portão de acesso e piso intertravado na entrada do condomínio' },
  rua: { src: `${A}/infraestrutura/rua-pavimentada.webp`, alt: 'Rua pavimentada do condomínio com vista para as colinas' },
  colinas: { src: `${A}/infraestrutura/vista-colinas.webp`, alt: 'Vista das colinas verdes de Minas Gerais ao redor do condomínio' },
  gourmetSombra: { src: `${A}/infraestrutura/area-gourmet-sombra.webp`, alt: 'Varanda sombreada da área gourmet com mesas' },
  lago: { src: `${A}/infraestrutura/lago-paisagismo-aerea.webp`, alt: 'Vista aérea do lago com peixes, ponte de madeira e paisagismo de bromélias' },
  bromelia: { src: `${A}/natureza/bromelia.webp`, alt: 'Bromélia em flor com tons de vermelho e dourado' },
  jardimTrilha: { src: `${A}/natureza/jardim-trilha.webp`, alt: 'Jardim de bromélias com caminho em pedras' },
  jardimLago: { src: `${A}/natureza/jardim-flores-lago.webp`, alt: 'Vaso de flores à beira do lago do condomínio' },
  limoeiro: { src: `${A}/natureza/limoeiro.webp`, alt: 'Árvore frutífera com frutos verdes no condomínio' },
  jardimBromelias: { src: `${A}/natureza/jardim-bromelias.webp`, alt: 'Canteiro de bromélias coloridas em gramado' },
  calcada: { src: `${A}/natureza/calcada-flores.webp`, alt: 'Calçada de piso intertravado ao lado de vegetação nativa' },
  ouroPreto1: { src: `${A}/localizacao/regiao-1.webp`, alt: 'Casario colonial colorido de Ouro Preto', ilustrativa: true },
  ouroPreto2: { src: `${A}/localizacao/regiao-2.webp`, alt: 'Vista panorâmica de Ouro Preto com montanhas ao fundo', ilustrativa: true },
  ouroPreto3: { src: `${A}/localizacao/regiao-3.webp`, alt: 'Igreja histórica de Ouro Preto ao pôr do sol', ilustrativa: true },
  ouroPreto4: { src: `${A}/localizacao/regiao-4.webp`, alt: 'Casarões históricos e montanhas em Ouro Preto ao amanhecer', ilustrativa: true },
  ouroPreto5: { src: `${A}/localizacao/regiao-5.webp`, alt: 'Cidade histórica cercada por montanhas verdes em Minas Gerais', ilustrativa: true },
  ouroPreto6: { src: `${A}/localizacao/regiao-6.webp`, alt: 'Telhados coloniais e igrejas de Ouro Preto sob céu azul', ilustrativa: true },
  ouroPreto7: { src: `${A}/localizacao/regiao-7.webp`, alt: 'Igreja de Ouro Preto sob céu dramático', ilustrativa: true },
  ouroPreto8: { src: `${A}/localizacao/regiao-8.webp`, alt: 'Igreja e casario histórico de Ouro Preto', ilustrativa: true },
  ouroPreto9: { src: `${A}/localizacao/regiao-9.webp`, alt: 'Vista aérea do centro histórico de Ouro Preto', ilustrativa: true },
} satisfies Record<string, Media>

export type MediaKey = keyof typeof MEDIA

/** Imagem de reserva para a página de cada lote enquanto não houver foto do terreno. */
export const LOTE_FOTOS_PROVISORIAS: MediaKey[] = [
  'aereaSul',
  'colinas',
  'aereaNorte',
  'rua',
  'aereaCampo',
]
