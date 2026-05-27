const express = require('express')
const cors = require('cors')
const path = require('path')

const setupSwagger = require('./swagger')
const authRoutes = require('./routes/auth')
const ongRoutes = require('./routes/ongs')
const campanhaRoutes = require('./routes/campanhas')
const userRoutes = require('./routes/users')
const relatorioRoutes = require('./routes/relatorios')
const doacaoRoutes = require('./routes/doacoes')
const errorHandler = require('./middlewares/errorHandler')

const app = express()

app.use(cors({
  origin: [
    'http://localhost',
    'http://localhost:5173',
    'http://192.168.15.183:5173',
    'http://app.solidarizabs'
  ],
  credentials: true,
}))

app.options('*', cors())

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Serve arquivos de upload (fotos de ONGs)
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')))

// Rotas
app.use('/api/auth', authRoutes)
app.use('/api/ongs', ongRoutes)
app.use('/api/campaigns', campanhaRoutes)
app.use('/api/users', userRoutes)
app.use('/api/reports', relatorioRoutes)
app.use('/api/doacoes', doacaoRoutes)

// Swagger
setupSwagger(app)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use(errorHandler)

module.exports = app
