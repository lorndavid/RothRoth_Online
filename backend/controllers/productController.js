const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const Category = require('../models/Category');
const Product = require('../models/Product');
const { logAudit } = require('../services/auditService');
const { decorateProduct, getActivePromotions } = require('../services/promotionService');
const toSlug = require('../utils/slug');

function cleanText(value) {
  return String(value || '').trim();
}

function escapeRegex(value) {
  return cleanText(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function uniqueProductSlug(name, excludeId) {
  const baseSlug = toSlug(name) || `product-${Date.now()}`;
  let slug = baseSlug;
  let suffix = 2;

  while (
    await Product.exists({
      slug,
      ...(excludeId ? { _id: { $ne: excludeId } } : {})
    })
  ) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  return slug;
}

async function resolveProductPayload(body, existingProductId) {
  const payload = { ...body };

  if (payload.category) {
    const category = mongoose.Types.ObjectId.isValid(payload.category)
      ? await Category.findById(payload.category)
      : await Category.findOne({ slug: payload.category });
    if (!category) throw new ApiError('Category not found', 404);
    payload.category = category._id;
    payload.categorySlug = category.slug;
  }

  if (payload.name) {
    payload.name = cleanText(payload.name);
    payload.slug = await uniqueProductSlug(payload.name, existingProductId);
  }

  if (Object.prototype.hasOwnProperty.call(payload, 'sku')) {
    payload.sku = cleanText(payload.sku) || undefined;
  }

  if (payload.image && !payload.images?.length) {
    payload.images = [{ url: payload.image, alt: payload.name }];
  }

  if (payload.images?.length && !payload.gallery?.length) {
    payload.gallery = payload.images.map((image) => image.url).filter(Boolean);
  }

  if (payload.oldPrice === '') payload.oldPrice = null;
  if (payload.oldPrice === undefined) delete payload.oldPrice;
  if (typeof payload.ingredients === 'string') {
    payload.ingredients = payload.ingredients
      .split(',')
      .map((ingredient) => ingredient.trim())
      .filter(Boolean);
  }

  return payload;
}

async function productList(queryParams, includeArchived = false) {
  const query = includeArchived ? {} : { status: 'active' };

  if (includeArchived && queryParams.status && ['draft', 'active', 'archived'].includes(queryParams.status)) {
    query.status = queryParams.status;
  }
  if (queryParams.category) query.categorySlug = queryParams.category;
  if (queryParams.search) {
    const search = escapeRegex(queryParams.search);
    query.$or = [
      { name: new RegExp(search, 'i') },
      { description: new RegExp(search, 'i') },
      { sku: new RegExp(search, 'i') }
    ];
  }
  if (queryParams.bestSeller) query.isBestSeller = true;
  if (queryParams.newArrival) query.isNewArrival = true;

  const page = Number(queryParams.page || 1);
  const limit = Math.min(Number(queryParams.limit || 24), 100);
  const skip = (page - 1) * limit;
  const sort = queryParams.sort || '-createdAt';

  const [products, total, promotions] = await Promise.all([
    Product.find(query).populate('category').sort(sort).skip(skip).limit(limit),
    Product.countDocuments(query),
    getActivePromotions()
  ]);

  return {
    products: products.map((product) => decorateProduct(product, promotions)),
    pagination: { page, limit, total, pages: Math.ceil(total / limit) }
  };
}

exports.getProducts = asyncHandler(async (req, res) => {
  const { products, pagination } = await productList(req.query);

  res.json({
    success: true,
    products,
    pagination
  });
});

exports.getAdminProducts = asyncHandler(async (req, res) => {
  const { products, pagination } = await productList(req.query, true);
  res.json({ success: true, products, pagination });
});

exports.getProduct = asyncHandler(async (req, res) => {
  const filter = mongoose.Types.ObjectId.isValid(req.params.idOrSlug)
    ? { _id: req.params.idOrSlug }
    : { slug: req.params.idOrSlug };
  const product = await Product.findOne(filter).populate('category');
  if (!product) throw new ApiError('Product not found', 404);
  const promotions = await getActivePromotions();
  res.json({ success: true, product: decorateProduct(product, promotions) });
});

exports.createProduct = asyncHandler(async (req, res) => {
  const payload = await resolveProductPayload(req.body);
  const product = await Product.create(payload);
  await product.populate('category');
  await logAudit({
    actor: req.user,
    action: 'product.create',
    entityType: 'product',
    entityId: product._id,
    entityLabel: product.name,
    metadata: { stock: product.stock, category: product.categorySlug, price: product.price }
  });
  res.status(201).json({ success: true, product });
});

exports.updateProduct = asyncHandler(async (req, res) => {
  const current = await Product.findById(req.params.id);
  if (!current) throw new ApiError('Product not found', 404);
  const previousStock = current.stock;
  const previousPrice = current.price;
  const payload = await resolveProductPayload(req.body, current._id);

  Object.entries(payload).forEach(([key, value]) => {
    current.set(key, value);
  });

  await current.save();
  await current.populate('category');
  await logAudit({
    actor: req.user,
    action: 'product.update',
    entityType: 'product',
    entityId: current._id,
    entityLabel: current.name,
    metadata: {
      previousStock,
      nextStock: current.stock,
      previousPrice,
      nextPrice: current.price
    }
  });
  res.json({ success: true, product: current });
});

exports.deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, { status: 'archived' }, { new: true });
  if (!product) throw new ApiError('Product not found', 404);
  await logAudit({
    actor: req.user,
    action: 'product.archive',
    entityType: 'product',
    entityId: product._id,
    entityLabel: product.name
  });
  res.json({ success: true, product });
});
