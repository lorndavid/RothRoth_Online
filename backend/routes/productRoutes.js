const express = require('express');
const productController = require('../controllers/productController');
const validate = require('../middleware/validate');
const { authorize, protect } = require('../middleware/auth');
const { productRules } = require('../validations/productValidation');

const router = express.Router();

router.get('/', productController.getProducts);
router.get('/admin/all', protect, authorize('admin'), productController.getAdminProducts);
router.get('/:idOrSlug', productController.getProduct);
router.post('/', protect, authorize('admin'), productRules, validate, productController.createProduct);
router.patch('/:id', protect, authorize('admin'), productController.updateProduct);
router.delete('/:id', protect, authorize('admin'), productController.deleteProduct);

module.exports = router;
