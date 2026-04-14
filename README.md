# GDNexo — CRM do Grupo Digital

CRM multi-empresa para o negócio de correspondente bancário do Grupo Digital.

## Stack

- **Backend:** NestJS + TypeORM + PostgreSQL + JWT
- **Frontend:** React + Vite + TypeScript + TailwindCSS + shadcn/ui
- **Infra:** Docker Compose

## Pré-requisitos

- [Docker](https://docs.docker.com/get-docker/) e Docker Compose v2+
- Node.js 20+ (opcional — apenas para rodar fora do Docker)

---

## Como subir o projeto

### 1. Clone e configure o ambiente

```bash
git clone <url-do-repositorio>
cd gdsf_crm

# Copie o arquivo de variáveis de ambiente
cp .env.example .env
```

> Edite o `.env` se precisar alterar portas ou senhas. Para desenvolvimento local os valores padrão já funcionam.

### 2. Suba a stack

```bash
docker compose up --build
```

Aguarde até os três serviços (`postgres`, `backend`, `frontend`) estarem rodando. O Postgres possui um *healthcheck* — o backend só inicia após o banco estar pronto.

### 3. Execute migrations e seed (primeira vez)

Em outro terminal:

```bash
docker compose exec backend npm run migration:run
docker compose exec backend npm run seed:dev
```

O seed cria o **super admin** com as credenciais definidas no `.env`.

---

## Credenciais iniciais (padrão do `.env.example`)

| Campo | Valor padrão |
|---|---|
| **URL do frontend** | http://localhost:5173 |
| **URL da API** | http://localhost:3000 |
| **E-mail** | `admin@gdnexo.local` |
| **Senha** | `admin123` |
| **Papel** | `super_admin` |

> Altere `SEED_SUPER_ADMIN_EMAIL` e `SEED_SUPER_ADMIN_PASSWORD` no `.env` antes de rodar o seed se quiser credenciais diferentes.

---

## Banco de dados

| Parâmetro | Valor padrão |
|---|---|
| Host | `localhost` |
| Porta | `5432` |
| Banco | `gdnexo` |
| Usuário | `gdnexo` |
| Senha | `gdnexo_dev` |

Conecte com qualquer cliente SQL (DBeaver, TablePlus, psql) usando os dados acima.

---

## Estrutura do projeto

```
gdsf_crm/
├── backend/           # API NestJS
├── frontend/          # SPA React + Vite
├── .env.example       # Template de variáveis de ambiente
└── docker-compose.yml
```

---

## Níveis de acesso

| Papel | Escopo | Permissões |
|---|---|---|
| `super_admin` | Global | Gerencia empresas + tudo de `admin` |
| `admin` | Por empresa | Gerencia usuários + operacional da empresa |
| `usuario` | Por empresa | Operacional (leads, solicitações, etc.) |

Usuários podem pertencer a **N empresas**, com papel (`admin` ou `usuario`) distinto em cada uma. A empresa ativa é escolhida via **CompanySwitcher** no topo da UI.

---

## Comandos úteis

```bash
# Subir / parar
docker compose up --build        # sobe com rebuild
docker compose up -d             # sobe em background
docker compose down              # para e remove containers
docker compose down -v           # para e apaga volumes (⚠ apaga dados do banco)

# Backend
docker compose exec backend npm run migration:generate -- src/database/migrations/NomeDaMigration
docker compose exec backend npm run migration:run
docker compose exec backend npm run seed:dev

# Frontend
docker compose exec frontend npm run build
docker compose exec frontend npm run lint

# Logs
docker compose logs -f backend
docker compose logs -f frontend
```

---

## Troubleshooting

**Backend não conecta ao banco**
Aguarde o healthcheck do Postgres completar. Se persistir, rode:
```bash
docker compose restart backend
```

**Porta já em uso**
Altere `BACKEND_PORT` ou `FRONTEND_PORT` no `.env` e suba novamente.

**Limpar tudo e recomeçar**
```bash
docker compose down -v
docker compose up --build
docker compose exec backend npm run migration:run
docker compose exec backend npm run seed:dev
```
