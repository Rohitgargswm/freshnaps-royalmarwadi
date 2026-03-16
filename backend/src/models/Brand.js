import mongoose from 'mongoose';

const brandSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, index: true },
  description: { type: String, default: '' },
  color: { type: String, required: true },
  logo: { type: String, default: '' },
  tagline: { type: String, default: '' },
  isActive: { type: Boolean, default: true },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Virtual: get all categories belonging to this brand
brandSchema.virtual('categories', {
  ref: 'Category',
  localField: '_id',
  foreignField: 'brand',
});

// Virtual: get all products belonging to this brand
brandSchema.virtual('products', {
  ref: 'Product',
  localField: '_id',
  foreignField: 'brand',
});

const Brand = mongoose.model('Brand', brandSchema);
export default Brand;
