import mongoose from 'mongoose';

const poItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  variantSku: { type: String, default: '' },
  quantity: { type: Number, required: true, min: 1 },
  unitCost: { type: Number, required: true },
  totalCost: { type: Number, required: true },
  receivedQuantity: { type: Number, default: 0 },
});

const purchaseOrderSchema = new mongoose.Schema({
  poNumber: { type: String, required: true, unique: true, index: true },
  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier',
    required: true,
    index: true,
  },
  items: [poItemSchema],

  status: {
    type: String,
    enum: ['draft', 'submitted', 'approved', 'shipped', 'partially_received', 'received', 'cancelled'],
    default: 'draft',
    index: true,
  },

  totalAmount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },

  orderDate: { type: Date, default: Date.now },
  expectedDate: Date,
  receivedDate: Date,

  notes: { type: String, default: '' },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
}, {
  timestamps: true,
});

// Auto-generate PO number
purchaseOrderSchema.pre('save', async function (next) {
  if (!this.poNumber) {
    const count = await mongoose.model('PurchaseOrder').countDocuments();
    this.poNumber = `PO-${String(count + 1001)}`;
  }
  next();
});

const PurchaseOrder = mongoose.model('PurchaseOrder', purchaseOrderSchema);
export default PurchaseOrder;
