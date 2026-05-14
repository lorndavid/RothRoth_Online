const express = require('express');
const authController = require('../controllers/authController');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const {
  forgotPasswordRules,
  loginRules,
  registerRules,
  resetPasswordRules
} = require('../validations/authValidation');

const router = express.Router();

router.post('/register', registerRules, validate, authController.register);
router.post('/login', loginRules, validate, authController.login);
router.post('/logout', authController.logout);
router.get('/me', protect, authController.me);
router.get('/google', authController.googleStart);
router.get('/google/callback', authController.googleCallback);
router.post('/forgot-password', forgotPasswordRules, validate, authController.forgotPassword);
router.post('/reset-password/:token', resetPasswordRules, validate, authController.resetPassword);
router.get('/verify-email/:token', authController.verifyEmail);

module.exports = router;
