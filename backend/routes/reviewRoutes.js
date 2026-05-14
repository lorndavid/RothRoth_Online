const express = require('express');
const reviewController = require('../controllers/reviewController');
const { authorize, protect } = require('../middleware/auth');

const router = express.Router();

router.get('/product/:productId', reviewController.getProductReviews);
router.post('/', protect, reviewController.createReview);
router.get('/', protect, authorize('admin'), reviewController.getReviews);
router.patch('/:id/status', protect, authorize('admin'), reviewController.updateReviewStatus);
router.delete('/:id', protect, authorize('admin'), reviewController.deleteReview);

module.exports = router;
