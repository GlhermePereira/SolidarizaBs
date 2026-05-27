/**
 * TESTES — Backend: Autenticação
 * Ferramenta: Jest + Supertest
 *
 * Instalação:
 *   cd backend
 *   npm install --save-dev jest supertest
 *
 * Adicionar no package.json do backend:
 *   "scripts": { "test": "jest --runInBand" }
 *   "jest": { "testEnvironment": "node" }
 *
 * Rodar: npm test
 */

const request = require('supertest');
const app = require('../src/app'); // instância Express sem o listen

// ─── Dados de teste ────────────────────────────────────────────────────────────
// O backend espera o campo "senha", não "password"
const adminCredentials  = { email: 'admin@solidarizabs.com.br', senha: 'admin123' };
const ongCredentials    = { email: 'contato@acolherbaixa.org',  senha: 'ong123'   };
const doadorCredentials = { email: 'doador@email.com',          senha: 'doador123' };

// ─── POST /api/auth/login ───────────────────────────────────────────────────────
describe('POST /api/auth/login', () => {
  test('admin consegue logar e recebe token JWT', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send(adminCredentials);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.tipo).toBe('admin');
  });

  test('ONG consegue logar e recebe token JWT', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send(ongCredentials);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.tipo).toBe('ong');
  });

  test('doador consegue logar e recebe token JWT', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send(doadorCredentials);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.tipo).toBe('doador');
  });

  test('senha errada retorna 401', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: adminCredentials.email, senha: 'senhaerrada' });

    expect(res.status).toBe(401);
  });

  test('email inexistente retorna 401', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'naoexiste@email.com', senha: '12345678' });

    expect(res.status).toBe(401);
  });

  test('body vazio retorna erro de validação (400)', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({});

    expect(res.status).toBe(400);
  });
});

// ─── POST /api/auth/register ────────────────────────────────────────────────────
describe('POST /api/auth/register', () => {
  const novoDoador = {
    nome: 'Teste Doador',
    email: `doador_${Date.now()}@test.com`,
    senha: 'senha1234',
    tipo: 'doador',
    nascimento: '1995-01-15',
  };

  test('cria conta de doador com sucesso', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(novoDoador);

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.email).toBe(novoDoador.email);
  });

  test('email duplicado retorna 409', async () => {
    const emailFixo = {
      nome: 'Duplicado',
      email: `duplicado_fixo_${Date.now()}@test.com`,
      senha: 'senha1234',
      tipo: 'doador',
      nascimento: '1995-01-15',
    };

    // primeiro registro
    await request(app).post('/api/auth/register').send(emailFixo);

    // segundo registro com mesmo email
    const res = await request(app)
      .post('/api/auth/register')
      .send(emailFixo);

    expect(res.status).toBe(409);
  });

  test('campos obrigatórios faltando retorna 400', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'incompleto@test.com' }); // sem nome, senha, tipo

    expect(res.status).toBe(400);
  });
});

// ─── GET /api/auth/me ───────────────────────────────────────────────────────────
describe('GET /api/auth/me', () => {
  let token;

  beforeAll(async () => {
    const res = await request(app).post('/api/auth/login').send(doadorCredentials);
    token = res.body.token;
  });

  test('retorna dados do usuário com token válido', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.user).toHaveProperty('email');
    expect(res.body.user.email).toBe(doadorCredentials.email);
  });

  test('sem token retorna 401', async () => {
    const res = await request(app).get('/api/auth/me');
    expect(res.status).toBe(401);
  });

  test('token inválido retorna 401', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', 'Bearer tokenfalso123');

    expect(res.status).toBe(401);
  });
});
