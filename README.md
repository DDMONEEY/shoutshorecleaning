<div align="center">

# South Shore Cleaning

**Site institucional da South Shore Cleaning, empresa de limpeza residencial em Webster, Massachusetts (EUA), em quatro idiomas.**

[**shoutshorecleaning.vercel.app**](https://shoutshorecleaning.vercel.app)

![React](https://img.shields.io/badge/React-19-2ee59d?style=flat-square&logo=react&logoColor=white&labelColor=0b1220)
![Vite](https://img.shields.io/badge/Vite-7-2ee59d?style=flat-square&logo=vite&logoColor=white&labelColor=0b1220)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-2ee59d?style=flat-square&logo=typescript&logoColor=white&labelColor=0b1220)
![Vercel](https://img.shields.io/badge/Vercel-deploy-2ee59d?style=flat-square&logo=vercel&logoColor=white&labelColor=0b1220)

</div>

![Página inicial da South Shore Cleaning](docs/screenshot.png)

## Sobre

Site de cliente feito para a South Shore Cleaning, que atende casas em Webster (MA) desde 2022. A página apresenta a empresa, mostra exemplos de antes e depois e leva o visitante a pedir orçamento pelo Instagram `@sshscleaning`.

O site não inventa telefone, endereço nem preços: o único canal de contato é o perfil da empresa. As imagens de antes e depois são geradas (ilustrativas), não fotos de serviços reais.

## Funcionalidades

- **Página única responsiva** com apresentação, sobre a empresa, galeria de trabalhos, chamada para orçamento e rodapé.
- **Seletor de idioma** com inglês (padrão), francês, português e espanhol. A troca é imediata, atualiza o atributo `lang` da página e fica salva no navegador para as próximas visitas.
- **Galeria de antes e depois** para banheiro, cozinha e sala, com os dois lados identificados.
- **Chamadas para orçamento** que abrem o Instagram da empresa.
- **SEO**: título, descrição e Open Graph em `client/index.html`.
- **Imagens locais em WebP** servidas pelo próprio deploy.

## Stack

| Camada | Tecnologia |
|---|---|
| Interface | React 19 + TypeScript |
| Build | Vite 7 |
| Estilo | Tailwind CSS 4 + CSS próprio (`home.css`) |
| Ícones | lucide-react |
| Hospedagem | Vercel (build estático) |

O projeto partiu de uma base full-stack (Express, tRPC e Drizzle em `server/` e `drizzle/`), mantida no repositório, mas o site publicado é **somente front-end**: o build de produção usa `pnpm build:static` e não sobe servidor nem banco de dados.

## Como rodar localmente

Requisitos: Node.js 20+ e pnpm 10 (versão fixada em `package.json`).

```bash
git clone https://github.com/DDMONEEY/shoutshorecleaning.git
cd shoutshorecleaning
pnpm install
pnpm build:static
pnpm exec vite preview     # serve dist/public, igual à produção
```

Para desenvolver com recarga automática, use `pnpm dev:static` (porta 3000). Nesse modo as imagens apontam para o armazenamento da plataforma onde o projeto foi criado e podem não carregar; no build elas vêm de `client/public/images/`.

| Comando | O que faz |
|---|---|
| `pnpm dev:static` | Servidor de desenvolvimento Vite |
| `pnpm build:static` | Build estático em `dist/public` (usado na Vercel) |
| `pnpm check` | Checagem de tipos com TypeScript |
| `pnpm test` | Testes (Vitest) da base de servidor |
| `pnpm format` | Formata o código com Prettier |
| `pnpm dev` / `pnpm build` / `pnpm start` | Modo full-stack da base (Express), não usado no site publicado |

## Variáveis de ambiente

**O site publicado não precisa de nenhuma.** As variáveis abaixo são lidas apenas pelo código da base full-stack (`server/_core/env.ts` e `server/_core/publicConfig.ts`), caso ele venha a ser usado:

| Variável | Para que serve |
|---|---|
| `DATABASE_URL` | Conexão com o banco de dados (Drizzle) |
| `MANUS_PROJECT_ID` | Identificador do projeto na plataforma de origem da base |
| `MANUS_JWT_SECRET` | Chave para assinar o cookie de sessão |
| `MANUS_OAUTH_API_URL` / `MANUS_OAUTH_PORTAL_URL` | Endereços do serviço de login (OAuth) |
| `MANUS_API_URL` / `MANUS_API_KEY` | Endereço e chave da API da plataforma (servidor) |
| `MANUS_API_BROWSER_KEY` | Chave pública da API usada no navegador |
| `OWNER_OPEN_ID` | Identificação do usuário dono do projeto |
| `PORT` | Porta do servidor (padrão 3000) |

## Deploy

Publicado na **Vercel** como site estático. O `vercel.json` define framework Vite, instalação com `pnpm install --frozen-lockfile`, build com `pnpm build:static`, saída em `dist/public` e rewrite de SPA para `/index.html`. Mais detalhes em [`VERCEL.md`](VERCEL.md). Cada push na `main` atualiza o site.

## Estrutura

```
client/
  index.html            HTML inicial, título e metadados
  public/images/        Logo, imagem principal e antes/depois (WebP)
  src/pages/Home.tsx    Página do site
  src/pages/home.css    Estilos da página
  src/i18n.ts           Textos em inglês, francês, português e espanhol
  src/components/ui/    Componentes de interface da base
server/, drizzle/       Base full-stack (não usada no site publicado)
VERCEL.md               Notas de deploy
TODO.md                 Entregas do projeto
```

---

<div align="center">

Desenvolvido pela [**Quorix Solutions**](https://quorix.com.br).

</div>
