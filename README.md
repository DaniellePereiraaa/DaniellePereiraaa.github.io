# Portfolio — Danielle Cristina Pereira

Portfolio profissional construído com **Astro 5**, focado em performance, acessibilidade e SEO.

## 🚀 Tech Stack

- **Framework**: Astro 5 (Static Site Generation)
- **Styling**: CSS custom properties (Design Tokens), sem frameworks
- **Fonts**: Space Grotesk (display) + DM Sans (body) via Google Fonts
- **Icons**: SVG inline
- **Deploy**: GitHub Pages + GitHub Actions
- **Container**: Docker + Nginx (multi-stage build)

## ✨ Features

- 🎨 **Design System** — Tokens centralizados (cores, tipografia, espaçamento, sombras)
- 🌓 **Tema Dark/Light** — Persistência no localStorage, detecção de preferência do sistema
- ♿ **Acessibilidade** — ARIA, focus visible, semântica HTML, contraste WCAG AA
- 📱 **Responsivo** — Mobile-first, breakpoints fluidos com `clamp()`
- ⚡ **Performance** — Zero JS por padrão, lazy loading, preload de fontes, CSS crítico inline
- 🔍 **SEO** — Meta tags Open Graph, Twitter Cards, JSON-LD Person schema
- 📊 **Analytics ready** — Preparado para Plausible/Umami
- 🐳 **Docker** — Multi-stage build, Nginx com compressão Brotli/Gzip, headers de segurança

## 📁 Estrutura

```
src/
├── components/       # Componentes Astro (Header, Hero, About, Experience, etc.)
├── layouts/          # Layout base (BaseLayout.astro)
├── pages/            # Páginas (index.astro)
├── styles/
│   ├── tokens.css    # Design tokens (cores, tipografia, spacing, etc.)
│   └── global.css    # Estilos globais organizados por seção
├── scripts/          # Scripts compartilhados (opcional)
└── assets/           # Imagens, fontes locais
public/
├── images/           # Assets estáticos servidos diretamente
└── fonts/            # Fontes self-hosted (opcional)
.github/workflows/    # CI/CD para GitHub Pages
```

## 🛠️ Desenvolvimento

### Pré-requisitos

- Node.js 20+
- npm 10+

### Instalação

```bash
npm install
```

### Servidor de desenvolvimento

```bash
npm run dev
# Abre em http://localhost:4321
```

### Build de produção

```bash
npm run build
# Output em ./dist
```

### Preview do build

```bash
npm run preview
```

### Formatação

```bash
npm run format
```

## 🐳 Docker

### Produção

```bash
docker build -t portfolio .
docker run -p 8080:80 portfolio
# Acesse http://localhost:8080
```

### Desenvolvimento (com hot reload)

```bash
docker compose --profile dev up
# Acesse http://localhost:4321
```

## 🚀 Deploy

### GitHub Pages (Automático)

Push para `main` dispara o workflow `.github/workflows/deploy.yml` que:
1. Instala dependências
2. Executa `npm run build`
3. Publica em GitHub Pages

Configure nas settings do repositório:
- **Pages** → **Build and deployment** → **GitHub Actions**

### Vercel / Netlify / Cloudflare Pages

Conecte o repositório e configure:
- **Build command**: `npm run build`
- **Output directory**: `dist`
- **Node version**: 20

## 📸 Assets Necessários

Adicione em `public/images/`:
- `profile.jpg` — Foto de perfil (400x400px recomendado)
- `project-ai-automation.jpg` — Screenshot do projeto de IA
- `project-data-integration.jpg` — Screenshot do projeto de dados
- `project-data-quality.jpg` — Screenshot do projeto de Data Quality
- `og-image.jpg` — Imagem para Open Graph (1200x630px)

## 🔧 Personalização

### Cores e Tokens

Edite `src/styles/tokens.css` — variáveis CSS em `:root`.

### Conteúdo

Edite os componentes em `src/components/` — cada seção é um componente isolado.

### Fontes

Atualize os imports em `BaseLayout.astro` e as variáveis `--font-*` em `tokens.css`.

## 📝 Licença

MIT — Sinta-se à vontade para usar como base para seu próprio portfolio.

---

Construído com 💜 por Danielle Cristina Pereira