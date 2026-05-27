/**
 * TESTES — Backend: ONGs
 * Ferramenta: Jest + Supertest
 */

const request = require('supertest');
const app = require('../src/app');

// ─── Helpers ────────────────────────────────────────────────────────────────────
// O backend espera o campo "senha", não "password"
async function loginAs(email, senha) {
  const res = await request(app).post('/api/auth/login').send({ email, senha });
  return res.body.token;
}

// ─── Setup de tokens ────────────────────────────────────────────────────────────
let adminToken, ongToken, doadorToken;

beforeAll(async () => {
  adminToken  = await loginAs('admin@solidarizabs.com.br', 'admin123');
  ongToken    = await loginAs('contato@acolherbaixa.org',  'ong123');
  doadorToken = await loginAs('doador@email.com',          'doador123');
});

// ─── GET /api/ongs (público) ────────────────────────────────────────────────────
describe('GET /api/ongs', () => {
  test('retorna lista de ONGs aprovadas sem autenticação', async () => {
    const res = await request(app).get('/api/ongs');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    res.body.forEach(ong => {
      expect(ong.status).toBe('aprovado');
    });
  });

  test('filtro por cidade funciona', async () => {
    const res = await request(app).get('/api/ongs?cidade=Santos');

    expect(res.status).toBe(200);
    res.body.forEach(ong => {
      expect(ong.cidade.toLowerCase()).toContain('santos');
    });
  });

  test('filtro por busca (search) funciona', async () => {
    const res = await request(app).get('/api/ongs?search=acolher');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

// ─── GET /api/ongs/all (admin) ──────────────────────────────────────────────────
describe('GET /api/ongs/all', () => {
  test('admin acessa todas as ONGs (todos os status)', async () => {
    const res = await request(app)
      .get('/api/ongs/all')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('doador NÃO acessa — retorna 403', async () => {
    const res = await request(app)
      .get('/api/ongs/all')
      .set('Authorization', `Bearer ${doadorToken}`);

    expect(res.status).toBe(403);
  });

  test('sem token retorna 401', async () => {
    const res = await request(app).get('/api/ongs/all');
    expect(res.status).toBe(401);
  });
});

// ─── GET /api/ongs/admin/pending ────────────────────────────────────────────────
describe('GET /api/ongs/admin/pending', () => {
  test('admin vê somente ONGs pendentes', async () => {
    const res = await request(app)
      .get('/api/ongs/admin/pending')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    res.body.forEach(ong => {
      expect(ong.status).toBe('pendente');
    });
  });

  test('ONG logada NÃO acessa — retorna 403', async () => {
    const res = await request(app)
      .get('/api/ongs/admin/pending')
      .set('Authorization', `Bearer ${ongToken}`);

    expect(res.status).toBe(403);
  });
});

// ─── GET /api/ongs/me ────────────────────────────────────────────────────────────
describe('GET /api/ongs/me', () => {
  test('ONG logada obtém seus próprios dados', async () => {
    const res = await request(app)
      .get('/api/ongs/me')
      .set('Authorization', `Bearer ${ongToken}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('nome');
  });

  test('doador NÃO acessa /ongs/me — retorna 403', async () => {
    const res = await request(app)
      .get('/api/ongs/me')
      .set('Authorization', `Bearer ${doadorToken}`);

    expect(res.status).toBe(403);
  });
});

// ─── PATCH /api/ongs/:id/approve e /reject ──────────────────────────────────────
describe('Aprovação e rejeição de ONG', () => {
  let ongId;

  beforeAll(async () => {
    const res = await request(app)
      .get('/api/ongs/admin/pending')
      .set('Authorization', `Bearer ${adminToken}`);

    if (res.body.length > 0) {
      ongId = res.body[0].id;
    }
  });

  test('admin aprova ONG pendente', async () => {
    if (!ongId) return;

    const res = await request(app)
      .patch(`/api/ongs/${ongId}/approve`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('aprovado');
  });

  test('doador NÃO pode aprovar ONG — retorna 403', async () => {
    if (!ongId) return;

    const res = await request(app)
      .patch(`/api/ongs/${ongId}/approve`)
      .set('Authorization', `Bearer ${doadorToken}`);

    expect(res.status).toBe(403);
  });

  test('admin rejeita ONG', async () => {
    if (!ongId) return;

    const res = await request(app)
      .patch(`/api/ongs/${ongId}/reject`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('rejeitado');
  });
});

// ─── GET /api/ongs/:id (público) ────────────────────────────────────────────────
describe('GET /api/ongs/:id', () => {
  let ongPublicaId;

  beforeAll(async () => {
    const res = await request(app).get('/api/ongs');
    if (res.body.length > 0) ongPublicaId = res.body[0].id;
  });

  test('retorna detalhes de ONG aprovada sem autenticação', async () => {
    if (!ongPublicaId) return;

    const res = await request(app).get(`/api/ongs/${ongPublicaId}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('id', ongPublicaId);
  });

  test('ID numérico inexistente retorna 404', async () => {
    // Usar número alto que certamente não existe — evita parseInt(NaN) no backend
    const res = await request(app).get('/api/ongs/999999');
    expect(res.status).toBe(404);
  });
});
