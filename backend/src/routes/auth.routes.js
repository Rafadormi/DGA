const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');
const authMiddleware = require('../middlewares/auth');

// Rotas públicas
router.post('/login', AuthController.login);
router.post('/refresh', AuthController.refresh);

// Rotas protegidas
router.get('/me', authMiddleware, AuthController.me);

module.exports = router;
