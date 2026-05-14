const express = require('express');
const uploadController = require('../controllers/uploadController');
const upload = require('../middleware/upload');
const { authorize, protect } = require('../middleware/auth');

const router = express.Router();

router.post('/image', protect, authorize('admin'), upload.single('image'), uploadController.uploadImage);
router.post('/profile-image', protect, upload.single('image'), uploadController.uploadImage);

module.exports = router;
