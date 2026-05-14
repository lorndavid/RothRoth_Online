const Promotion = require('../models/Promotion');

function asStringId(value) {
  if (!value) return '';
  if (value._id) return value._id.toString();
  return value.toString();
}

function nowIsWithinPromotion(promotion, now = new Date()) {
  return (
    promotion?.active !== false &&
    (!promotion.startsAt || new Date(promotion.startsAt) <= now) &&
    (!promotion.endsAt || new Date(promotion.endsAt) >= now)
  );
}

function promotionMatchesProduct(promotion, product) {
  if (!promotion || !product) return false;
  if (promotion.scope === 'all') return true;

  const productId = asStringId(product._id || product.id);
  const productCategory = asStringId(product.category);
  const productCategorySlug = product.categorySlug || product.category?.slug || '';

  if (promotion.scope === 'category') {
    return (
      asStringId(promotion.category) === productCategory ||
      promotion.category?.slug === productCategorySlug
    );
  }

  return (promotion.products || []).some((entry) => asStringId(entry) === productId);
}

function computePromotionPrice(price, promotion) {
  const basePrice = Number(price || 0);
  const value = Number(promotion?.value || 0);
  const discountAmount =
    promotion?.discountType === 'fixed'
      ? Math.min(value, basePrice)
      : Math.min(basePrice * (value / 100), basePrice);
  const salePrice = Math.max(basePrice - discountAmount, 0);

  return {
    salePrice: Number(salePrice.toFixed(2)),
    discountAmount: Number(discountAmount.toFixed(2)),
    discountPercent: basePrice ? Math.round((discountAmount / basePrice) * 100) : 0
  };
}

function promotionSnapshot(promotion, price) {
  if (!promotion) return null;
  const computed = computePromotionPrice(price, promotion);
  return {
    _id: promotion._id,
    title: promotion.title,
    festivalName: promotion.festivalName,
    badgeText:
      promotion.badgeText ||
      (promotion.discountType === 'percentage' ? `${promotion.value}% OFF` : `$${promotion.value} OFF`),
    discountType: promotion.discountType,
    value: Number(promotion.value || 0),
    startsAt: promotion.startsAt,
    endsAt: promotion.endsAt,
    salePrice: computed.salePrice,
    discountAmount: computed.discountAmount,
    discountPercent: computed.discountPercent
  };
}

function bestPromotionForProduct(product, promotions = [], now = new Date()) {
  return promotions
    .filter((promotion) => nowIsWithinPromotion(promotion, now) && promotionMatchesProduct(promotion, product))
    .map((promotion) => ({
      promotion,
      computed: computePromotionPrice(product.price, promotion)
    }))
    .sort((a, b) => b.computed.discountAmount - a.computed.discountAmount)[0]?.promotion || null;
}

function decorateProduct(product, promotions = [], now = new Date()) {
  const plain = product?.toObject ? product.toObject({ virtuals: true }) : { ...product };
  const promotion = bestPromotionForProduct(plain, promotions, now);
  const snapshot = promotionSnapshot(promotion, plain.price);

  if (!snapshot) {
    return {
      ...plain,
      originalPrice: Number(plain.price || 0),
      salePrice: Number(plain.price || 0),
      hasPromotion: false,
      promotion: null
    };
  }

  return {
    ...plain,
    originalPrice: Number(plain.price || 0),
    salePrice: snapshot.salePrice,
    discountAmount: snapshot.discountAmount,
    discountPercent: snapshot.discountPercent,
    hasPromotion: true,
    promotion: snapshot
  };
}

async function getActivePromotions(now = new Date()) {
  return Promotion.find({
    active: true,
    startsAt: { $lte: now },
    endsAt: { $gte: now }
  })
    .populate('category')
    .populate('products', 'name slug image price')
    .sort({ sortOrder: 1, value: -1, createdAt: -1 });
}

module.exports = {
  bestPromotionForProduct,
  computePromotionPrice,
  decorateProduct,
  getActivePromotions,
  promotionSnapshot
};
