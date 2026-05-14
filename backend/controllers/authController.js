const crypto = require('crypto');
const passport = require('passport');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { cookieOptions, sendToken, signToken } = require('../utils/jwt');
const { sendEmail } = require('../services/emailService');
const User = require('../models/User');

exports.register = asyncHandler(async (req, res) => {
  const existing = await User.findOne({ email: req.body.email });
  if (existing) throw new ApiError('Email is already registered', 409);

  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password
  });

  const verificationToken = user.createEmailVerificationToken();
  await user.save({ validateBeforeSave: false });

  await sendEmail({
    to: user.email,
    subject: 'Verify your Glow & Purity account',
    html: `<p>Welcome to Glow & Purity. Verify your email with this link:</p><p>${process.env.CLIENT_URL}/verify-email/${verificationToken}</p>`
  });

  sendToken(user, 201, res);
});

exports.login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select('+password');
  if (!user || !(await user.comparePassword(req.body.password))) {
    throw new ApiError('Invalid email or password', 401);
  }

  sendToken(user, 200, res);
});

exports.me = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user });
});

exports.logout = (req, res) => {
  res.clearCookie('token', cookieOptions());
  req.logout?.(() => {});
  res.json({ success: true, message: 'Logged out' });
};

exports.googleStart = (req, res, next) => {
  if (req.query.redirect?.startsWith('/')) {
    req.session.oauthRedirect = req.query.redirect;
  }
  passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next);
};

exports.googleCallback = [
  passport.authenticate('google', { failureRedirect: `${process.env.CLIENT_URL}/login` }),
  (req, res) => {
    const redirectPath = req.session.oauthRedirect || '/profile';
    req.session.oauthRedirect = undefined;
    res.cookie('token', signToken(req.user._id), cookieOptions());
    res.redirect(`${process.env.CLIENT_URL}${redirectPath}`);
  }
];

exports.forgotPassword = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) throw new ApiError('No user found with that email', 404);

  const resetToken = user.createPasswordResetToken();
  await user.save({ validateBeforeSave: false });

  await sendEmail({
    to: user.email,
    subject: 'Reset your Glow & Purity password',
    html: `<p>Reset your password within 10 minutes:</p><p>${process.env.CLIENT_URL}/reset-password/${resetToken}</p>`
  });

  res.json({ success: true, message: 'Password reset email sent' });
});

exports.resetPassword = asyncHandler(async (req, res) => {
  const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');
  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() }
  });

  if (!user) throw new ApiError('Password reset token is invalid or expired', 400);

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  user.passwordChangedAt = Date.now();
  await user.save();

  sendToken(user, 200, res);
});

exports.verifyEmail = asyncHandler(async (req, res) => {
  const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');
  const user = await User.findOne({ emailVerificationToken: hashedToken });
  if (!user) throw new ApiError('Email verification token is invalid', 400);

  user.emailVerified = true;
  user.emailVerificationToken = undefined;
  await user.save({ validateBeforeSave: false });

  res.json({ success: true, message: 'Email verified' });
});
