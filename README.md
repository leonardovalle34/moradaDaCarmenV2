# Morada Carmem — Next.js

Site institucional da pousada, em Next.js 14 (App Router), com blog e SEO técnico.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

Build de produção (testei aqui e compila 100% limpo — 13 páginas estáticas, incluindo os 5 posts do blog):

```bash
npm run build
npm run start
```

> Na primeira vez que rodar `next build` com internet liberada, o Next baixa as
> fontes do Google e faz self-host automaticamente — só acontece uma vez.

## 📸 Fotos reais — ação necessária

O código já está todo referenciando os nomes exatos dos arquivos que estão na
sua pasta `Codes/carmemV2/pics`:

```
chale.png · chales.png · logo.png · praiaVermelha.png
quarto.png · rosa.png · sunrise.png · varanda.png · vistaAerea.png
```

**É só copiar esses arquivos para dentro de `public/images/`, sobrescrevendo os
placeholders que deixei lá (blocos de cor com o nome do arquivo escrito).**
Não precisa mudar nada no código — os componentes já apontam pros nomes certos.

Onde cada imagem é usada:
- `vistaAerea.png` → fundo da Hero (home)
- `varanda.png` → seção "A Praia do Rosa"
- `sunrise.png` → quebra de seção entre Diferenciais e Acomodações, e capa do post "Baleias"
- `chales.png` → card "Casas privativas"
- `quarto.png` → card "Studios"
- `chale.png` → card "Suítes", e capa do post "Verão no Rosa"
- `rosa.png` → capa do post "Surf na Praia do Rosa"
- `praiaVermelha.png` → capa do post "Piscinas naturais do Rosa"
- `logo.png` → marca circular no header e no rodapé

Se alguma foto ficar cortada de um jeito estranho, é só ajustar o `object-fit`
ou o enquadramento da imagem original — os containers já são responsivos.

## O que tem de novo nesta versão

- **Burger menu de verdade**: abaixo de 920px, vira um menu full-screen com
  overlay, animação de ícone (hambúrguer → X) e navegação por teclado (Esc
  fecha). Acima disso, o menu horizontal normal continua.
- **100% responsivo**: testado nos breakpoints principais (920px e 560px) —
  grids colapsam para 1 coluna, tipografia usa `clamp()`, imagens usam `fill` +
  `sizes` para carregar o tamanho certo em cada tela.
- **Blog com SEO próprio** (`app/blog/`): 5 posts sobre baleias, kitesurf na
  Lagoa de Ibiraquera, surf, piscinas naturais e o verão no Rosa. Cada post:
  - tem sua própria URL (`/blog/[slug]`) e metadata (title, description, OG)
  - injeta JSON-LD `Article`
  - entra automaticamente no `sitemap.xml`
  - o conteúdo foi escrito com base em informações reais sobre a região
    (temporada de baleias jul–nov com pico ago–set, ventos e profundidade da
    Lagoa de Ibiraquera, histórico do surf no Rosa nos anos 70, piscinas
    naturais dependentes de maré) — revise antes de publicar, mas é conteúdo
    factual, não genérico.
  - **Trocar/editar posts**: tudo vive em `lib/blog-posts.ts`, um array simples.
    Adicionar um post novo é só adicionar um objeto novo no array.

## Estrutura

```
app/
  layout.tsx        → metadata global, fontes
  page.tsx           → home (Hero, About, Diferenciais, SceneBreak,
                        Acomodações, Localização, BlogPreview, CTA)
  blog/
    layout.tsx        → header/footer compartilhados do blog
    page.tsx            → índice do blog
    [slug]/page.tsx      → post individual (SEO dinâmico + Article JSON-LD)
  globals.css        → todo o CSS
  sitemap.ts           → gera /sitemap.xml (inclui home + blog + posts)
  robots.ts             → gera /robots.txt
  manifest.ts            → web app manifest
components/           → um componente por seção/bloco
lib/
  site-config.ts   → dados centrais do negócio (telefone, endereço etc.)
  schema.ts        → JSON-LD (LodgingBusiness + Breadcrumb)
  blog-posts.ts     → conteúdo do blog
public/
  images/           → fotos (troque os placeholders pelos arquivos reais — ver acima)
  og-image.jpg      → imagem de compartilhamento (placeholder, trocar por foto real)
  favicon.ico        → placeholder, trocar pela marca real
```

## Checklist antes de publicar

1. Trocar os placeholders em `public/images/` pelas fotos reais (ver seção acima).
2. Trocar `siteConfig.url` em `lib/site-config.ts` pelo domínio definitivo.
3. Ajustar as coordenadas GPS (`geo`) em `lib/site-config.ts` para a localização exata.
4. Revisar o texto dos posts do blog — escrevi com base em pesquisa, mas vale
   o olhar de quem conhece a região de perto.
5. Depois do deploy: cadastrar no Google Search Console e enviar o `sitemap.xml`,
   e priorizar o Google Meu Negócio (pesa mais que o site pra achado local).
