const mongoose = require('mongoose');
const toSlug = require('../utils/slug');

const imageSchema = new mongoose.Schema(
  {
    url: String,
    publicId: String,
    alt: String
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    short: { type: String, maxlength: 220 },
    description: { type: String, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    categorySlug: { type: String, index: true },
    price: { type: Number, required: true, min: 0 },
    oldPrice: { type: Number, default: null },
    stock: { type: Number, default: 0, min: 0 },
    sku: { type: String, unique: true, sparse: true },
    badge: String,
    ingredients: [String],
    images: [imageSchema],
    image: String,
    gallery: [String],
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    isBestSeller: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'active', 'archived'], default: 'active' },
    metaTitle: String,
    metaDescription: String
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

productSchema.pre('validate', function makeSlug(next) {
  if (!this.slug && this.name) this.slug = toSlug(this.name);
  if (!this.image && this.images?.[0]?.url) this.image = this.images[0].url;
  if (!this.gallery?.length && this.images?.length) this.gallery = this.images.map((image) => image.url);
  next();
});

module.exports = mongoose.model('Product', productSchema);
