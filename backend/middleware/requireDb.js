const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');

module.exports = (req, res, next) => {
  if (req.path === '/auth/logout') return next();
  if (mongoose.connection.readyState !== 1) {
    return next(new ApiError('Database is not connected. Configure MONGO_URI for API data routes.', 503));
  }
  return next();
};
