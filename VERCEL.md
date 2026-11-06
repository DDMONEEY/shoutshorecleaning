# Hospedagem no Vercel

O site foi preparado como aplicação estática em Vite/React. A configuração em `vercel.json` define a instalação com `pnpm install --frozen-lockfile`, o build com `pnpm build:static`, a saída em `dist/public` e o rewrite da SPA para `index.html`. As imagens usadas pelo site estão em `client/public/images` e são incluídas no build, sem depender do armazenamento de imagens do Manus.

Para publicar, importe no Vercel o repositório Git que contém esta pasta e use a raiz do projeto. O Vercel deve aplicar as definições do `vercel.json`; não é necessária uma variável secreta para a página estática. Para uma verificação local, execute `pnpm install --frozen-lockfile` e depois `pnpm build:static`; o site final será gerado em `dist/public`.

A configuração segue a [documentação oficial do Vercel para Vite](https://vercel.com/docs/frameworks/frontend/vite) e a [documentação oficial de configuração do Vercel](https://vercel.com/docs/project-configuration). O site está preparado para o deploy, mas nenhum projeto foi publicado na conta do Vercel nesta etapa.
