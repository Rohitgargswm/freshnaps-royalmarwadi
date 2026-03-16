import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
    index: true,
  },
  sku: { type: String, required: true, unique: true, index: true },
  variantName: { type: String, default: '' },

  stockLevel: { type: Number, required: true, default: 0 },

  warehouse: { type: String, default: 'Main Warehouse' },
  location: { type: String, default: '' },

  costPrice: { type: Number, default: 0 },
  lastRestocked: Date,

  status: {
    type: String,
    enum: ['active', 'inactive', 'discontinued'],
    default: 'active',
  },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Virtual: stock status
inventorySchema.virtual('stockStatus').get(function () {
  if (this.stockLevel === 0) return 'out_of_stock';
  if (this.stockLevel <= 10) return 'low_stock';
  return 'in_stock';
});

const Inventory = mongoose.model('Inventory', inventorySchema);
export default Inventory;
