const express = require('express');
const promotionController = require('../controllers/promotionController');
const { authorize, protect } = require('../middleware/auth');

const router = express.Router();

router.get('/festivals/cambodia', promotionController.getFestivalTemplates);
router.get('/', protect, authorize('admin'), promotionController.getPromotions);
router.post('/', protect, authorize('admin'), promotionController.createPromotion);
router.patch('/:id', protect, authorize('admin'), promotionController.updatePromotion);
router.delete('/:id', protect, authorize('admin'), promotionController.deletePromotion);

module.exports = router;
