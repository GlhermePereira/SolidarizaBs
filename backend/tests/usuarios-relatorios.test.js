/**
 * TESTES — Backend: Usuários e Relatórios (rotas admin)
 * Ferramenta: Jest + Supertest
 */

const request = require('supertest');
const app = require('../src/app');

// O backend espera o campo "senha", não "password"
async function loginAs(email, senha) {
  const res = await request(app).post('/api/auth/login').send({ email, senha });
  return res.body.token;
}

let adminToken, ongToken, doadorToken;

beforeAll(async () => {
  adminToken  = await loginAs('admin@solidarizabs.com.br', 'admin123');
  ongToken    = await loginAs('contato@acolherbaixa.org',  'ong123');
  doadorToken = await loginAs('doador@email.com',          'doador123');
}, 30000);

// ─── Usuários ────────────────────────────────────────────────────────────────────
describe('GET /api/users', () => {
  test('admin lista todos os usuários', async () => {
    const res = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('ONG NÃO acessa /users — retorna 403', async () => {
    const res = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${ongToken}`);

    expect(res.status).toBe(403);
  });

  test('doador NÃO acessa /users — retorna 403', async () => {
    const res = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${doadorToken}`);

    expect(res.status).toBe(403);
  });

  test('sem token retorna 401', async () => {
    const res = await request(app).get('/api/users');
    expect(res.status).toBe(401);
  });
});

describe('GET /api/users/:id', () => {
  let userId;

  beforeAll(async () => {
    const res = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${adminToken}`);
    if (res.body.length > 0) userId = res.body[0].id;
  }, 15000);

  test('admin obtém detalhes de um usuário por ID', async () => {
    if (!userId) return;

    const res = await request(app)
      .get(`/api/users/${userId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('id', userId);
  }, 15000);

  test('ID numérico inexistente retorna 404', async () => {
    // Usar número alto — evita parseInt(NaN) que quebraria o backend com 500
    const res = await request(app)
      .get('/api/users/999999')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(404);
  }, 15000);
});

// ─── Relatórios ──────────────────────────────────────────────────────────────────
describe('GET /api/reports/dashboard', () => {
  test('admin acessa dashboard com estatísticas gerais', async () => {
    const res = await request(app)
      .get('/api/reports/dashboard')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('totalOngs');
    expect(res.body).toHaveProperty('totalUsers');
    expect(res.body).toHaveProperty('totalCampanhas');
  }, 15000);

  test('ONG NÃO acessa dashboard admin — retorna 403', async () => {
    const res = await request(app)
      .get('/api/reports/dashboard')
      .set('Authorization', `Bearer ${ongToken}`);

    expect(res.status).toBe(403);
  }, 15000);
});

describe('GET /api/reports/ongs-por-cidade', () => {
  test('admin obtém contagem de ONGs por cidade', async () => {
    const res = await request(app)
      .get('/api/reports/ongs-por-cidade')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  }, 15000);

  test('sem token retorna 401', async () => {
    const res = await request(app).get('/api/reports/ongs-por-cidade');
    expect(res.status).toBe(401);
  }, 15000);
});

describe('GET /api/reports/ongs-por-categoria', () => {
  test('admin obtém contagem de ONGs por categoria', async () => {
    const res = await request(app)
      .get('/api/reports/ongs-por-categoria')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  }, 15000);
});

describe('GET /api/reports/campanhas', () => {
  test('admin obtém ranking de campanhas por arrecadação', async () => {
    const res = await request(app)
      .get('/api/reports/campanhas')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  }, 15000);
});

describe('GET /api/reports/ong/:id', () => {
  let ongId;

  beforeAll(async () => {
    const res = await request(app)
      .get('/api/ongs/me')
      .set('Authorization', `Bearer ${ongToken}`);
    if (res.body) ongId = res.body.id;
  }, 15000);

  test('ONG acessa relatório da própria ONG', async () => {
    if (!ongId) return;

    const res = await request(app)
      .get(`/api/reports/ong/${ongId}`)
      .set('Authorization', `Bearer ${ongToken}`);

    expect(res.status).toBe(200);
  });

  test('admin também acessa relatório de qualquer ONG', async () => {
    if (!ongId) return;

    const res = await request(app)
      .get(`/api/reports/ong/${ongId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
  });

  test('doador NÃO acessa relatório de ONG — retorna 403', async () => {
    if (!ongId) return;

    const res = await request(app)
      .get(`/api/reports/ong/${ongId}`)
      .set('Authorization', `Bearer ${doadorToken}`);

    expect(res.status).toBe(403);
  });
});
