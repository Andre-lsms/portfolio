<div align="center">
  <img src="public/logo_as_studio.png" alt="Logo do Projeto" width="150"/>
  <h1>PORTFÓLIO AS DESIGN</h1>
  <p>Portfólio de design e edição de vídeo, montado sobre o esqueleto <b>portfolio-canvas</b> e ligado ao <b>Projecta</b>.</p>
</div>

---

Next.js 16 (App Router) + Tailwind 4 + Supabase + Resend + Vercel Speed Insights.

Tudo o que é configurável vem do **Projecta** (nome, logo, cor principal, fonte do texto, título e subtítulo da home, destaque em banner/carrossel, texto "Sobre", contatos, endereço, projetos e etiquetas). O que é identidade fixa do portfólio fica no código: cor secundária `#C9AE7B`, fonte dos títulos (Barlow), foto, ferramentas e textos de manifesto.

## Rodar

```bash
cp .env.exemple .env.local
```

Preencha `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` (ou a antiga `SUPABASE_ANON_KEY`), `ENTERPRISE_ID` (2 para a As Design) e `RESEND_API_KEY` (formulário de contato).

```bash
npm install
```

```bash
npm run dev
```

## De onde vêm os dados

| O quê | Onde configurar no Projecta | Onde aparece |
|---|---|---|
| Nome, logo, cor, fonte | Site → Identidade Visual | cabeçalho, rodapé, botões, títulos |
| Título e subtítulo | Site → Home | abertura da home (a última linha do título fica na cor secundária) |
| Destaque (banner/carrossel) | Site → Home | logo abaixo da abertura |
| Texto "Sobre" | Site → Sobre | seção "Caminho Criativo" da home |
| Contatos e endereço | Site → Contatos | página de contato (com mapa) e rodapé |
| Projetos, mídias, etiquetas e "Destaque na home" | Dashboard e Etiquetas | home, `/projetos` e `/projetos/[slug]` |

Campos vazios no Projecta caem nos textos originais do portfólio. As páginas são estáticas e se atualizam no máximo 60 s depois de uma alteração no Projecta.

## Estrutura

```
src/app/
  layout.tsx                 carrega o site (getSite), aplica cor e fonte, cabeçalho e rodapé
  page.tsx                   home
  projetos/                  galeria com filtro por etiqueta
  projetos/[slug]/           detalhe do projeto (slider de imagens, vídeos e YouTube)
  contato/                   formulário + canais do Projecta + mapa
  api/send-email/route.ts    envio do formulário pelo Resend
  components/                header, footer, HomeHero, MiniMap, ProjectCard, ProjectCover, ProjectMediaSlider
  sitemap.ts, robots.ts      do núcleo
```

## Núcleo compartilhado

Dados do Projecta, SEO, prévias de link (WhatsApp), segurança (CSP) e regras do
catálogo vêm do pacote **`@andre-lsms/projecta-site`** (publicado a partir do
portfolio-canvas). Aqui fica só o design. Destaques do Projecta aparecem primeiro
e a logo respeita o formato escolhido (quadrada ou retangular) via `<SiteLogo>`.
Versões novas do núcleo chegam por PR do Dependabot (segredo `DEPENDABOT_NPM_TOKEN`).

## Deploy (Vercel)

O `vercel.json` força o framework **Next.js** (o projeto foi criado como Vite), então o mesmo projeto e o mesmo repositório continuam valendo. Variáveis necessárias: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `ENTERPRISE_ID`, `RESEND_API_KEY` e `NPM_TOKEN` (token classic do GitHub só com `read:packages`, para instalar o núcleo).
