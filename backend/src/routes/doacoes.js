const express = require('express')
const router = express.Router()
const { criarPix, verificarStatus, webhook, testAprovar } = require('../controllers/doacaoController')

// Webhook do Mercado Pago (sem auth)
router.post('/webhook', webhook)

// Criar doação (gerar Pix)
router.post('/', criarPix)

// Verificar status de pagamento
router.get('/status/:paymentId', verificarStatus)

// Simular aprovação (só em development)
router.post('/test-approve/:paymentId', testAprovar)

module.exports = router
