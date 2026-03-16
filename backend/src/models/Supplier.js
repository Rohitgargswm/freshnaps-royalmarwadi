import mongoose from 'mongoose';

const supplierSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  code: { type: String, required: true, unique: true },
  contactPerson: { type: String, default: '' },
  email: { type: String, required: true },
  phone: { type: String, default: '' },

  address: {
    addressLine1: String,
    city: String,
    state: String,
    zipCode: String,
    country: { type: String, default: 'India' },
  },

  // Which brands this supplier serves
  brands: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Brand',
  }],

  // Which products this supplier provides
  products: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
  }],

  rating: { type: Number, default: 0, min: 0, max: 5 },
  leadTimeDays: { type: Number, default: 7 },
  paymentTerms: { type: String, default: 'Net 30' },

  isActive: { type: Boolean, default: true },
  notes: { type: String, default: '' },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Virtual: purchase orders from this supplier
supplierSchema.virtual('purchaseOrders', {
  ref: 'PurchaseOrder',
  localField: '_id',
  foreignField: 'supplier',
});

const Supplier = mongoose.model('Supplier', supplierSchema);
export default Supplier;
