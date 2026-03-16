import BaseRepository from './base.repository.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Brand from '../models/Brand.js';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Review from '../models/Review.js';
import Inventory from '../models/Inventory.js';
import Supplier from '../models/Supplier.js';
import PurchaseOrder from '../models/PurchaseOrder.js';

export class UserRepository extends BaseRepository {
  constructor() { super(User); }

  async findByEmail(email) {
    return User.findOne({ email }).select('+password +refreshToken');
  }
}

export class ProductRepository extends BaseRepository {
  constructor() { super(Product); }

  async findByBrand(brandId, options = {}) {
    return this.findAll({ brand: brandId, status: 'active' }, {
      ...options,
      populate: 'brand category',
    });
  }

  async findByCategory(categoryId, options = {}) {
    return this.findAll({ category: categoryId, status: 'active' }, {
      ...options,
      populate: 'brand category',
    });
  }

  async search(query, options = {}) {
    return this.findAll(
      { $text: { $search: query }, status: 'active' },
      { ...options, populate: 'brand category' }
    );
  }

  async findBySlug(slug) {
    return Product.findOne({ slug }).populate('brand category');
  }
}

export class CategoryRepository extends BaseRepository {
  constructor() { super(Category); }

  async findByBrand(brandId) {
    return this.findAll({ brand: brandId, isActive: true }, { populate: 'brand' });
  }
}

export class BrandRepository extends BaseRepository {
  constructor() { super(Brand); }

  async findBySlug(slug) {
    return Brand.findOne({ slug });
  }
}

export class OrderRepository extends BaseRepository {
  constructor() { super(Order); }

  async findByUser(userId, options = {}) {
    return this.findAll({ user: userId }, {
      ...options,
      sort: '-createdAt',
      populate: 'items.product items.brand',
    });
  }
}

export class CartRepository extends BaseRepository {
  constructor() { super(Cart); }

  async findByUser(userId) {
    return Cart.findOne({ user: userId }).populate('items.product');
  }
}

export class ReviewRepository extends BaseRepository {
  constructor() { super(Review); }

  async findByProduct(productId, options = {}) {
    return this.findAll({ product: productId }, {
      ...options,
      populate: 'user',
      sort: '-createdAt',
    });
  }
}

export class InventoryRepository extends BaseRepository {
  constructor() { super(Inventory); }

  async findLowStock() {
    const items = await Inventory.find({ status: 'active' }).populate('product');
    return items.filter(item => item.needsReorder);
  }

  async findByProduct(productId) {
    return this.findAll({ product: productId });
  }

  async findBySku(sku) {
    return Inventory.findOne({ sku }).populate('product');
  }
}

export class SupplierRepository extends BaseRepository {
  constructor() { super(Supplier); }
}

export class PurchaseOrderRepository extends BaseRepository {
  constructor() { super(PurchaseOrder); }

  async findBySupplier(supplierId, options = {}) {
    return this.findAll({ supplier: supplierId }, {
      ...options,
      populate: 'supplier items.product createdBy',
    });
  }
}
