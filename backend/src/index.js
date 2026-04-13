const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

require('./config/database');
require('./config/redis');

const app = express();

// ============================================
// SEGURANÇA - Padrão Amaromodus
// ============================================

// Headers de segurança (Helmet)
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      connectSrc: ["'self'", process.env.FRONTEND_URL || 'http://localhost:3000'],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https://i.ibb.co"],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  },
}));

// CORS restrito
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000', 'http://localhost:5173'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

// Rate limiting por IP - evita abuso
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 100,            // máx 100 requisições por minuto por IP
  message: { error: 'Muitas requisições. Aguarde.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

// Rate limiting mais restritivo para login
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5,                   // máx 5 tentativas de login por 15 min
  message: { error: 'Muitas tentativas de login. Aguarde 15 minutos.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/auth/login', loginLimiter);

// Middlewares
app.use(express.json({ limit: '10mb' })); // Limita tamanho do payload
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ============================================
// Rotas
// ============================================

// Rota de Health Check (pública)
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Rotas da API (protegidas por auth nas routes)
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/clientes', require('./routes/customer.routes'));
app.use('/api/pedidos', require('./routes/order.routes'));
app.use('/api/estoque', require('./routes/inventory.routes'));
app.use('/api/atendimento', require('./routes/attendance.routes'));

// ============================================
// Tratamento de erros
// ============================================

app.use((err, req, res, next) => {
  // NUNCA expor erros internos ao cliente
  console.error('[security] erro não tratado:', err.message);
  
  res.status(500).json({ 
    error: 'Erro interno do servidor' 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

// Porta do servidor
const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor DANIELLE CRM rodando na porta ${PORT}`);
    console.log(`📋 Health check: http://localhost:${PORT}/health`);
    console.log(`🔌 API: http://localhost:${PORT}/api`);
    console.log(`🔒 Segurança: Helmet + Rate Limit + CORS ativo`);
  });
}

module.exports = app;
