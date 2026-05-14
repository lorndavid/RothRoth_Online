const multer = require('multer');
const ApiError = require('../utils/ApiError');

const storage = multer.memoryStorage();
const fileFilter = (req, file, callback) => {
  if (file.mimetype.startsWith('image/')) return callback(null, true);
  return callback(new ApiError('Only image uploads are allowed', 400), false);
};

module.exports = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});
