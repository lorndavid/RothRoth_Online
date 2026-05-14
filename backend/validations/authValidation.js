const { body } = require('express-validator');

exports.registerRules = [
  body('name').trim().isLength({ min: 2 }).withMessage('Name is required'),
  body('email').isEmail().withMessage('A valid email is required').normalizeEmail(),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters')
    .matches(/[A-Z]/)
    .withMessage('Password must include an uppercase letter')
];

exports.loginRules = [
  body('email').isEmail().withMessage('A valid email is required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required')
];

exports.forgotPasswordRules = [body('email').isEmail().withMessage('A valid email is required').normalizeEmail()];

exports.resetPasswordRules = [
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
];
