const mongoose = require('mongoose');
const toSlug = require('../utils/slug');

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    description: String,
    image: {
      url: String,
      publicId: String
    },
    isFeatured: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 }
  },
  { timestamps: true }
);

categorySchema.pre('validate', function makeSlug(next) {
  if (!this.slug && this.name) this.slug = toSlug(this.name);
  next();
});

module.exports = mongoose.model('Category', categorySchema);
