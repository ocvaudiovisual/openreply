# Publicar a automação do direct (OpenReply com o seu visual)

Resumo em português do [docs/setup.md](docs/setup.md), ajustado ao seu caso: **uma conta só (@felipealmeidavb)**.

## O que você vai criar

| # | Serviço | Para quê | Custo |
|---|---|---|---|
| 1 | **GitHub** (fork) | Guardar o código com o seu visual | Grátis |
| 2 | **Railway** | Banco (Postgres) + fila (Redis) + robô 24h (worker) | Trial grátis, depois cerca de US$5/mês |
| 3 | **Vercel** | Painel + webhook | Grátis (Hobby) |
| 4 | **Resend** | E-mail com o link de login | Grátis (3 mil e-mails/mês) |
| 5 | **App na Meta** | Acesso oficial ao Instagram | Grátis |

> Para ter custo zero, troque o Railway por **Neon** (banco) + **Redis Cloud** (fila) + uma **VM Oracle Always Free** (worker). Isso dá mais trabalho: o cadastro na Oracle pede cartão e às vezes é recusado.

## Boa notícia: provavelmente você não precisa de App Review

A App Review só é necessária para conectar contas **de outras pessoas**. Como só a sua conta vai ser conectada, basta cadastrá-la como **testadora** do app (passo 6) e publicar o app. Com isso, os comentários de **qualquer pessoa** nos seus posts já disparam a automação.

## ⚠️ Antes de tudo: desconecte o Muse

Se o Muse (ou o ManyChat) continuar conectado, ele continua "dono" das conversas. A primeira DM chega, mas o botão **"Já te segui"** falha com o erro `not the thread owner`.
Resolva no **Meta Business Suite → Configurações → Integrações → Roteamento de conversas → Apps parceiros**: remova o Muse e, no app novo, ligue **Acessar todas as conversas** e **Assumir controle das conversas**.

## Ordem dos passos

1. **Fork**: github.com/diwenne/openreply → Fork. Depois envio as mudanças de visual para o seu fork.
2. **Railway**: New Project → adicione PostgreSQL → adicione Redis → adicione o repositório (fork) como worker.
   - Build: `npm run db:generate` · Start: `npm run worker`
3. **Criar as tabelas** (uma vez, do seu computador):
   ```bash
   DATABASE_URL="URL pública do Postgres do Railway" npm run db:migrate
   ```
4. **Vercel**: importe o fork. Ele detecta Next.js sozinho. Use as URLs **públicas** do Railway.
5. **Resend**: verifique o domínio `felipealmeidavb.com` (2 registros DNS) e crie uma chave de API.
6. **App na Meta** (developers.facebook.com/apps):
   - Tipo *Business* → caso de uso **"Gerenciar mensagens e conteúdo no Instagram"**.
   - Copie `INSTAGRAM_APP_ID`, `INSTAGRAM_APP_SECRET` e `FACEBOOK_APP_SECRET`.
   - Adicione **@felipealmeidavb como testador** e aceite o convite no Instagram: Configurações → Apps e sites → Convites de testador.
   - Redirect OAuth: `https://SEU-APP.vercel.app/api/instagram/callback`
   - Webhook: `https://SEU-APP.vercel.app/api/webhook`. Assine `comments` e `messages`.
   - Publique o app (Live) usando as páginas `/privacy`, `/terms` e `/data-deletion` que o próprio app já tem.
7. **Entrar no painel** → Configurações → Conectar Instagram → criar a campanha HyperVideo.
8. **Testar** com **outra conta** comentando a palavra-chave. A automação ignora os seus próprios comentários.

## Variáveis (iguais na Vercel e no Railway)

| Variável | Valor |
|---|---|
| `NEXTAUTH_URL` | `https://SEU-APP.vercel.app` |
| `NEXTAUTH_SECRET`, `CRON_SECRET`, `WEBHOOK_VERIFY_TOKEN` | gerados com `openssl rand -hex 32` |
| `ENCRYPTION_KEY` | `openssl rand -hex 32`. **Precisa ser o mesmo valor nos dois serviços** |
| `DATABASE_URL`, `REDIS_URL` | Railway. Na Vercel use a URL pública; no worker, a interna |
| `RESEND_API_KEY`, `EMAIL_FROM` | Resend, ex.: `Automação <login@felipealmeidavb.com>` |
| `ALLOWED_EMAILS` | **o seu e-mail**. Sem isso, qualquer pessoa consegue criar uma conta no seu painel |
| `META_GRAPH_API_VERSION` | `v25.0` |
| `INSTAGRAM_APP_ID`, `INSTAGRAM_APP_SECRET`, `FACEBOOK_APP_SECRET` | App da Meta |
| `COMMENT_DM_MAX_PER_HOUR` | **`90`**. Veja o motivo abaixo |

## Limite real de envio

A Meta documenta 750 Private Replies por hora, mas o autor relata contas **bloqueadas por horas a partir de cerca de 85 a 134 DMs por hora**. Com `COMMENT_DM_MAX_PER_HOUR=90`, os comentários entram numa fila e saem no ritmo seguro, sem perder ninguém.

## Rodar no seu computador

```bash
docker compose up -d
npm run dev
```
O link de login chega na caixa falsa em http://localhost:8025.
