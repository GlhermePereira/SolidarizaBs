/**
 * TESTES — Backend: Campanhas
 * Ferramenta: Jest + Supertest
 */

const request = require('supertest');
const app = require('../src/app');

async function loginAs(email, senha) {
  const res = await request(app).post('/api/auth/login').send({ email, senha });
  return res.body.token;
}

let adminToken, ongToken, doadorToken, ongId;

beforeAll(async () => {
  adminToken  = await loginAs('admin@solidarizabs.com.br', 'admin123');
  ongToken    = await loginAs('contato@acolherbaixa.org',  'ong123');
  doadorToken = await loginAs('doador@email.com',          'doador123');

  // O backend exige ongId no body — busca o ID da ONG logada
  const meRes = await request(app)
    .get('/api/ongs/me')
    .set('Authorization', `Bearer ${ongToken}`);
  ongId = meRes.body.id;
}, 30000); // 30s — 4 requisições encadeadas precisam de mais tempo

// ─── GET /api/campaigns (público) ───────────────────────────────────────────────
describe('GET /api/campaigns', () => {
  test('retorna lista de campanhas sem autenticação', async () => {
    const res = await request(app).get('/api/campaigns');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('filtro por ongId funciona', async () => {
    const ongsRes = await request(app).get('/api/ongs');
    if (ongsRes.body.length === 0) return;

    const id = ongsRes.body[0].id;
    const res = await request(app).get(`/api/campaigns?ongId=${id}`);

    expect(res.status).toBe(200);
    res.body.forEach(campanha => {
      expect(campanha.ongId).toBe(id);
    });
  });
});

// ─── POST /api/campaigns ────────────────────────────────────────────────────────
describe('POST /api/campaigns', () => {
  const campanha = () => ({
    ongId,
    titulo: 'Campanha de Teste',
    descricao: 'Descrição da campanha de teste para arrecadação.',
    meta: 5000,
  });

  test('ONG aprovada cria campanha com sucesso', async () => {
    const res = await request(app)
      .post('/api/campaigns')
      .set('Authorization', `Bearer ${ongToken}`)
      .send(campanha());

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.titulo).toBe('Campanha de Teste');
    expect(res.body.ativa).toBe(true);
  });

  test('doador NÃO pode criar campanha — retorna 403', async () => {
    const res = await request(app)
      .post('/api/campaigns')
      .set('Authorization', `Bearer ${doadorToken}`)
      .send(campanha());

    expect(res.status).toBe(403);
  });

  test('sem autenticação retorna 401', async () => {
    const res = await request(app)
      .post('/api/campaigns')
      .send(campanha());

    expect(res.status).toBe(401);
  });

  test('campos obrigatórios faltando retorna 400', async () => {
    const res = await request(app)
      .post('/api/campaigns')
      .set('Authorization', `Bearer ${ongToken}`)
      .send({ ongId, titulo: 'Sem meta' }); // sem descricao e meta

    expect(res.status).toBe(400);
  });
});

// ─── PUT /api/campaigns/:id ──────────────────────────────────────────────────────
describe('PUT /api/campaigns/:id', () => {
  let campanhaId;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/campaigns')
      .set('Authorization', `Bearer ${ongToken}`)
      .send({
        ongId,
        titulo: 'Campanha para Atualizar',
        descricao: 'Criada pelo teste de PUT.',
        meta: 3000,
      });
    if (res.status === 201) campanhaId = res.body.id;
  }, 15000);

  test('ONG atualiza sua própria campanha', async () => {
    if (!campanhaId) return;

    const res = await request(app)
      .put(`/api/campaigns/${campanhaId}`)
      .set('Authorization', `Bearer ${ongToken}`)
      .send({ titulo: 'Campanha Atualizada', descricao: 'Nova descrição.', meta: 8000 });

    expect(res.status).toBe(200);
  });

  test('doador NÃO pode atualizar campanha — retorna 403', async () => {
    if (!campanhaId) return;

    const res = await request(app)
      .put(`/api/campaigns/${campanhaId}`)
      .set('Authorization', `Bearer ${doadorToken}`)
      .send({ titulo: 'Tentativa inválida' });

    expect(res.status).toBe(403);
  });
});

// ─── PATCH /api/campaigns/:id/toggle ────────────────────────────────────────────
describe('PATCH /api/campaigns/:id/toggle', () => {
  let campanhaId;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/campaigns')
      .set('Authorization', `Bearer ${ongToken}`)
      .send({
        ongId,
        titulo: 'Campanha Toggle',
        descricao: 'Campanha criada para testar toggle.',
        meta: 1000,
      });

    if (res.status === 201) campanhaId = res.body.id;
  }, 15000);

  test('ONG alterna status ativo da campanha', async () => {
    if (!campanhaId) return;

    const res1 = await request(app)
      .patch(`/api/campaigns/${campanhaId}/toggle`)
      .set('Authorization', `Bearer ${ongToken}`);

    expect(res1.status).toBe(200);
    const primeiroEstado = res1.body.ativa;

    const res2 = await request(app)
      .patch(`/api/campaigns/${campanhaId}/toggle`)
      .set('Authorization', `Bearer ${ongToken}`);

    expect(res2.status).toBe(200);
    expect(res2.body.ativa).toBe(!primeiroEstado);
  }, 15000); // 2 requisições encadeadas

  test('doador NÃO pode alternar campanha — retorna 403', async () => {
    if (!campanhaId) return;

    const res = await request(app)
      .patch(`/api/campaigns/${campanhaId}/toggle`)
      .set('Authorization', `Bearer ${doadorToken}`);

    expect(res.status).toBe(403);
  });
});

// ─── DELETE /api/campaigns/:id ───────────────────────────────────────────────────
describe('DELETE /api/campaigns/:id', () => {
  let campanhaIdParaDeletar;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/campaigns')
      .set('Authorization', `Bearer ${ongToken}`)
      .send({
        ongId,
        titulo: 'Campanha Para Deletar',
        descricao: 'Será removida no teste.',
        meta: 500,
      });

    if (res.status === 201) campanhaId = res.body.id;
  }, 15000);

  test('doador NÃO pode deletar campanha — retorna 403', async () => {
    if (!campanhaIdParaDeletar) return;

    const res = await request(app)
      .delete(`/api/campanhas/${campanhaIdParaDeletar}`)
      .set('Authorization', `Bearer ${doadorToken}`);

    expect(res.status).toBe(403);
  });

  test('ONG deleta sua própria campanha com sucesso', async () => {
    if (!campanhaIdParaDeletar) return;

    const res = await request(app)
      .delete(`/api/campaigns/${campanhaIdParaDeletar}`)
      .set('Authorization', `Bearer ${ongToken}`);

    expect([200, 204]).toContain(res.status);
  });

  test('campanha deletada não existe mais', async () => {
    if (!campanhaIdParaDeletar) return;

    const res = await request(app).get(`/api/campaigns/${campanhaIdParaDeletar}`);
    expect(res.status).toBe(404);
  });
});
