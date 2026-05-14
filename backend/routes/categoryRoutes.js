const express = require('express');
const categoryController = require('../controllers/categoryController');
const validate = require('../middleware/validate');
const { authorize, protect } = require('../middleware/auth');
const { categoryRules } = require('../validations/categoryValidation');

const router = express.Router();

router.get('/', categoryController.getCategories);
router.post('/', protect, authorize('admin'), categoryRules, validate, categoryController.createCategory);
router.patch('/:id', protect, authorize('admin'), categoryController.updateCategory);
router.delete('/:id', protect, authorize('admin'), categoryController.deleteCategory);

module.exports = router;
