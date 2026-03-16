import mongoose from 'mongoose';

const variantSchema = new mongoose.Schema({
  name: { type: String, required: true },       // e.g. "King Size / Natural Sheesham"
  sku: { type: String, required: true },
  price: { type: Number, required: true },
  compareAtPrice: { type: Number },              // original price for discount display
  attributes: [{
    key: { type: String, required: true },       // e.g. "Size", "Color", "Material"
    value: { type: String, required: true },     // e.g. "King", "Dark Walnut"
  }],
  stock: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, index: 'text' },
  slug: { type: String, required: true, unique: true, lowercase: true, index: true },
  description: { type: String, required: true },
  shortDescription: { type: String, default: '' },

  brand: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Brand',
    required: true,
    index: true,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true,
    index: true,
  },

  // Pricing
  price: { type: Number, required: true },
  compareAtPrice: { type: Number },
  currency: { type: String, default: 'USD' },

  // Media
  images: [{
    url: { type: String, required: true },
    publicId: { type: String },
    alt: { type: String, default: '' },
    isPrimary: { type: Boolean, default: false },
  }],

  // Variants
  variants: [variantSchema],
  variantAttributes: [{ type: String }],   // e.g. ["Size", "Wood Finish"]

  // Specifications
  specifications: [{
    key: { type: String },
    value: { type: String },
  }],

  // Features & Tags
  features: [{ type: String }],
  tags: [{ type: String, index: true }],
  isFeatured: { type: Boolean, default: false },
  isBestSeller: { type: Boolean, default: false },

  // Ratings (denormalized for performance)
  ratingsAverage: { type: Number, default: 0, min: 0, max: 5 },
  ratingsCount: { type: Number, default: 0 },

  // Status
  status: {
    type: String,
    enum: ['active', 'draft', 'archived'],
    default: 'active',
    index: true,
  },

  // SEO
  metaTitle: String,
  metaDescription: String,

  // Shipping
  weight: { type: Number },       // in kg
  dimensions: {
    length: Number,
    width: Number,
    height: Number,
  },
  freeShipping: { type: Boolean, default: false },
  shippingNote: { type: String, default: '' },

  // Warranty & Certifications
  warranty: { type: String, default: '' },
  certifications: [{ type: String }],
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Text index for search
productSchema.index({ name: 'text', description: 'text', tags: 'text' });

// Virtual: reviews
productSchema.virtual('reviews', {
  ref: 'Review',
  localField: '_id',
  foreignField: 'product',
});

// Virtual: inventory records
productSchema.virtual('inventory', {
  ref: 'Inventory',
  localField: '_id',
  foreignField: 'product',
});

const Product = mongoose.model('Product', productSchema);
export default Product;
