const asyncHandler = require('../utils/asyncHandler');
const AuditLog = require('../models/AuditLog');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Review = require('../models/Review');
const User = require('../models/User');
const { logAudit } = require('../services/auditService');

exports.getDashboardStats = asyncHandler(async (req, res) => {
  const [orders, products, users, reviews, revenue, lowStock, recentOrders, recentLogs] = await Promise.all([
    Order.countDocuments(),
    Product.countDocuments({ status: 'active' }),
    User.countDocuments(),
    Review.countDocuments(),
    Order.aggregate([{ $group: { _id: null, total: { $sum: '$total' } } }]),
    Product.find({ status: 'active', stock: { $lte: 20 } }).sort('stock').limit(8),
    Order.find().populate('user', 'name email').sort('-createdAt').limit(8),
    AuditLog.find().sort('-createdAt').limit(12)
  ]);

  res.json({
    success: true,
    overview: {
      stats: {
        orders,
        products,
        users,
        reviews,
        revenue: revenue[0]?.total || 0
      },
      lowStock,
      recentOrders,
      recentLogs
    }
  });
});

exports.getAuditLogs = asyncHandler(async (req, res) => {
  const logs = await AuditLog.find().sort('-createdAt').limit(Number(req.query.limit || 50));
  res.json({ success: true, logs });
});

exports.adjustStock = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404).json({ success: false, message: 'Product not found' });
    return;
  }

  const delta = Number(req.body.delta || 0);
  const nextStock = Math.max(0, product.stock + delta);
  product.stock = nextStock;
  await product.save();

  await logAudit({
    actor: req.user,
    action: 'inventory.adjust',
    entityType: 'product',
    entityId: product._id,
    entityLabel: product.name,
    metadata: {
      delta,
      previousStock: nextStock - delta,
      nextStock,
      reason: req.body.reason || ''
    }
  });

  res.json({ success: true, product });
});
