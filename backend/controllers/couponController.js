const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const Coupon = require('../models/Coupon');

exports.getCoupons = asyncHandler(async (req, res) => {
  const coupons = await Coupon.find().sort('-createdAt');
  res.json({ success: true, coupons });
});

exports.createCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.create(req.body);
  res.status(201).json({ success: true, coupon });
});

exports.validateCoupon = asyncHandler(async (req, res) => {
  const coupon = await Coupon.findOne({ code: req.body.code?.toUpperCase(), active: true });
  if (!coupon) throw new ApiError('Coupon is invalid', 404);
  if (coupon.expiresAt && coupon.expiresAt < new Date()) throw new ApiError('Coupon has expired', 400);
  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) throw new ApiError('Coupon usage limit reached', 400);
  if (Number(req.body.subtotal || 0) < coupon.minOrderAmount) throw new ApiError('Order does not meet coupon minimum', 400);

  const subtotal = Number(req.body.subtotal || 0);
  let discount = coupon.type === 'percentage' ? subtotal * (coupon.value / 100) : coupon.value;
  if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
  res.json({ success: true, coupon, discount });
});
