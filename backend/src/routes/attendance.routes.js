const express = require('express');
const router = express.Router();
const AttendanceController = require('../controllers/AttendanceController');
const authMiddleware = require('../middlewares/auth');

// Todas as rotas são protegidas
router.use(authMiddleware);

router.get('/fila', AttendanceController.getFila);
router.get('/waiting', AttendanceController.getWaitingMessages);
router.get('/metrics', AttendanceController.getMetrics);
router.post('/:messageId/assume', AttendanceController.assumeMessage);
router.post('/:messageId/finish', AttendanceController.finishMessage);

module.exports = router;
