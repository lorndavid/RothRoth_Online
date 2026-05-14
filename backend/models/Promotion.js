const mongoose = require('mongoose');
const toSlug = require('../utils/slug');

const promotionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    description: String,
    festivalName: String,
    badgeText: String,
    discountType: { type: String, enum: ['percentage', 'fixed'], default: 'percentage' },
    value: { type: Number, required: true, min: 0 },
    scope: { type: String, enum: ['all', 'category', 'products'], default: 'products' },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    products: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    startsAt: { type: Date, required: true },
    endsAt: { type: Date, required: true },
    active: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 }
  },
  { timestamps: true }
);

promotionSchema.pre('validate', function makeSlug(next) {
  if (!this.slug && this.title) {
    this.slug = `${toSlug(this.title)}-${Date.now().toString().slice(-5)}`;
  }
  if (!this.badgeText && this.value) {
    this.badgeText = this.discountType === 'percentage' ? `${this.value}% OFF` : `$${this.value} OFF`;
  }
  next();
});

promotionSchema.index({ active: 1, startsAt: 1, endsAt: 1 });

module.exports = mongoose.model('Promotion', promotionSchema);
