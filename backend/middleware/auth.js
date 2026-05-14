const jwt = require('jsonwebtoken');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const User = require('../models/User');

exports.protect = asyncHandler(async (req, res, next) => {
  const token =
    req.cookies?.token ||
    (req.headers.authorization?.startsWith('Bearer ') && req.headers.authorization.split(' ')[1]);

  if (!token) throw new ApiError('Authentication required', 401);

  const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev-jwt-secret-change-me');
  const user = await User.findById(decoded.id).select('+passwordChangedAt');
  if (!user) throw new ApiError('User no longer exists', 401);

  req.user = user;
  next();
});

exports.authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) throw new ApiError('Admin role required for this resource', 403);
  next();
};
