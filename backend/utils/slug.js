const slugify = require('slugify');

module.exports = function toSlug(value) {
  return slugify(value || '', { lower: true, strict: true, trim: true });
};
