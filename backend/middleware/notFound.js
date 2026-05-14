const ApiError = require('../utils/ApiError');

module.exports = (req, res, next) => {
  next(new ApiError(`Route not found: ${req.originalUrl}`, 404));
};
