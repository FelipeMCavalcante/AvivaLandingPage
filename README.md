# Movimento Aviva — site, loja e admin

Site do Movimento Aviva (Paróquia Nossa Senhora da Glória, Fortaleza-CE), feito em Next.js 15 + Tailwind + Supabase.

## Rotas

| Rota | O que é |
|---|---|
| `/` | Site institucional: movimento, séries (playlist, fotos e PDF de direcionamento), eventos, benfeitoria (Pix) e grupo do WhatsApp |
| `/store` | Loja: catálogo com filtro, produto em modal (`/store/[id]` também abre como página), carrinho, conta, perfil, histórico de pedidos e envio do pedido pelo WhatsApp |
| `/login`, `/register` | Acesso com Supabase Auth |
| `/admin` | Painel (só o e-mail de admin): visão geral, pedidos com filtro/busca/status, detalhe do pedido com aviso pelo WhatsApp, produtos (criar, editar, ativar/desativar) |

## Onde editar

- **Conteúdo do site** (séries, eventos, redes, Pix): `src/lib/site.ts`
- **Configurações da loja** (e-mail admin, WhatsApp da loja, status de pedido): `src/lib/shop.ts`
- **Cores e fontes**: `tailwind.config.ts` e `src/app/globals.css`

Identidade: azul-noite `#0A1130`, azul Aviva `#3871FE`, âmbar da chama `#F4A93C`. Fontes: Neue Machina (títulos), Onest (texto), Instrument Serif (Palavra/destaques). Todas empacotadas no projeto, sem depender do Google Fonts no build.

## Rodar

```bash
yarn
cp .env.example .env.local   # preencha com as chaves do Supabase
yarn dev
```

Variáveis: `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
