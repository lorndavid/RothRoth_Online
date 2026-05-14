const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const Category = require('../models/Category');
const Product = require('../models/Product');
const toSlug = require('../utils/slug');

function cleanText(value) {
  return String(value || '').trim();
}

async function uniqueCategorySlug(name, excludeId) {
  const baseSlug = toSlug(name) || `category-${Date.now()}`;
  let slug = baseSlug;
  let suffix = 2;

  while (
    await Category.exists({
      slug,
      ...(excludeId ? { _id: { $ne: excludeId } } : {})
    })
  ) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  return slug;
}

async function categoryPayload(body, existingCategoryId) {
  const payload = { ...body };

  if (payload.name) {
    payload.name = cleanText(payload.name);
    payload.slug = await uniqueCategorySlug(payload.name, existingCategoryId);
  }

  if (payload.imageUrl) {
    payload.image = {
      url: cleanText(payload.imageUrl),
      publicId: payload.image?.publicId
    };
    delete payload.imageUrl;
  }

  if (Object.prototype.hasOwnProperty.call(payload, 'sortOrder')) {
    payload.sortOrder = Number(payload.sortOrder || 0);
  }
  if (Object.prototype.hasOwnProperty.call(payload, 'isFeatured')) {
    payload.isFeatured = Boolean(payload.isFeatured);
  }
  return payload;
}

exports.getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort('sortOrder name');
  res.json({ success: true, categories });
});

exports.createCategory = asyncHandler(async (req, res) => {
  const category = await Category.create(await categoryPayload(req.body));
  res.status(201).json({ success: true, category });
});

exports.updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, await categoryPayload(req.body, req.params.id), {
    new: true,
    runValidators: true
  });
  if (!category) throw new ApiError('Category not found', 404);
  res.json({ success: true, category });
});

exports.deleteCategory = asyncHandler(async (req, res) => {
  const productsInCategory = await Product.countDocuments({ category: req.params.id, status: { $ne: 'archived' } });
  if (productsInCategory > 0) {
    throw new ApiError('Move or archive products in this category before deleting it.', 400);
  }

  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) throw new ApiError('Category not found', 404);
  res.json({ success: true, message: 'Category deleted' });
});
