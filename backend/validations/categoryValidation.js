const { body } = require('express-validator');

exports.categoryRules = [body('name').trim().isLength({ min: 2 }).withMessage('Category name is required')];
