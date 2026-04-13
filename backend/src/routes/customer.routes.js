const express = require('express');
const router = express.Router();
const CustomerController = require('../controllers/CustomerController');
const authMiddleware = require('../middlewares/auth');

// Todas as rotas são protegidas
router.use(authMiddleware);

router.get('/', CustomerController.index);
router.get('/count', CustomerController.count);
router.get('/phone/:phone', CustomerController.findByPhone);
router.get('/:id', CustomerController.show);
router.post('/', CustomerController.store);
router.put('/:id', CustomerController.update);
router.delete('/:id', CustomerController.destroy);

module.exports = router;
