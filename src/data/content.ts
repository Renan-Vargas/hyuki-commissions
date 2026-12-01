/**
 * ============================================================
 *  CONTEÚDO DO SITE — edite tudo por aqui
 * ============================================================
 *  Troque textos, preços e links.
 *  Para usar uma imagem real numa obra, coloque o arquivo em
 *  /public/obras/ e preencha o campo `image` (ex.: "/obras/full-body.jpg").
 *  Sem `image`, o site mostra uma arte gerada automaticamente.
 */

export type ArtVariant = "sun" | "orbit" | "bloom" | "wave" | "figure" | "bauhaus"

export interface Work {
  id: string
  title: string
  category: string
  description: string
  variant: ArtVariant
  palette: number
  seed: number
  shape?: "tall" | "square" | "wide"
  image?: string
}

export interface PriceItem {
  name: string
  price: string
  note?: string
}

export interface PriceGroup {
  title: string
  description: string
  items: PriceItem[]
}

export const site = {
  artistName: "Hyuki",
  brand: "Hyuki Commissions",
  artistNickname: "Noir",
  handle: "@_vhda81_",
  role: "Commissions de arte anime & chibi",
  discordUrl: "https://discord.com/users/1291955565047709773",
  instagramUrl: "https://www.instagram.com/_vhda81_/",
  availability: "Commissions abertas · entrega em 7 a 14 dias",
  hero: {
    titleStart: "Seu personagem em",
    titleAccent: "anime",
    titleEnd: "ou chibi",
    subtitle:
      "Ilustrações, emotes, cenários e PNGTuber chibi, no traço que você escolher. Pagamento via Pix e 3 alterações grátis.",
  },
  about: {
    title: "Buenas noches, aqui é o Noir",
    paragraphs: [
      "Meus chicos e chicas, sejam bem-vindos! Trabalho principalmente com o estilo anime e chibi, mas adoro arriscar estilos novos. Cada commission me ajuda a crescer e a deixar meu portfólio mais completo.",
      "Sou um artista iniciante e me dedico de verdade em cada pedido. Ainda não tenho um traço próprio, então posso desenhar no estilo que você escolher, sempre com carinho e atenção aos detalhes.",
    ],
    stats: [
      { value: "7–14", label: "dias de entrega" },
      { value: "3", label: "alterações grátis" },
      { value: "Pix", label: "forma de pagamento" },
    ],
    stylesLabel: "Estilos que eu faço",
    styles: ["Anime", "Chibi", "Cartoon", "Lineart", "Cenários", "Emotes", "PNGTuber", "No traço que você escolher"],
  },
  marquee: ["Anime", "Chibi", "Cartoon", "Emotes", "PNGTuber", "Cenários", "Icons", "Lineart"],
  process: [
    { title: "Me chama no Discord", text: "Clica no botão e me manda uma mensagem contando o que você quer." },
    { title: "Ideia & referências", text: "Você manda referências do personagem e escolhe o estilo. Eu confirmo o valor." },
    { title: "50% para começar", text: "Metade do valor via Pix e eu começo a desenhar." },
    { title: "Entrega", text: "Em 7 a 14 dias. Você paga os outros 50% e recebe a arte final." },
  ],
  priceGroups: [
    {
      title: "Anime / Cartoon",
      description: "Personagem no estilo anime ou cartoon.",
      items: [
        { name: "Face", price: "R$ 40" },
        { name: "Mid body", price: "R$ 50", note: "meio corpo" },
        { name: "Full body", price: "R$ 60", note: "corpo inteiro" },
        { name: "Apenas lineart", price: "R$ 30", note: "só o traço, sem cor" },
      ],
    },
    {
      title: "Cenários, emotes & chibis",
      description: "Fundos, emotes para live e avatar PNGTuber.",
      items: [
        { name: "Cenário básico", price: "R$ 20" },
        { name: "Cenário médio", price: "R$ 30" },
        { name: "Cenário avançado", price: "R$ 45" },
        { name: "Emote", price: "R$ 30", note: "por emote" },
        { name: "PNGTuber chibi", price: "R$ 40" },
        { name: "Icon", price: "A combinar" },
        { name: "Emote pack", price: "A combinar" },
      ],
    },
  ] satisfies PriceGroup[],
  terms: [
    { label: "Pagamento", value: "Pix" },
    { label: "Condição", value: "50% antes · 50% na entrega" },
    { label: "Prazo", value: "7 a 14 dias" },
    { label: "Alterações", value: "3 grátis" },
  ],
  faq: [
    {
      q: "Como funciona o pagamento?",
      a: "Somente via Pix. Você paga 50% do valor antes de eu começar a arte e os outros 50% no momento da entrega.",
    },
    {
      q: "Quanto tempo leva?",
      a: "De 7 a 14 dias, dependendo da encomenda. O prazo certinho eu confirmo quando a gente conversa no Discord.",
    },
    {
      q: "Posso pedir mudanças no desenho?",
      a: "Pode! Você tem direito a 3 mudanças grátis. Depois disso, qualquer outra alteração tem uma taxa extra.",
    },
    {
      q: "Posso escolher o estilo do desenho?",
      a: "Sim. O que eu mais faço é anime e chibi, mas desenho no traço que você escolher e adoro experimentar estilos novos.",
    },
    {
      q: "Quanto custa um icon ou um pacote de emotes?",
      a: "Esses valores são combinados direto comigo, de acordo com o que você precisa. Me chama no Discord que eu passo o orçamento.",
    },
    {
      q: "Tem algo que você não faz?",
      a: "Não faço hentai, não faço artes que possam prejudicar terceiros e não copio o estilo de outros artistas. Artes NSFW só com comprovação de maioridade.",
    },
  ],
  footer: {
    credit: "Site desenvolvido por Renan Vargas",
    creditUrl: "https://github.com/Renan-Vargas",
  },
}

