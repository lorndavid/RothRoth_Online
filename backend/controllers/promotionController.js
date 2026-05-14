const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const Promotion = require('../models/Promotion');
const { logAudit } = require('../services/auditService');

const CAMBODIA_FESTIVALS = [
  { name: 'Khmer New Year', month: 4, day: 14, durationDays: 3 },
  { name: 'Pchum Ben', month: 10, day: 1, durationDays: 3 },
  { name: 'Water Festival', month: 11, day: 14, durationDays: 3 },
  { name: 'Independence Day', month: 11, day: 9, durationDays: 1 },
  { name: 'King Norodom Sihamoni Birthday', month: 5, day: 14, durationDays: 1 }
];

function normalizePromotionPayload(body) {
  const payload = { ...body };
  payload.value = Number(payload.value || 0);
  payload.sortOrder = Number(payload.sortOrder || 0);
  payload.products = Array.isArray(payload.products) ? payload.products.filter(Boolean) : [];
  payload.category = payload.category || undefined;

  if (payload.scope === 'products' && !payload.products.length) {
    throw new ApiError('Select at least one product for a product promotion.', 400);
  }
  if (payload.scope === 'category' && !payload.category) {
    throw new ApiError('Select a category for a category promotion.', 400);
  }
  if (!payload.startsAt || !payload.endsAt) {
    throw new ApiError('Promotion start and end dates are required.', 400);
  }
  if (new Date(payload.endsAt) < new Date(payload.startsAt)) {
    throw new ApiError('Promotion end date must be after the start date.', 400);
  }

  if (payload.scope !== 'category') delete payload.category;
  if (payload.scope !== 'products') payload.products = [];

  return payload;
}

exports.getFestivalTemplates = asyncHandler(async (req, res) => {
  const year = Number(req.query.year || new Date().getFullYear());
  const festivals = CAMBODIA_FESTIVALS.map((festival) => {
    const startsAt = new Date(Date.UTC(year, festival.month - 1, festival.day, 0, 0, 0));
    const endsAt = new Date(startsAt);
    endsAt.setUTCDate(startsAt.getUTCDate() + festival.durationDays);
    endsAt.setUTCHours(23, 59, 59, 999);

    return {
      ...festival,
      startsAt,
      endsAt
    };
  });

  res.json({ success: true, festivals });
});

exports.getPromotions = asyncHandler(async (req, res) => {
  const query = req.query.active === 'true' ? { active: true } : {};
  const promotions = await Promotion.find(query)
    .populate('category')
    .populate('products', 'name slug image price')
    .sort({ startsAt: -1, createdAt: -1 });
  res.json({ success: true, promotions });
});

exports.createPromotion = asyncHandler(async (req, res) => {
  const payload = normalizePromotionPayload(req.body);
  const promotion = await Promotion.create(payload);
  await promotion.populate('category');
  await promotion.populate('products', 'name slug image price');

  await logAudit({
    actor: req.user,
    action: 'promotion.create',
    entityType: 'promotion',
    entityId: promotion._id,
    entityLabel: promotion.title,
    metadata: { scope: promotion.scope, value: promotion.value, discountType: promotion.discountType }
  });

  res.status(201).json({ success: true, promotion });
});

exports.updatePromotion = asyncHandler(async (req, res) => {
  const payload = normalizePromotionPayload(req.body);
  const promotion = await Promotion.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true
  })
    .populate('category')
    .populate('products', 'name slug image price');

  if (!promotion) throw new ApiError('Promotion not found', 404);

  await logAudit({
    actor: req.user,
    action: 'promotion.update',
    entityType: 'promotion',
    entityId: promotion._id,
    entityLabel: promotion.title,
    metadata: { scope: promotion.scope, value: promotion.value, active: promotion.active }
  });

  res.json({ success: true, promotion });
});

exports.deletePromotion = asyncHandler(async (req, res) => {
  const promotion = await Promotion.findByIdAndDelete(req.params.id);
  if (!promotion) throw new ApiError('Promotion not found', 404);

  await logAudit({
    actor: req.user,
    action: 'promotion.delete',
    entityType: 'promotion',
    entityId: promotion._id,
    entityLabel: promotion.title
  });

  res.json({ success: true });
});
