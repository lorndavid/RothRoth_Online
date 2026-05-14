const { body } = require('express-validator');

exports.orderRules = [
  body('items').isArray({ min: 1 }).withMessage('Order must include at least one item'),
  body('shippingAddress.fullName').notEmpty().withMessage('Shipping full name is required'),
  body('shippingAddress.phone').notEmpty().withMessage('Shipping phone is required'),
  body('shippingAddress.deliveryMode').optional().isIn(['duc', 'outside']).withMessage('Invalid delivery mode'),
  body('payment.method').optional().equals('khqr-bakong').withMessage('KHQR Bakong is the only payment method')
];
