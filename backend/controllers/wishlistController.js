const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const Product = require('../models/Product');
const Wishlist = require('../models/Wishlist');

async function getWishlist(userId) {
  let wishlist = await Wishlist.findOne({ user: userId }).populate('products');
  if (!wishlist) wishlist = await Wishlist.create({ user: userId, products: [] });
  return wishlist;
}

exports.getWishlist = asyncHandler(async (req, res) => {
  const wishlist = await getWishlist(req.user._id);
  res.json({ success: true, wishlist });
});

exports.toggleWishlist = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.body.productId);
  if (!product) throw new ApiError('Product not found', 404);

  const wishlist = await getWishlist(req.user._id);
  const exists = wishlist.products.some((item) => item._id.toString() === product._id.toString());
  wishlist.products = exists
    ? wishlist.products.filter((item) => item._id.toString() !== product._id.toString())
    : [...wishlist.products.map((item) => item._id), product._id];

  await wishlist.save();
  await wishlist.populate('products');
  res.json({ success: true, wishlist });
});
