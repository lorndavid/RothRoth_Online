const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const User = require('../models/User');
const Order = require('../models/Order');
const Wishlist = require('../models/Wishlist');
const { logAudit } = require('../services/auditService');

exports.updateMe = asyncHandler(async (req, res) => {
  const allowed = ['name', 'phone', 'avatar', 'telegram'];
  const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  if (updates.telegram) {
    updates.telegram = {
      username: String(updates.telegram.username || '').replace(/^@/, '').trim(),
      link: String(updates.telegram.link || '').trim(),
      chatId: String(updates.telegram.chatId || '').trim()
    };
  }
  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
  res.json({ success: true, user });
});

exports.addAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  user.addresses.push(req.body);
  await user.save({ validateBeforeSave: false });
  res.status(201).json({ success: true, addresses: user.addresses });
});

exports.deleteAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const address = user.addresses.id(req.params.addressId);
  if (!address) throw new ApiError('Address not found', 404);
  address.deleteOne();
  await user.save({ validateBeforeSave: false });
  res.json({ success: true, addresses: user.addresses });
});

exports.getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().sort('-createdAt');
  const withCounts = await Promise.all(
    users.map(async (user) => ({
      ...user.toObject(),
      ordersCount: await Order.countDocuments({ user: user._id }),
      wishlistCount: (await Wishlist.findOne({ user: user._id }))?.products?.length || 0
    }))
  );
  res.json({ success: true, users: withCounts });
});

exports.updateUserRole = asyncHandler(async (req, res) => {
  const current = await User.findById(req.params.id);
  const user = await User.findByIdAndUpdate(req.params.id, { role: req.body.role }, { new: true });
  if (!user) throw new ApiError('User not found', 404);
  await logAudit({
    actor: req.user,
    action: 'user.role',
    entityType: 'user',
    entityId: user._id,
    entityLabel: user.email,
    metadata: { previousRole: current?.role, nextRole: user.role }
  });
  res.json({ success: true, user });
});
