import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  name: { type: String, required: true },
  variant: { type: String, default: '' },
  variantSku: { type: String, default: '' },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true },
  image: { type: String, default: '' },
  brand: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Brand',
  },
});

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true, index: true },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  items: [orderItemSchema],

  shippingAddress: {
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    addressLine1: { type: String, required: true },
    addressLine2: String,
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true },
    country: { type: String, default: 'India' },
  },

  paymentMethod: {
    type: String,
    enum: ['stripe', 'razorpay', 'cod'],
    required: true,
  },
  paymentResult: {
    id: String,
    status: String,
    updateTime: String,
  },
  isPaid: { type: Boolean, default: false },
  paidAt: Date,

  subtotal: { type: Number, required: true },
  shippingCost: { type: Number, default: 0 },
  tax: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  total: { type: Number, required: true },

  promoCode: { type: String, default: '' },

  status: {
    type: String,
    enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'],
    default: 'pending',
    index: true,
  },

  trackingNumber: { type: String, default: '' },
  estimatedDelivery: Date,
  deliveredAt: Date,

  notes: { type: String, default: '' },
}, {
  timestamps: true,
});

// Auto-generate order number
orderSchema.pre('save', async function (next) {
  if (!this.orderNumber) {
    const count = await mongoose.model('Order').countDocuments();
    this.orderNumber = `ORD-${String(count + 10001).slice(0)}`;
  }
  next();
});

const Order = mongoose.model('Order', orderSchema);
export default Order;
