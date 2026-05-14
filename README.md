This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

O servidor de desenvolvimento faz bind em **`0.0.0.0`** por defeito (igual ao `next dev` oficial); no terminal aparece **http://localhost:7000** (primeira porta livre a partir de **7000**; se 7000 estiver ocupada, 7001, etc.). Se no browser `localhost` não responder, usa a linha **`http://127.0.0.1:…`** que o script também imprime.

- Se a **7000** ficou presa por um processo antigo: `npm run dev:fresh` (mata o que estiver na 7000 e arranca de novo).
- Outra porta inicial: `DEV_PORT=3001 npm run dev`.
- Apenas **127.0.0.1** (não expõe na LAN; útil se quiseres só loopback IPv4): `DEV_HOSTNAME=127.0.0.1 npm run dev` — se `http://localhost` falhar, abre **http://127.0.0.1:PORT**.
- Sempre porta 3000: `npm run dev:3000`.
- **Bundler:** por defeito o dev usa **Webpack** (`--webpack`), mais leve em muitos Macs com o Cursor aberto. Turbopack de novo: `npm run dev:turbo` ou `DEV_TURBOPACK=1 npm run dev`.

### Mac a aquecer / sistema a travar com `npm run dev`

1. **Não correr dois `next dev`** ao mesmo tempo; `npm run dev:fresh` na pasta `web` se a porta 7000 ficar presa.
2. **Cursor:** o projeto tem `.vscode/settings.json` com exclusões de *file watcher* para `node_modules` e `.next` (reduz I/O). Se ainda pesar, abre no Cursor só a pasta **`web/`** como *workspace* em vez do monorepo inteiro.
3. **Terminal:** podes correr `npm run dev` na **app Terminal** (fora do Cursor) e editar no Cursor — assim o pico de CPU do bundler não partilha o mesmo processo pesado do IDE.
4. **Build de verificação** (sem servidor contínuo): `npm run build` — confirma que o código compila sem manter `dev` aberto.

### Partilhas sociais (Open Graph)

- Imagem **1200×630** (WebP) em [`public/og/cormora-og.webp`](./public/og/cormora-og.webp) — URL pública `/og/cormora-og.webp`, constante `CORMORA_OG_IMAGE_PATH` em [`src/lib/site.ts`](./src/lib/site.ts). Metadados em `src/app/layout.tsx`.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
