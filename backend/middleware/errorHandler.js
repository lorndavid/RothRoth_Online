module.exports = (error, req, res, next) => {
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern || error.keyValue || {})[0] || 'field';
    error.statusCode = 409;
    error.isOperational = true;
    error.message = `A product with this ${field} already exists.`;
  }

  if (error.name === 'ValidationError') {
    error.statusCode = 400;
    error.isOperational = true;
    error.message = Object.values(error.errors)
      .map((entry) => entry.message)
      .join(', ');
  }

  const statusCode = error.statusCode || 500;
  const payload = {
    success: false,
    message: error.isOperational ? error.message : 'Something went wrong'
  };

  if (process.env.NODE_ENV !== 'production') {
    payload.stack = error.stack;
    payload.detail = error.message;
  }

  res.status(statusCode).json(payload);
};
