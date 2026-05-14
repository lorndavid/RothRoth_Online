const express = require('express');
const adminController = require('../controllers/adminController');
const { authorize, protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect, authorize('admin'));
router.get('/stats', adminController.getDashboardStats);
router.get('/overview', adminController.getDashboardStats);
router.get('/logs', adminController.getAuditLogs);
router.patch('/products/:id/stock', adminController.adjustStock);

module.exports = router;
