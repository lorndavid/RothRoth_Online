const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { checkTransactionByMd5 } = require('../services/bakongService');
const { generateKhqrForOrder } = require('../services/khqrService');
const { logAudit } = require('../services/auditService');
const { notifyPaidOrder } = require('../services/telegramService');
const {
  bestPromotionForProduct,
  computePromotionPrice,
  getActivePromotions,
  promotionSnapshot
} = require('../services/promotionService');

async function restockOrderItems(order) {
  await Promise.all(
    order.items.map((item) =>
      Product.findByIdAndUpdate(item.product, { $inc: { stock: item.quantity } }, { new: true })
    )
  );
}

async function reserveOrderItems(order) {
  await Promise.all(
    order.items.map((item) =>
      Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } }, { new: true })
    )
  );
}

function shippingFeeForAddress(shippingAddress = {}) {
  return shippingAddress.deliveryMode === 'duc' ? 0 : 2;
}

function orderAccessFilter(req) {
  return req.user.role === 'admin' ? { _id: req.params.id } : { _id: req.params.id, user: req.user._id };
}

function startOfDay(date) {
  const value = new Date(date);
  value.setHours(0, 0, 0, 0);
  return value;
}

function endOfDay(date) {
  const value = new Date(date);
  value.setHours(23, 59, 59, 999);
  return value;
}

function dateRangeForPeriod(period) {
  const now = new Date();
  const from = startOfDay(now);
  if (period === 'week') from.setDate(from.getDate() - 6);
  if (period === 'month') from.setDate(from.getDate() - 29);
  return { from, to: endOfDay(now) };
}

function orderQueryFromParams(params = {}) {
  const query = {};
  if (params.status && params.status !== 'all') query.status = params.status;
  if (params.paymentStatus && params.paymentStatus !== 'all') query['payment.status'] = params.paymentStatus;

  const range = params.period ? dateRangeForPeriod(params.period) : {};
  if (params.from) range.from = startOfDay(params.from);
  if (params.to) range.to = endOfDay(params.to);
  if (range.from || range.to) {
    query.createdAt = {};
    if (range.from) query.createdAt.$gte = range.from;
    if (range.to) query.createdAt.$lte = range.to;
  }
  return query;
}

function sortFromParam(sort = '-createdAt') {
  const allowed = new Set(['createdAt', '-createdAt', 'total', '-total', 'status', '-status']);
  return allowed.has(sort) ? sort : '-createdAt';
}

exports.createOrder = asyncHandler(async (req, res) => {
  const productIds = req.body.items.map((item) => item.product);
  const [products, promotions] = await Promise.all([
    Product.find({ _id: { $in: productIds } }),
    getActivePromotions()
  ]);

  const items = req.body.items.map((item) => {
    const product = products.find((entry) => entry._id.toString() === item.product);
    if (!product) throw new ApiError('One or more products are unavailable', 400);
    if (product.status !== 'active') throw new ApiError(`${product.name} is not available for purchase`, 400);
    if (product.stock < Number(item.quantity || 1)) {
      throw new ApiError(`${product.name} does not have enough stock`, 400);
    }
    const promotion = bestPromotionForProduct(product, promotions);
    const promotionData = promotion ? promotionSnapshot(promotion, product.price) : null;
    const computed = promotion ? computePromotionPrice(product.price, promotion) : null;

    return {
      product: product._id,
      name: product.name,
      image: product.image,
      price: computed?.salePrice ?? product.price,
      originalPrice: product.price,
      promotion: promotionData
        ? {
            promotionId: promotionData._id,
            title: promotionData.title,
            festivalName: promotionData.festivalName,
            badgeText: promotionData.badgeText,
            discountType: promotionData.discountType,
            value: promotionData.value,
            discountAmount: promotionData.discountAmount,
            discountPercent: promotionData.discountPercent
          }
        : undefined,
      quantity: item.quantity || 1
    };
  });

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = shippingFeeForAddress(req.body.shippingAddress);
  const discount = Number(req.body.discount || 0);
  const total = Math.max(subtotal + shippingFee - discount, 0);

  const order = new Order({
    user: req.user._id,
    items,
    shippingAddress: req.body.shippingAddress,
    subtotal,
    shippingFee,
    discount,
    total,
    payment: { ...(req.body.payment || {}), method: 'khqr-bakong' },
    notes: req.body.notes
  });
  await order.validate();

  const khqr = generateKhqrForOrder(order);
  order.payment.khqr = {
    qr: khqr.qr,
    md5: khqr.md5,
    expiresAt: khqr.expiresAt,
    lastState: 'generated'
  };
  await order.save();

  await Promise.all(
    items.map((item) =>
      Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } }, { new: true })
    )
  );

  await logAudit({
    actor: req.user,
    action: 'order.create',
    entityType: 'order',
    entityId: order._id,
    entityLabel: order.orderNumber,
    metadata: {
      total: order.total,
      paymentMethod: order.payment.method,
      itemCount: order.items.length
    }
  });

  res.status(201).json({
    success: true,
    order,
    khqr: {
      qr: khqr.qr,
      md5: khqr.md5,
      expiresAt: khqr.expiresAt
    }
  });
});