export const socials = [
  { label: "Instagram", url: site.instagramUrl },
  { label: "Discord", url: site.discordUrl },
]

/**
 * Obras do portfólio. Por enquanto usam artes geradas por código.
 * Quando tiver as imagens reais, preencha `image` e ajuste título e descrição.
 */
export const works: Work[] = [
  { id: "w1", title: "Full body anime", category: "Anime", variant: "figure", palette: 1, seed: 23, shape: "tall", description: "Personagem de corpo inteiro no estilo anime." },
  { id: "w2", title: "Cenário avançado", category: "Cenários", variant: "sun", palette: 0, seed: 11, shape: "square", description: "Cenário detalhado para acompanhar o seu personagem." },
  { id: "w3", title: "Emotes para live", category: "Emotes", variant: "bauhaus", palette: 2, seed: 37, shape: "square", description: "Emotes expressivos para Twitch e Discord." },
  { id: "w4", title: "Cenário noturno", category: "Cenários", variant: "orbit", palette: 3, seed: 41, shape: "wide", description: "Cenário médio com clima noturno." },
  { id: "w5", title: "Mid body anime", category: "Anime", variant: "figure", palette: 4, seed: 59, shape: "tall", description: "Meio corpo no estilo anime, com fundo simples." },
  { id: "w6", title: "PNGTuber chibi", category: "Chibi", variant: "bloom", palette: 5, seed: 67, shape: "square", description: "Avatar chibi pronto para usar como PNGTuber nas lives." },
  { id: "w7", title: "Cenário básico", category: "Cenários", variant: "wave", palette: 1, seed: 73, shape: "wide", description: "Fundo simples e colorido para destacar o personagem." },
  { id: "w8", title: "Face anime", category: "Anime", variant: "figure", palette: 0, seed: 89, shape: "square", description: "Rosto do personagem no estilo anime." },
  { id: "w9", title: "Chibi fofinho", category: "Chibi", variant: "bauhaus", palette: 4, seed: 97, shape: "tall", description: "Personagem em versão chibi, perfeito para icon." },
]
