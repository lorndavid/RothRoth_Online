const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: String,
    image: String,
    price: Number,
    originalPrice: Number,
    promotion: {
      promotionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Promotion' },
      title: String,
      festivalName: String,
      badgeText: String,
      discountType: String,
      value: Number,
      discountAmount: Number,
      discountPercent: Number
    },
    quantity: { type: Number, default: 1, min: 1 }
  },
  { _id: false }
);

const addressSchema = new mongoose.Schema(
  {
    deliveryMode: { type: String, enum: ['duc', 'outside'], default: 'outside' },
    fullName: String,
    phone: String,
    street: String,
    city: String,
    province: String,
    postalCode: String,
    country: String,
    roomNumber: String
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    orderNumber: { type: String, unique: true, index: true },
    items: [orderItemSchema],
    shippingAddress: addressSchema,
    subtotal: { type: Number, required: true },
    shippingFee: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'paid', 'preparing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending'
    },
    payment: {
      method: { type: String, enum: ['khqr-bakong'], default: 'khqr-bakong' },
      status: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
      transactionId: String,
      khqr: {
        qr: String,
        md5: String,
        expiresAt: Date,
        lastCheckedAt: Date,
        lastState: String,
        rawResponse: mongoose.Schema.Types.Mixed
      }
    },
    trackingNumber: String,
    notes: String
  },
  { timestamps: true }
);

orderSchema.pre('validate', function setOrderNumber(next) {
  if (!this.orderNumber) {
    this.orderNumber = `GP-${Date.now().toString().slice(-8)}`;
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);
