import Joi from 'joi';

// Auth validators
export const registerSchema = Joi.object({
  firstName: Joi.string().min(2).max(50).required(),
  lastName: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(128).required(),
  phone: Joi.string().allow(''),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

// Product validators
export const createProductSchema = Joi.object({
  name: Joi.string().min(2).max(200).required(),
  description: Joi.string().required(),
  shortDescription: Joi.string().allow(''),
  brand: Joi.string().required(),
  category: Joi.string().required(),
  price: Joi.number().positive().required(),
  compareAtPrice: Joi.number().positive().allow(null),
  variants: Joi.array().items(
    Joi.object({
      name: Joi.string().required(),
      sku: Joi.string().required(),
      price: Joi.number().positive().required(),
      compareAtPrice: Joi.number().positive().allow(null),
      attributes: Joi.array().items(
        Joi.object({
          key: Joi.string().required(),
          value: Joi.string().required(),
        })
      ),
      stock: Joi.number().integer().min(0),
    })
  ),
  specifications: Joi.array().items(
    Joi.object({
      key: Joi.string(),
      value: Joi.string(),
    })
  ),
  features: Joi.array().items(Joi.string()),
  tags: Joi.array().items(Joi.string()),
  isFeatured: Joi.boolean(),
  isBestSeller: Joi.boolean(),
  freeShipping: Joi.boolean(),
  warranty: Joi.string().allow(''),
});

export const updateProductSchema = createProductSchema.fork(
  ['name', 'description', 'brand', 'category', 'price'],
  (field) => field.optional()
);

// Order validators
export const createOrderSchema = Joi.object({
  items: Joi.array().items(
    Joi.object({
      product: Joi.string().required(),
      variant: Joi.string().allow(''),
      variantSku: Joi.string().allow(''),
      quantity: Joi.number().integer().min(1).required(),
    })
  ).min(1).required(),
  shippingAddress: Joi.object({
    fullName: Joi.string().required(),
    phone: Joi.string().required(),
    addressLine1: Joi.string().required(),
    addressLine2: Joi.string().allow(''),
    city: Joi.string().required(),
    state: Joi.string().required(),
    zipCode: Joi.string().required(),
    country: Joi.string(),
  }).required(),
  paymentMethod: Joi.string().valid('stripe', 'razorpay', 'cod').required(),
  promoCode: Joi.string().allow(''),
});

// Review validators
export const createReviewSchema = Joi.object({
  product: Joi.string().required(),
  rating: Joi.number().integer().min(1).max(5).required(),
  title: Joi.string().allow(''),
  comment: Joi.string().required(),
});

// Cart validators
export const addToCartSchema = Joi.object({
  product: Joi.string().required(),
  variant: Joi.string().allow(''),
  variantSku: Joi.string().allow(''),
  quantity: Joi.number().integer().min(1).default(1),
});

// Inventory validators
export const updateInventorySchema = Joi.object({
  stockLevel: Joi.number().integer().min(0),
  reserved: Joi.number().integer().min(0),
  reorderPoint: Joi.number().integer().min(0),
  reorderQuantity: Joi.number().integer().min(0),
  warehouse: Joi.string(),
  costPrice: Joi.number().min(0),
  status: Joi.string().valid('active', 'inactive', 'discontinued'),
});

// Supplier validators
export const createSupplierSchema = Joi.object({
  name: Joi.string().required(),
  code: Joi.string().required(),
  contactPerson: Joi.string().allow(''),
  email: Joi.string().email().required(),
  phone: Joi.string().allow(''),
  address: Joi.object({
    addressLine1: Joi.string(),
    city: Joi.string(),
    state: Joi.string(),
    zipCode: Joi.string(),
    country: Joi.string(),
  }),
  brands: Joi.array().items(Joi.string()),
  products: Joi.array().items(Joi.string()),
  leadTimeDays: Joi.number().integer().min(0),
  paymentTerms: Joi.string(),
});

// Purchase Order validators
export const createPurchaseOrderSchema = Joi.object({
  supplier: Joi.string().required(),
  items: Joi.array().items(
    Joi.object({
      product: Joi.string().required(),
      variantSku: Joi.string().allow(''),
      quantity: Joi.number().integer().min(1).required(),
      unitCost: Joi.number().positive().required(),
    })
  ).min(1).required(),
  expectedDate: Joi.date(),
  notes: Joi.string().allow(''),
});
