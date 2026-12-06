# A Carioca — site institucional

Site institucional do marketplace **A Carioca**, publicado em [a-carioca.com](https://a-carioca.com).

Feito com TanStack Start, React, Vite e Tailwind CSS 4. As páginas (`/` e `/termos`) são
pré-renderizadas como HTML estático no build e servidas pelo Cloudflare Workers.

## Requisitos

- Node.js 20 ou superior
- npm

## Comandos

```sh
npm install          # instala as dependências
npm run dev          # servidor de desenvolvimento
npm run test         # testes
npm run build        # build de produção (gera dist/)
npm run preview      # serve o build localmente
npx wrangler deploy  # publica no Cloudflare Workers
```

## Publicação

O deploy é feito automaticamente pelo Cloudflare Workers a cada push na branch `main`.
A configuração do Worker está em `wrangler.jsonc`.
