# Elite da IA — Template

Template **SaaS multi-tenant** em Next.js 16 + Supabase, feito pra você construir seu produto conversando com o **Claude Code** em português.

> Pensado pra leigos. Você descreve o que quer ("quero uma página de pedidos"), o Claude Code constrói seguindo os padrões do template.

<!--
TODO: substituir o bloco abaixo por um screenshot real do dashboard rodando.
Sugestão: tirar com `npm run dev`, fazer signup, capturar a tela /dashboard
em 1440x900, salvar em `public/preview.png` e trocar o caminho abaixo.
-->
<!-- ![Preview do dashboard](./public/preview.png) -->

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · shadcn/ui · Supabase (Postgres + Auth + Storage + RLS) · React Hook Form + Zod · Recharts · Vercel AI SDK · Biome

## O que vem pronto

**Autenticação & multi-tenant**
- Signup, login, recuperação de senha
- Workspaces (organizações) isolados via Row Level Security do Postgres
- Convites por email, roles (owner / admin / member)

**Interface & demos**
- Tema escuro com identidade visual já configurada
- Dashboard com KPIs e gráficos de exemplo
- Página de tarefas (CRUD completo de exemplo)
- Demo de chat com IA (Anthropic / OpenAI)
- Settings de perfil e da organização (com upload de logo)

**Tooling de desenvolvimento**
- Padrões do template explicados pro Claude Code em arquivos `CLAUDE.md` espalhados pelo projeto
- Dockerfile + docker-compose prontos pra deploy em VPS (EasyPanel)
- Biome (lint + format) e Vitest configurados
- Documentação detalhada em `docs/` (5 capítulos pra leigos)

---

## Antes de começar

Você precisa ter instalado:

