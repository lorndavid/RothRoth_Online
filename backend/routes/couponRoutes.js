const express = require('express');
const couponController = require('../controllers/couponController');
const { authorize, protect } = require('../middleware/auth');

const router = express.Router();

router.post('/validate', couponController.validateCoupon);
router.get('/', protect, authorize('admin'), couponController.getCoupons);
router.post('/', protect, authorize('admin'), couponController.createCoupon);

module.exports = router;
