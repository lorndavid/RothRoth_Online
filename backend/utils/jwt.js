const jwt = require('jsonwebtoken');

function signToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET || 'dev-jwt-secret-change-me', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
}

function cookieOptions() {
  const days = Number(process.env.COOKIE_EXPIRES_DAYS || 7);
  return {
    expires: new Date(Date.now() + days * 24 * 60 * 60 * 1000),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax'
  };
}

function sendToken(user, statusCode, res) {
  const token = signToken(user._id);
  user.password = undefined;
  res.cookie('token', token, cookieOptions());
  res.status(statusCode).json({ success: true, user });
}

module.exports = { signToken, cookieOptions, sendToken };