- [ ] **Node.js 22+** ([nodejs.org](https://nodejs.org/) — escolha a versão LTS)
- [ ] **Git** ([git-scm.com](https://git-scm.com/downloads))
- [ ] **Claude Code** ([claude.com/claude-code](https://claude.com/claude-code))
- [ ] Conta gratuita no **Supabase** ([supabase.com](https://supabase.com))

Cheque que está tudo no lugar:

```bash
node --version    # v22.x.x ou maior
npm --version     # 10.x.x ou maior
git --version     # git version 2.x.x
```

Travou em algum passo? O guia completo de instalação está em [`docs/01-comecando/02-instalando-tudo.md`](./docs/01-comecando/02-instalando-tudo.md).

---

## Como começar (~20 minutos)

> Tempo realista incluindo criar projeto Supabase (~2 min de provisionamento) e aplicar o schema. Não é "5 min" — é um SaaS completo.

### 1. Extraia o template e instale dependências

1. Baixe o `.zip` do template e extraia numa pasta — pode renomear pra qualquer nome (ex: `meu-saas`).
2. Abra o terminal **dentro dessa pasta** (no VS Code: `Ctrl+\`` ou **Terminal → New Terminal**; o terminal já abre no diretório certo).
3. Instale as dependências:

```bash
npm install
```

4. (Recomendado) Inicialize um repositório Git novo pra você poder versionar seu próprio projeto:

```bash
git init
git add .
git commit -m "primeiro commit"
```

> Mais tarde, pra publicar, você cria um repositório no GitHub e dá `git push` — mas isso fica pro guia de [publicação](./docs/04-publicando/).

### 2. Crie um projeto no Supabase

Vá em [supabase.com](https://supabase.com) → **New Project**. Espere ~2 min até ficar pronto. Em **Settings → API**, anote:

- **Project URL** (tipo `https://xxxxx.supabase.co`)
- **anon (public) key** (começa com `eyJ...`)
- **service_role key** (começa com `eyJ...` — é **segredo**, nunca commite)
- **Project ID** (a parte `xxxxx` da URL — só precisa pro `npm run types`)

### 3. Configure o `.env.local`

Copie o template de variáveis:

```bash
# Mac/Linux
cp .env.example .env.local

# Windows (PowerShell)
Copy-Item .env.example .env.local
```

Abra o `.env.local` no seu editor e preencha **no mínimo** essas três:

```env
NEXT_PUBLIC_SUPABASE_URL="https://xxxxx.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJ..."
SUPABASE_SERVICE_ROLE_KEY="eyJ..."
```

As outras (Resend, LLM, etc.) são opcionais — o app roda sem elas (email cai num fallback que loga no terminal, chat com IA fica desabilitado). Os comentários dentro do `.env.example` explicam cada uma.

> ⚠️ Nunca commite o `.env.local`. O `.gitignore` já protege.

### 4. (Opcional) Mude o nome do app

Abra `config/app.config.ts` e edite o campo `name`:

```ts
export const appConfig = {
  name: "Meu SaaS",   // ← seu nome aqui
  // ...
}
```

Esse nome aparece no `<title>` da aba, no header, no footer e nos emails.

### 5. Aplique as migrations no Supabase

O esquema do banco vem dividido em ~21 migrations sequenciais em `supabase/migrations/`. Dois caminhos:

**Caminho A — Supabase CLI (1 comando):**
```bash
supabase link --project-ref SEU_PROJECT_ID
supabase db push
```
> `SEU_PROJECT_ID` é o que aparece na URL do painel: `https://supabase.com/dashboard/project/SEU_PROJECT_ID`. CLI não instalado? `npm install -g supabase`.

**Caminho B — SQL Editor (manual):**
Cada arquivo `.sql` em `supabase/migrations/`, na ordem do menor pro maior número: abre o arquivo, `Ctrl+A` → `Ctrl+C`, no Supabase → **SQL Editor** → **New query** → cola → **Run** → espera "Success" → próximo arquivo.

> Depois disso, qualquer mudança no banco vira uma **migration nova** em `supabase/migrations/` — Claude Code cria pra você e você aplica via `supabase db push` ou colando só ela no SQL Editor.
>
> Precisa **zerar o banco** em dev pra começar do zero? Cole `supabase/reset-dev.sql` no SQL Editor → Run, depois reaplique as migrations.

### 6. Rode o app

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000), clique em **Começar agora**, crie sua conta e seu primeiro workspace.

---

## Travou? Erros comuns

| Sintoma | Causa provável | Solução |
| --- | --- | --- |
| `Failed to fetch` / `Invalid API key` | Chaves erradas no `.env.local` | Confira se copiou `anon` e `service_role` certos (não trocou uma pela outra) e **reinicie** o `npm run dev` |
| `relation "X" does not exist` | Migrations não foram aplicadas | Rode o passo 5 — `supabase db push` ou cole cada `.sql` de `supabase/migrations/` no SQL Editor na ordem |
| Email de confirmação não chega | Provedor SMTP do Supabase é lento/cai em spam | Cheque spam. Ou desabilite em **Authentication → Email Auth → Confirm email** durante dev |
| `.env.local` parece ser ignorado | Next.js só carrega o `.env.local` quando o `dev` **inicia** | Derrube com `Ctrl+C` e rode `npm run dev` de novo |

Mais erros e diagnóstico em [`docs/05-resolvendo-problemas/`](./docs/05-resolvendo-problemas/). Ou cole o erro pro Claude e peça pra debugar.

---

## Como pedir ajuda ao Claude Code

Abra o Claude Code dentro do projeto (`claude` no terminal) e **fale em PT-BR coloquial** — sem comando especial. Exemplos:

> "Quero adicionar uma página onde meus clientes podem ver pedidos deles."
>
> "Esse botão de salvar não tá funcionando, dá esse erro: ..."
>
> "Revisa o que eu mudei antes de eu commitar."
>
> "Prepara o app pra eu publicar em produção."

O Claude lê os arquivos `CLAUDE.md` espalhados pelo projeto (raiz + `lib/` + `app/` + `components/`) e segue os padrões automaticamente — RLS, multi-tenant, padrão de Server Action, vocabulário leigo nas respostas, etc.

Internamente o Claude usa as **skills do [superpowers](https://github.com/obra/superpowers)** (que vem instalado com o Claude Code) pra disciplina de brainstorm, plano, debug sistemático, code review e verificação de evidência. Você não precisa saber disso — só conversa em português.

---

## Documentação completa

Tudo em [`docs/`](./docs/), em ordem:

- [`01-comecando/`](./docs/01-comecando/) — o que é o template, instalação, primeira rodada
- [`02-criando-funcionalidades/`](./docs/02-criando-funcionalidades/) — como pedir features pro Claude
- [`03-banco-de-dados/`](./docs/03-banco-de-dados/) — Supabase, multi-tenant, customizar tabelas
- [`04-publicando/`](./docs/04-publicando/) — preparar pra produção, EasyPanel, domínio + SSL
- [`05-resolvendo-problemas/`](./docs/05-resolvendo-problemas/) — erros comuns e quando pedir ajuda

## Scripts disponíveis

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe o servidor em `http://localhost:3000` |
| `npm run build` | Build de produção |
| `npm run check` | Lint + format (Biome, com fix automático) |
| `npm run test` | Roda os testes (Vitest) |
| `npm run types` | Regenera `types/supabase.ts` (precisa `SUPABASE_PROJECT_ID`) |

## Licença

MIT
