const { MercadoPagoConfig, Payment } = require('mercadopago')
const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

const mpClient = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN,
})

const paymentClient = new Payment(mpClient)

// POST /api/doacoes
const criarPix = async (req, res, next) => {
  try {
    const { campanhaId, valor, email, nome } = req.body

    if (!campanhaId || !valor || !email || !nome) {
      return res.status(400).json({ error: 'Campos obrigatórios: campanhaId, valor, email, nome' })
    }

    const valorNum = parseFloat(valor)
    if (isNaN(valorNum) || valorNum <= 0) {
      return res.status(400).json({ error: 'Valor inválido' })
    }

    const campanha = await prisma.campanha.findUnique({
      where: { id: parseInt(campanhaId) },
      include: { ong: { select: { nome: true } } },
    })

    if (!campanha) return res.status(404).json({ error: 'Campanha não encontrada' })
    if (!campanha.ativa) return res.status(400).json({ error: 'Campanha inativa' })

    const pagamento = await paymentClient.create({
      body: {
        transaction_amount: valorNum,
        payment_method_id: 'pix',
        payer: { email, first_name: nome },
        description: `Doação para ${campanha.titulo} - ${campanha.ong.nome}`,
      },
    })

    const doacao = await prisma.doacao.create({
      data: {
        campanhaId: parseInt(campanhaId),
        paymentId: String(pagamento.id),
        valor: valorNum,
        status: 'pendente',
      },
    })

    const txData = pagamento.point_of_interaction?.transaction_data

    res.status(201).json({
      doacaoId: doacao.id,
      paymentId: pagamento.id,
      qrCode: txData?.qr_code,
      qrCodeBase64: txData?.qr_code_base64,
      expiracao: pagamento.date_of_expiration,
    })
  } catch (err) {
    next(err)
  }
}

// GET /api/doacoes/status/:paymentId
const verificarStatus = async (req, res, next) => {
  try {
    const { paymentId } = req.params

    const doacao = await prisma.doacao.findUnique({
      where: { paymentId },
    })

    if (!doacao) return res.status(404).json({ error: 'Doação não encontrada' })

    res.json({
      status: doacao.status,
      valor: Number(doacao.valor),
      pagoEm: doacao.pagoEm,
    })
  } catch (err) {
    next(err)
  }
}

// POST /api/doacoes/webhook
const webhook = async (req, res, next) => {
  try {
    const { type, data } = req.body

    if (type !== 'payment' || !data?.id) {
      return res.sendStatus(200)
    }

    const pagamento = await paymentClient.get({ id: data.id })

    if (pagamento.status !== 'approved') {
      return res.sendStatus(200)
    }

    const paymentId = String(pagamento.id)

    const doacao = await prisma.doacao.findUnique({ where: { paymentId } })

    if (!doacao || doacao.status === 'pago') {
      return res.sendStatus(200)
    }

    await prisma.$transaction([
      prisma.doacao.update({
        where: { paymentId },
        data: { status: 'pago', pagoEm: new Date() },
      }),
      prisma.campanha.update({
        where: { id: doacao.campanhaId },
        data: { arrecadado: { increment: doacao.valor } },
      }),
    ])

    res.sendStatus(200)
  } catch (err) {
    next(err)
  }
}

// POST /api/doacoes/test-approve/:paymentId (só em development)
const testAprovar = async (req, res, next) => {
  if (process.env.NODE_ENV !== 'development') {
    return res.status(404).json({ error: 'Not found' })
  }

  try {
    const { paymentId } = req.params

    const doacao = await prisma.doacao.findUnique({ where: { paymentId } })
    if (!doacao) return res.status(404).json({ error: 'Doação não encontrada' })
    if (doacao.status === 'pago') return res.json({ message: 'Já estava paga' })

    await prisma.$transaction([
      prisma.doacao.update({
        where: { paymentId },
        data: { status: 'pago', pagoEm: new Date() },
      }),
      prisma.campanha.update({
        where: { id: doacao.campanhaId },
        data: { arrecadado: { increment: doacao.valor } },
      }),
    ])

    res.json({ message: 'Pagamento aprovado com sucesso (teste)', paymentId })
  } catch (err) {
    next(err)
  }
}

module.exports = { criarPix, verificarStatus, webhook, testAprovar }