exports.getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort('-createdAt');
  res.json({ success: true, orders });
});

exports.getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find(orderQueryFromParams(req.query))
    .populate('user', 'name email phone telegram')
    .sort(sortFromParam(req.query.sort));
  res.json({ success: true, orders });
});

exports.getOrderReport = asyncHandler(async (req, res) => {
  const query = orderQueryFromParams(req.query);
  const orders = await Order.find(query).populate('user', 'name email phone telegram').sort(sortFromParam(req.query.sort));
  const paidOrders = orders.filter((order) => order.payment?.status === 'paid');
  const pendingOrders = orders.filter((order) => order.payment?.status !== 'paid');
  const paidRevenue = paidOrders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const pendingValue = pendingOrders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const salesByDay = paidOrders.reduce((days, order) => {
    const key = order.createdAt.toISOString().slice(0, 10);
    if (!days[key]) days[key] = { date: key, orders: 0, revenue: 0 };
    days[key].orders += 1;
    days[key].revenue += Number(order.total || 0);
    return days;
  }, {});

  res.json({
    success: true,
    report: {
      summary: {
        orders: orders.length,
        paidOrders: paidOrders.length,
        pendingOrders: pendingOrders.length,
        paidRevenue: Number(paidRevenue.toFixed(2)),
        pendingValue: Number(pendingValue.toFixed(2)),
        averagePaidOrder: paidOrders.length ? Number((paidRevenue / paidOrders.length).toFixed(2)) : 0
      },
      salesByDay: Object.values(salesByDay).map((day) => ({
        ...day,
        revenue: Number(day.revenue.toFixed(2))
      })),
      orders
    }
  });
});

exports.updateOrderStatus = asyncHandler(async (req, res) => {
  const current = await Order.findById(req.params.id);
  if (!current) throw new ApiError('Order not found', 404);
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status, trackingNumber: req.body.trackingNumber },
    { new: true, runValidators: true }
  );
  await logAudit({
    actor: req.user,
    action: 'order.status',
    entityType: 'order',
    entityId: order._id,
    entityLabel: order.orderNumber,
    metadata: { previousStatus: current.status, nextStatus: order.status, trackingNumber: order.trackingNumber }
  });
  res.json({ success: true, order });
});

exports.deletePendingOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) throw new ApiError('Order not found', 404);
  if (order.payment?.status !== 'pending' || order.status !== 'pending') {
    throw new ApiError('Only pending unpaid orders can be removed.', 400);
  }

  await restockOrderItems(order);

  await Order.deleteOne({ _id: order._id });
  await logAudit({
    actor: req.user,
    action: 'order.delete-pending',
    entityType: 'order',
    entityId: order._id,
    entityLabel: order.orderNumber,
    metadata: { total: order.total, paymentStatus: order.payment?.status, status: order.status }
  });

  res.json({ success: true });
});

exports.attachKhqr = asyncHandler(async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
  if (!order) throw new ApiError('Order not found', 404);
  if (order.payment.method !== 'khqr-bakong') throw new ApiError('Order is not using KHQR Bakong', 400);

  order.payment.khqr = {
    qr: req.body.qr,
    md5: req.body.md5,
    expiresAt: req.body.expiresAt,
    lastState: 'generated'
  };
  await order.save();

  res.json({ success: true, order });
});

