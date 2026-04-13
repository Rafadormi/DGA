const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/OrderController');
const authMiddleware = require('../middlewares/auth');

// Todas as rotas são protegidas
router.use(authMiddleware);

router.get('/', OrderController.index);
router.get('/count', OrderController.count);
router.get('/today', OrderController.todayOrders);
router.get('/today/revenue', OrderController.todayRevenue);
router.get('/:id', OrderController.show);
router.post('/', OrderController.store);
router.patch('/:id/status', OrderController.updateStatus);

module.exports = router;
