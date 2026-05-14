const validator = require('validator');

function clean(value) {
  if (typeof value === 'string') {
    return validator.stripLow(value.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '').trim());
  }
  if (Array.isArray(value)) return value.map(clean);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, clean(item)]));
  }
  return value;
}

module.exports = (req, res, next) => {
  if (req.body) req.body = clean(req.body);
  if (req.query) req.query = clean(req.query);
  if (req.params) req.params = clean(req.params);
  next();
};
