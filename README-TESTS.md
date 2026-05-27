# Testes — SolidarizaBS

Dois conjuntos de testes, cada um no lugar certo. Mobile e desktop **não têm testes separados** porque usam Capacitor (o mesmo código React do web empacotado).

---

## Estrutura

```
SOLIDARIZABS-FULL/
├── backend/
│   └── tests/
│       ├── auth.test.js               ← login, register, /me
│       ├── ongs.test.js               ← CRUD de ONGs, aprovação, permissões
│       ├── campanhas.test.js          ← CRUD de campanhas, toggle, permissões
│       └── usuarios-relatorios.test.js ← rotas admin de usuários e relatórios
└── web/
    └── src/
        └── __tests__/
            ├── schemas.test.js        ← validação Zod (login, doador, ONG, campanha)
            └── routes.test.jsx        ← guards PrivateRoute, OngRoute, AdminRoute
```

---

## Backend — Jest + Supertest

### Instalação

```bash
cd backend
npm install --save-dev jest supertest
```

### Configurar `package.json` do backend

```json
"scripts": {
  "test": "jest --runInBand"
},
"jest": {
  "testEnvironment": "node",
  "testMatch": ["**/tests/**/*.test.js"]
}
```

### Pré-requisito

O banco precisa ter os dados do seed rodados (`npm run db:seed`), pois os testes usam as credenciais do seed:

| Perfil | Email | Senha |
|--------|-------|-------|
| admin  | admin@solidarizabs.com.br | admin123 |
| ong    | contato@acolherbaixa.org  | ong123   |
| doador | doador@email.com          | doador123 |

### Rodar

```bash
cd backend
npm run db:seed   # só na primeira vez ou após reset
npm test
```

---

## Frontend (Web) — Vitest + React Testing Library

### Instalação

```bash
cd web   # ou pasta raiz do frontend
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom jsdom
```

### Configurar `vite.config.js`

```js
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test-setup.js',
  },
});
```

### Criar `src/test-setup.js`

```js
import '@testing-library/jest-dom';
```

### Configurar `package.json` do frontend

```json
"scripts": {
  "test": "vitest run"
}
```

### Rodar

```bash
cd web
npm test
```

---

## O que cada arquivo testa

### Backend

| Arquivo | O que cobre |
|---------|-------------|
| `auth.test.js` | Login com perfis corretos, senha errada, token inválido, register, email duplicado |
| `ongs.test.js` | Listagem pública, filtros, acesso admin, aprovação/rejeição, controle de perfil |
| `campanhas.test.js` | Criação, atualização, toggle ativo/inativo, deleção, bloqueio para doadores |
| `usuarios-relatorios.test.js` | Listagem de usuários e todos os endpoints de relatório com controle de acesso |

### Frontend

| Arquivo | O que cobre |
|---------|-------------|
| `schemas.test.js` | Validação Zod: loginSchema, registerDoadorSchema, registerOngSchema, campanhaSchema |
| `routes.test.jsx` | Guards de rota: PrivateRoute, OngRoute e AdminRoute com cada tipo de usuário |
