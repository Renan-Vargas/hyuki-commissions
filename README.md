# Hyuki Commissions · Landing page

Landing page para um artista divulgar suas commissions de arte anime e chibi e receber pedidos de orçamento pelo Discord.

**🔗 Site no ar:** [hyuki-commissions.vercel.app](https://hyuki-commissions.vercel.app)

![Prévia do site](docs/preview.jpg)

## O problema

O artista divulgava preços e regras em um texto solto no Discord e no Instagram. O objetivo era ter uma página visual e fácil de compartilhar que:

- apresente o artista e o estilo de trabalho;
- mostre referências do portfólio;
- deixe preços, prazos e regras claros;
- leve a pessoa interessada direto ao Discord para fechar o orçamento.

## Funcionalidades

- **Hero** com tipografia expressiva, artes flutuantes animadas e chamada para o Discord
- **Portfólio** com filtro por categoria e modal de detalhes de cada arte
- **Tabela de preços** em formato de cardápio, com condições de pagamento e prazos
- **Como funciona**: o passo a passo do pedido
- **Perguntas frequentes** em acordeão, baseadas nos termos do artista
- **Responsivo**: pensado para celular, de onde vem a maior parte das visitas
- **Acessível**: respeita a preferência de "reduzir movimento" do sistema, textos alternativos e navegação por teclado
- **Artes provisórias geradas por código (SVG)** enquanto as imagens reais não são adicionadas

## Tecnologias

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) (Button, Card, Badge, Tabs, Dialog, Accordion)
- [Motion](https://motion.dev) para animações
- [Lucide](https://lucide.dev) para ícones
- Deploy na [Vercel](https://vercel.com)

## Estrutura

```
src/
├── data/content.ts        # TODO o conteúdo do site (textos, preços, links)
├── components/
│   ├── sections/          # uma seção da página por arquivo
│   ├── ArtPiece.tsx       # artes geradas em SVG (ou imagem real, se houver)
│   ├── common.tsx         # botões do Discord/Instagram, títulos, animação de entrada
│   └── ui/                # componentes do shadcn/ui
└── index.css              # tema (cores, fontes, textura)
```

O conteúdo fica separado do layout: para mudar textos, preços ou links, basta editar `src/data/content.ts`.

## Como rodar

```bash
npm install
npm run dev
```

A página abre em `http://localhost:5173`.

## Próximos passos

- [ ] Substituir as artes geradas pelas artes reais do artista (`public/obras/` + campo `image` em `content.ts`)
- [ ] Adicionar imagem de compartilhamento (Open Graph) para links no WhatsApp e no Discord

---

Desenvolvido por [Renan Vargas](https://github.com/Renan-Vargas), com auxílio de IA (Claude Code).
