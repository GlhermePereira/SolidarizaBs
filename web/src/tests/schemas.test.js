/**
 * TESTES — Frontend (Web): Schemas de Validação Zod
 * Ferramenta: Vitest
 */

import { describe, test, expect } from 'vitest'
import { loginSchema } from '../../src/schemas/loginSchema'
import { registerDoadorSchema } from '../../src/schemas/registerDoadorSchema'
import { ongStep1Schema, ongStep2Schema, ongStep3Schema } from '../../src/schemas/registerOngSchema'
import { campanhaSchema } from '../../src/schemas/campanhaSchema'

// ─── loginSchema ──────────────────────────────────────────────────────────────
describe('loginSchema', () => {
  test('aceita email e senha válidos', () => {
    const result = loginSchema.safeParse({
      email: 'usuario@email.com',
      senha: 'senha1234',
    })
    expect(result.success).toBe(true)
  })

  test('rejeita email com formato inválido', () => {
    const result = loginSchema.safeParse({
      email: 'emailinvalido',
      senha: 'senha1234',
    })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('email')
  })

  test('rejeita senha vazia', () => {
    const result = loginSchema.safeParse({
      email: 'usuario@email.com',
      senha: '',
    })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('senha')
  })

  test('rejeita campos ausentes', () => {
    const result = loginSchema.safeParse({})
    expect(result.success).toBe(false)
    expect(result.error.issues.length).toBeGreaterThanOrEqual(2)
  })
})

// ─── registerDoadorSchema ─────────────────────────────────────────────────────
describe('registerDoadorSchema', () => {
  const dadosValidos = {
    nome: 'João Silva',          // nome + sobrenome (2 palavras)
    email: 'joao@email.com',
    senha: 'senha1234',
    nascimento: '1990-05-20',
    termos: true,
  }

  test('aceita todos os campos válidos', () => {
    const result = registerDoadorSchema.safeParse(dadosValidos)
    expect(result.success).toBe(true)
  })

  test('rejeita nome sem sobrenome (menos de 2 palavras)', () => {
    const result = registerDoadorSchema.safeParse({ ...dadosValidos, nome: 'João' })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('nome')
  })

  test('rejeita senha com menos de 8 caracteres', () => {
    const result = registerDoadorSchema.safeParse({
      ...dadosValidos,
      senha: '123',
    })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('senha')
  })

  test('rejeita email inválido', () => {
    const result = registerDoadorSchema.safeParse({
      ...dadosValidos,
      email: 'nao-e-email',
    })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('email')
  })

  test('rejeita termos não aceitos', () => {
    const result = registerDoadorSchema.safeParse({
      ...dadosValidos,
      termos: false,
    })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('termos')
  })

  test('rejeita menor de 16 anos', () => {
    const result = registerDoadorSchema.safeParse({
      ...dadosValidos,
      nascimento: '2015-01-01',
    })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('nascimento')
  })
})

// ─── ongStep1Schema ───────────────────────────────────────────────────────────
describe('ongStep1Schema', () => {
  const dadosValidos = {
    nomeOng: 'ONG Solidária',
    responsavel: 'Maria Santos',
    emailInst: 'contato@ong.org',
    telefone: '13999990000',
    cidade: 'Santos',
    tipoCausa: 'Assistência Social',
  }

  test('aceita todos os campos válidos', () => {
    const result = ongStep1Schema.safeParse(dadosValidos)
    expect(result.success).toBe(true)
  })

  test('rejeita nomeOng com menos de 3 caracteres', () => {
    const result = ongStep1Schema.safeParse({ ...dadosValidos, nomeOng: 'AB' })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('nomeOng')
  })

  test('rejeita responsável sem sobrenome', () => {
    const result = ongStep1Schema.safeParse({ ...dadosValidos, responsavel: 'Maria' })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('responsavel')
  })

  test('rejeita telefone com menos de 10 dígitos', () => {
    const result = ongStep1Schema.safeParse({ ...dadosValidos, telefone: '1399' })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('telefone')
  })

  test('rejeita cidade vazia', () => {
    const result = ongStep1Schema.safeParse({ ...dadosValidos, cidade: '' })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('cidade')
  })
})

// ─── ongStep2Schema ───────────────────────────────────────────────────────────
describe('ongStep2Schema', () => {
  const dadosValidos = {
    cnpj: '12.345.678/0001-90',
    endereco: 'Rua das Flores, 123',
    descricao: 'Uma ONG dedicada a ajudar a comunidade local com diversas ações sociais.',
  }

  test('aceita todos os campos válidos', () => {
    const result = ongStep2Schema.safeParse(dadosValidos)
    expect(result.success).toBe(true)
  })

  test('rejeita CNPJ com menos de 14 dígitos', () => {
    const result = ongStep2Schema.safeParse({ ...dadosValidos, cnpj: '123' })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('cnpj')
  })

  test('rejeita descrição com menos de 20 caracteres', () => {
    const result = ongStep2Schema.safeParse({ ...dadosValidos, descricao: 'Curto demais' })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('descricao')
  })

  test('rejeita endereço com menos de 5 caracteres', () => {
    const result = ongStep2Schema.safeParse({ ...dadosValidos, endereco: 'Rua' })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('endereco')
  })
})

// ─── ongStep3Schema ───────────────────────────────────────────────────────────
describe('ongStep3Schema', () => {
  const dadosValidos = {
    pixTipo: 'email',
    pixChave: 'contato@ong.org',
    senha: 'senha1234',
    dataCriacao: '2020-03-15',
    termos: true,
  }

  test('aceita todos os campos válidos', () => {
    const result = ongStep3Schema.safeParse(dadosValidos)
    expect(result.success).toBe(true)
  })

  test('rejeita senha com menos de 8 caracteres', () => {
    const result = ongStep3Schema.safeParse({ ...dadosValidos, senha: '123' })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('senha')
  })

  test('rejeita termos não aceitos', () => {
    const result = ongStep3Schema.safeParse({ ...dadosValidos, termos: false })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('termos')
  })

  test('rejeita pixChave com menos de 5 caracteres', () => {
    const result = ongStep3Schema.safeParse({ ...dadosValidos, pixChave: 'abc' })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('pixChave')
  })
})

// ─── campanhaSchema ───────────────────────────────────────────────────────────
describe('campanhaSchema', () => {
  const campanhaValida = {
    titulo: 'Campanha de Inverno',
    descricao: 'Arrecadação de agasalhos para famílias carentes da região.',
    meta: 3000,
  }

  test('aceita campanha com todos os dados válidos', () => {
    const result = campanhaSchema.safeParse(campanhaValida)
    expect(result.success).toBe(true)
  })

  test('rejeita título com menos de 3 caracteres', () => {
    const result = campanhaSchema.safeParse({ ...campanhaValida, titulo: 'AB' })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('titulo')
  })

  test('rejeita meta igual a zero', () => {
    const result = campanhaSchema.safeParse({ ...campanhaValida, meta: 0 })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('meta')
  })

  test('rejeita meta negativa', () => {
    const result = campanhaSchema.safeParse({ ...campanhaValida, meta: -500 })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('meta')
  })

  test('rejeita meta como texto não numérico', () => {
    const result = campanhaSchema.safeParse({ ...campanhaValida, meta: 'mil reais' })
    expect(result.success).toBe(false)
  })

  test('rejeita descrição ausente', () => {
    const result = campanhaSchema.safeParse({ titulo: 'Só título', meta: 1000 })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toContain('descricao')
  })
})
