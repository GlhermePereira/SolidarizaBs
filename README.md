# SolidarizaBS — Projeto Completo

Plataforma multiplataforma para centralização, divulgação e apoio às ONGs da Baixada Santista.

---

## Estrutura do projeto

```
solidarizabs-full/
├── backend/     → API REST (Node.js + Express + Prisma + PostgreSQL)
├── web/         → Site público (React + Vite + Tailwind)
├── desktop/     → Painel admin (React + Vite + Tailwind + Electron)
├── mobile/      → App mobile (React + Vite + Tailwind + Capacitor)
└── README.md    → Este arquivo
```

---

## Pré-requisitos

Instale antes de começar:

| Software        | Versão mínima | Download                                      |
|-----------------|---------------|-----------------------------------------------|
| Node.js         | v18+          | https://nodejs.org                            |
| PostgreSQL      | v15+          | https://www.postgresql.org/download           |
| Git             | qualquer      | https://git-scm.com                           |
| Android Studio  | última        | https://developer.android.com/studio (mobile) |

Verifique com:
```bash
node -v    # deve ser v18+
npm -v     # deve ser v9+
psql --version
```

---

## 1. BACKEND (API)

```bash
cd backend

# Instalar dependências
npm install

# Criar banco de dados PostgreSQL
# Via psql ou pgAdmin:
# CREATE DATABASE solidarizabs;

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o .env com suas credenciais:
#   DATABASE_URL="postgresql://USUARIO:SENHA@localhost:5432/solidarizabs"
#   JWT_SECRET="uma-chave-secreta-qualquer"
#   PORT=3001
#   NODE_ENV=development
#   FRONTEND_URL=http://localhost:5173
#   MP_ACCESS_TOKEN=SEU_TOKEN_MERCADO_PAGO

# Rodar migrations e seed
npx prisma migrate dev --name init
npx prisma db seed

# Iniciar
npm run dev
```

**Backend rodando em:** http://localhost:3001
**Swagger:** http://localhost:3001/api-docs

---

## 2. WEB (Site público)

```bash
cd web

# Instalar dependências
npm install

# Configurar ambiente (já vem com .env pronto)
# Se precisar alterar: edite o arquivo .env
# VITE_API_URL=http://localhost:3001/api

# Iniciar
npm run dev
```

**Web rodando em:** http://localhost:5173

---

## 3. DESKTOP (Painel admin — Electron)

```bash
cd desktop

# Instalar dependências
npm install

# Copie o logo.svg para src/assets/logo.svg

# Rodar como web (desenvolvimento)
npm run dev
# Acesse: http://localhost:5174

# Rodar como app Electron
npm run electron:dev
# Abre janela nativa do desktop

# Gerar executável (.exe para Windows)
npm run electron:build
# Gera instalador em /release/
```

**Desktop rodando em:** http://localhost:5174 (web) ou janela Electron

**Login:** use credenciais de admin criadas pelo seed
(ex: admin@solidarizabs.com / admin123)

---

## 4. MOBILE (App — Capacitor)

```bash
cd mobile

# Instalar dependências
npm install

# Copie o logo.svg para src/assets/logo.svg

# Testar no navegador
npm run dev
# Acesse: http://localhost:5175

# Build para Android
npm run build
npx cap sync android
npx cap open android
# No Android Studio: Run (▶️) no emulador ou dispositivo

# IMPORTANTE para celular físico:
# Altere VITE_API_URL para o IP local do PC:
# VITE_API_URL=http://192.168.X.X:3001/api
```

**Mobile rodando em:** http://localhost:5175 (navegador) ou emulador Android

---

## Portas padrão

| Projeto        | Porta |
|----------------|-------|
| Backend API    | 3001  |
| Web            | 5173  |
| Desktop Admin  | 5174  |
| Mobile         | 5175  |

---

## Ordem de inicialização

```
1° → Backend (SEMPRE primeiro)
2° → Qualquer frontend (web, desktop ou mobile)
```

O backend PRECISA estar rodando antes dos frontends.

---

## Comandos úteis do Backend

```bash
npx prisma studio          # Abre interface visual do banco
npx prisma migrate dev     # Cria nova migration
npx prisma db seed         # Roda o seed (dados iniciais)
npx prisma migrate reset   # Reseta banco + roda seed
```

---

## Troubleshooting

**Erro "ECONNREFUSED localhost:3001"**
→ Backend não está rodando. Inicie com `npm run dev` na pasta backend.

**Erro "relation does not exist"**
→ Migrations não rodaram. Execute: `npx prisma migrate dev`

**Erro de CORS**
→ Verifique FRONTEND_URL no .env do backend.

**Mobile não conecta na API**
→ Use IP local (192.168.x.x) em vez de localhost.
→ PC e celular devem estar na mesma rede Wi-Fi.

**Electron não abre**
→ Certifique-se que o Vite está rodando na porta 5174.

**Android Studio não encontra projeto**
→ Execute: `npx cap sync android`
→ Abra a pasta `/android` direto no Android Studio.

**Erro ".gitkeep" no Android**
→ Delete: `Get-ChildItem -Path android -Recurse -Filter ".gitkeep" | Remove-Item -Force`
→ Depois: `npx cap sync android`

---

## Credenciais de teste

Verifique o arquivo `backend/prisma/seed.js` para as credenciais criadas.
Tipicamente:
- **Admin:** admin@solidarizabs.com / admin123
- **ONG:** criadas pelo seed
- **Doador:** cadastre pelo app/site

---

## Equipe

- Anthony Fernandes — Documentação
- Gabriela Mendes — Front-end
- Guilherme Almeida — Banco de dados
- Guilherme Pereira — Front-end
- Julio Anselmo — Back-end

**FATEC Praia Grande — Prof.ª Me. Eulaliane Gonçalves — 2026**
