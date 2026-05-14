const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { decorateProduct, getActivePromotions } = require('../services/promotionService');

async function getUserCart(userId) {
  let cart = await Cart.findOne({ user: userId }).populate('items.product');
  if (!cart) cart = await Cart.create({ user: userId, items: [] });
  return cart;
}

async function decoratedCart(cart) {
  const promotions = await getActivePromotions();
  const plain = cart.toObject();
  plain.items = plain.items.map((item) => ({
    ...item,
    product: item.product ? decorateProduct(item.product, promotions) : item.product
  }));
  return plain;
}

exports.getCart = asyncHandler(async (req, res) => {
  const cart = await getUserCart(req.user._id);
  res.json({ success: true, cart: await decoratedCart(cart) });
});

exports.addToCart = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.body.productId);
  if (!product) throw new ApiError('Product not found', 404);

  const cart = await getUserCart(req.user._id);
  const existing = cart.items.find((item) => item.product._id.toString() === product._id.toString());
  if (existing) existing.quantity += Number(req.body.quantity || 1);
  else cart.items.push({ product: product._id, quantity: Number(req.body.quantity || 1) });

  await cart.save();
  await cart.populate('items.product');
  res.json({ success: true, cart: await decoratedCart(cart) });
});

exports.updateCartItem = asyncHandler(async (req, res) => {
  const cart = await getUserCart(req.user._id);
  const item = cart.items.find((entry) => entry.product._id.toString() === req.params.productId);
  if (!item) throw new ApiError('Cart item not found', 404);
  item.quantity = Math.max(1, Number(req.body.quantity || 1));
  await cart.save();
  await cart.populate('items.product');
  res.json({ success: true, cart: await decoratedCart(cart) });
});

exports.removeCartItem = asyncHandler(async (req, res) => {
  const cart = await getUserCart(req.user._id);
  cart.items = cart.items.filter((item) => item.product._id.toString() !== req.params.productId);
  await cart.save();
  await cart.populate('items.product');
  res.json({ success: true, cart: await decoratedCart(cart) });
});

exports.clearCart = asyncHandler(async (req, res) => {
  const cart = await getUserCart(req.user._id);
  cart.items = [];
  await cart.save();
  res.json({ success: true, cart: await decoratedCart(cart) });
});
