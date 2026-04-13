const express = require('express');
const router = express.Router();
const InventoryController = require('../controllers/InventoryController');
const authMiddleware = require('../middlewares/auth');

// Todas as rotas são protegidas
router.use(authMiddleware);

router.get('/venda', InventoryController.getEstoqueVenda);
router.get('/venda/low-stock', InventoryController.getLowStock);
router.get('/casco', InventoryController.getEstoqueCasco);
router.get('/resumo', InventoryController.getResumoEstoque);
router.put('/venda/:produto_id', InventoryController.updateEstoqueVenda);
router.put('/casco/:tipo_casco/:localizacao', InventoryController.updateEstoqueCasco);

module.exports = router;
