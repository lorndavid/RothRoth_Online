const asyncHandler = require('../utils/asyncHandler');
const { uploadBuffer } = require('../services/cloudinaryService');

exports.uploadImage = asyncHandler(async (req, res) => {
  const result = await uploadBuffer(req.file.buffer, req.body.folder || 'glow-purity');
  res.status(201).json({ success: true, image: result });
});