exports.checkKhqrPayment = asyncHandler(async (req, res) => {
  const order = await Order.findOne(orderAccessFilter(req));
  if (!order) throw new ApiError('Order not found', 404);
  if (!order.payment?.khqr?.md5) throw new ApiError('KHQR metadata is not attached to this order', 400);

  if (order.payment.status === 'paid') {
    res.json({ success: true, order, paymentCheck: { state: 'paid', message: 'Order is already paid.' } });
    return;
  }

  const previousPaymentStatus = order.payment.status;
  const result = await checkTransactionByMd5(order.payment.khqr.md5);

  order.payment.khqr.lastCheckedAt = new Date();
  order.payment.khqr.lastState = result.state;
  order.payment.khqr.rawResponse = result.raw || { message: result.message };

  if (result.state === 'paid') {
    if (order.payment.status === 'failed') {
      await reserveOrderItems(order);
    }
    order.payment.status = 'paid';
    order.status = 'paid';
    order.payment.transactionId = result.data?.hash || result.data?.transactionId || order.payment.transactionId;
  } else if (result.state === 'failed') {
    if (order.payment.status !== 'failed') {
      await restockOrderItems(order);
    }
    order.payment.status = 'failed';
  } else if (['unauthorized', 'api_error', 'unknown', 'not_configured'].includes(result.state)) {
    if (order.payment.status === 'failed' && !order.payment.transactionId && order.status !== 'cancelled') {
      order.payment.status = 'pending';
    }
    order.payment.khqr.lastState = result.state;
  } else if (
    result.state === 'not_found' &&
    order.payment.khqr.expiresAt &&
    new Date(order.payment.khqr.expiresAt) < new Date()
  ) {
    if (order.status !== 'cancelled') {
      await restockOrderItems(order);
    }
    order.status = 'cancelled';
    order.payment.status = 'failed';
    order.payment.khqr.lastState = 'expired';
  }

  await order.save();

  if (result.state === 'paid' && previousPaymentStatus !== 'paid') {
    try {
      await notifyPaidOrder(order);
    } catch (error) {
      console.error('Telegram paid order notification failed:', error.message);
    }
  }

  if (['paid', 'failed', 'expired'].includes(order.payment.khqr.lastState)) {
    await logAudit({
      actor: req.user,
      action: 'order.khqr.check',
      entityType: 'order',
      entityId: order._id,
      entityLabel: order.orderNumber,
      metadata: {
        state: order.payment.khqr.lastState,
        paymentStatus: order.payment.status,
        orderStatus: order.status
      }
    });
  }

  res.json({ success: true, order, paymentCheck: result });
});

exports.markKhqrPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) throw new ApiError('Order not found', 404);
  if (!order.payment?.khqr?.md5) throw new ApiError('KHQR metadata is not attached to this order', 400);

  const previousPaymentStatus = order.payment.status;
  if (previousPaymentStatus === 'failed') {
    await reserveOrderItems(order);
  }

  order.payment.status = 'paid';
  order.status = 'paid';
  order.payment.transactionId = req.body.transactionId || order.payment.transactionId || order.payment.khqr.md5;
  order.payment.khqr.lastCheckedAt = new Date();
  order.payment.khqr.lastState = 'paid';
  order.payment.khqr.rawResponse = {
    manuallyConfirmed: true,
    confirmedBy: req.user.email,
    message: req.body.note || 'Marked paid by admin after bank payment confirmation.'
  };
  await order.save();

  if (previousPaymentStatus !== 'paid') {
    try {
      await notifyPaidOrder(order);
    } catch (error) {
      console.error('Telegram paid order notification failed:', error.message);
    }

    await logAudit({
      actor: req.user,
      action: 'order.khqr.mark-paid',
      entityType: 'order',
      entityId: order._id,
      entityLabel: order.orderNumber,
      metadata: {
        previousPaymentStatus,
        transactionId: order.payment.transactionId
      }
    });
  }

  res.json({ success: true, order, paymentCheck: { state: 'paid', message: 'Order marked paid by admin.' } });
});
