# P2 Fabricio - Full Stack

Projeto com **backend** (Node.js + Express) e **frontend** (React + Tailwind CSS), orquestrados via Docker Compose.

## Estrutura do projeto

```
├── backend/          # API REST (Node.js, Express, MongoDB, PostgreSQL, JWT)
├── frontend/         # Interface web (React, Tailwind CSS, Vite)
├── docker-compose.yml
└── README.md
```

## Executar a aplicação (fluxo principal)

### Pré-requisitos

- [Docker](https://www.docker.com/) e Docker Compose instalados

### Passos

1. Configure o backend:

```bash
cp backend/.env.example backend/.env
```

2. Suba todos os serviços:

```bash
docker compose up --build
```

3. Acesse:

| Serviço | URL |
|---------|-----|
| **Frontend** | http://localhost:8080 |
| **API** | http://localhost:3000 |
| **Swagger** | http://localhost:3000/api/docs |

### Primeiro acesso

1. Abra http://localhost:8080
2. Clique em **Cadastre-se** para criar uma conta
3. Após o login, use o menu para gerenciar carros, motos, marcas de roupa e usuários

## Portas e comunicação

| Container | Porta no host | Descrição |
|-----------|---------------|-----------|
| `frontend` | **8080** | Interface React (Nginx) |
| `api` | **3000** | API REST + Swagger |
| `mongo` | *(interna)* | MongoDB |
| `postgres` | *(interna)* | PostgreSQL |

O frontend acessa a API via proxy Nginx (`/api` → container `api:3000`). O JWT é enviado no header `Authorization: Bearer <token>`.

---

## Backend (API)

API com dois bancos (MongoDB + PostgreSQL), autenticação JWT, Swagger e testes de integração.

### Recursos

| Recurso | Banco | Rotas |
|---------|-------|-------|
| Carros | MongoDB | `/api/carros` |
| Motos | MongoDB | `/api/motos` |
| Marcas de roupa | MongoDB | `/api/marcas-roupa` |
| Usuários | PostgreSQL | `/api/usuarios` |
| Auth | PostgreSQL | `/api/auth/register`, `/api/auth/login` |

### Autenticação

1. `POST /api/auth/register` — cadastro (role `user`)
2. `POST /api/auth/login` — retorna JWT
3. Rotas protegidas exigem: `Authorization: Bearer <token>`
4. `DELETE /api/usuarios/:id` — somente **admin**

### Swagger

1. Faça login em `POST /auth/login` e copie o `token`
2. Clique em **Authorize** (cadeado no topo)
3. Cole **somente o token** (sem `Bearer`)
4. Teste as rotas protegidas

### Criar usuário admin

Cadastre-se normalmente, depois promova no banco:

```bash
docker compose exec postgres psql -U app -d appdb -c "UPDATE usuarios SET role = 'admin' WHERE email = 'seu@email.com';"
```

Faça logout e login novamente para atualizar o JWT.

### Testes

```bash
docker compose exec api npm test
```

Documentação técnica detalhada: [backend/DOCUMENTACAO.md](./backend/DOCUMENTACAO.md)

---

## Frontend (interface web)

React + Tailwind CSS consumindo a API do backend.

### Funcionalidades

- Login e cadastro com JWT
- Rotas protegidas
- CRUD de carros, motos e marcas de roupa
- CRUD de usuários (permissões admin vs user)
- Dashboard com contagem de registros
- Layout responsivo

### Estrutura

```
frontend/src/
├── components/   # Componentes reutilizáveis
├── context/        # AuthContext (JWT, sessão)
├── pages/          # Telas
├── services/       # Cliente HTTP da API
├── App.jsx
└── main.jsx
```

---

## Variáveis de ambiente

### Backend — `backend/.env`

| Variável | Descrição |
|----------|-----------|
| `PORT` | Porta da API (3000) |
| `JWT_SECRET` | Chave do JWT |
| `JWT_EXPIRES_IN` | Expiração do token (ex: `1h`) |
| `MONGO_URI` | Conexão MongoDB |
| `DATABASE_URL` | Conexão PostgreSQL |

Modelo: `backend/.env.example`

### Frontend — `frontend/.env` (só dev local)

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `VITE_API_URL` | URL base da API | `/api` |

No Docker, definido no `docker-compose.yml`. Modelo: `frontend/.env.example`

---

## Desenvolvimento local (opcional)

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Ajuste MONGO_URI e DATABASE_URL para localhost
node src/server.js
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

O Vite faz proxy de `/api` para `http://localhost:3000`.


