const express = require('express');
const orderController = require('../controllers/orderController');
const validate = require('../middleware/validate');
const { authorize, protect } = require('../middleware/auth');
const { orderRules } = require('../validations/orderValidation');

const router = express.Router();

router.use(protect);
router.post('/', orderRules, validate, orderController.createOrder);
router.get('/mine', orderController.getMyOrders);
router.get('/report', authorize('admin'), orderController.getOrderReport);
router.post('/:id/khqr', orderController.attachKhqr);
router.get('/:id/check-khqr', orderController.checkKhqrPayment);
router.post('/:id/check-khqr', orderController.checkKhqrPayment);
router.post('/:id/mark-paid', authorize('admin'), orderController.markKhqrPaid);
router.get('/', authorize('admin'), orderController.getOrders);
router.patch('/:id/status', authorize('admin'), orderController.updateOrderStatus);
router.delete('/:id', authorize('admin'), orderController.deletePendingOrder);

module.exports = router;
