const express = require('express');
const userController = require('../controllers/userController');
const { authorize, protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.patch('/me', userController.updateMe);
router.post('/me/addresses', userController.addAddress);
router.delete('/me/addresses/:addressId', userController.deleteAddress);
router.get('/', authorize('admin'), userController.getUsers);
router.patch('/:id/role', authorize('admin'), userController.updateUserRole);

module.exports = router;
