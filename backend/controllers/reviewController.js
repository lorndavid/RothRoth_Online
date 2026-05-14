const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const Product = require('../models/Product');
const Review = require('../models/Review');

async function refreshProductRating(productId) {
  const result = await Review.aggregate([
    { $match: { product: productId, status: 'approved' } },
    { $group: { _id: '$product', rating: { $avg: '$rating' }, reviews: { $sum: 1 } } }
  ]);

  await Product.findByIdAndUpdate(productId, {
    rating: result[0]?.rating || 0,
    reviews: result[0]?.reviews || 0
  });
}

exports.createReview = asyncHandler(async (req, res) => {
  const review = await Review.create({
    user: req.user._id,
    product: req.body.product,
    rating: req.body.rating,
    title: req.body.title,
    comment: req.body.comment
  });
  res.status(201).json({ success: true, review });
});

exports.getProductReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId, status: 'approved' })
    .populate('user', 'name avatar')
    .sort('-createdAt');
  res.json({ success: true, reviews });
});

exports.getReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find().populate('user', 'name email').populate('product', 'name').sort('-createdAt');
  res.json({ success: true, reviews });
});

exports.updateReviewStatus = asyncHandler(async (req, res) => {
  const review = await Review.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!review) throw new ApiError('Review not found', 404);
  await refreshProductRating(review.product);
  res.json({ success: true, review });
});

exports.deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findByIdAndDelete(req.params.id);
  if (!review) throw new ApiError('Review not found', 404);
  await refreshProductRating(review.product);
  res.json({ success: true, message: 'Review deleted' });
});
