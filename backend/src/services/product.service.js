import { ProductRepository, BrandRepository, CategoryRepository } from '../repositories/index.js';
import AppError from '../utils/AppError.js';

const productRepo = new ProductRepository();
const brandRepo = new BrandRepository();
const categoryRepo = new CategoryRepository();

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const getAllProducts = async (query = {}) => {
  const { brand, category, search, minPrice, maxPrice, sort, page = 1, limit = 12, status = 'active' } = query;

  const filter = { status };
  if (brand) filter.brand = brand;
  if (category) filter.category = category;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { tags: { $in: [new RegExp(search, 'i')] } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const sortStr = sort || '-createdAt';

  const [products, total] = await Promise.all([
    productRepo.findAll(filter, { sort: sortStr, limit: Number(limit), skip, populate: 'brand category' }),
    productRepo.count(filter),
  ]);

  return {
    products,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / Number(limit)),
    },
  };
};

export const getProductBySlug = async (slug) => {
  const product = await productRepo.findBySlug(slug);
  if (!product) throw new AppError('Product not found', 404);
  return product;
};

export const getProductById = async (id) => {
  const product = await productRepo.findById(id, 'brand category');
  if (!product) throw new AppError('Product not found', 404);
  return product;
};

export const getProductsByBrand = async (brandSlug, query = {}) => {
  const brand = await brandRepo.findBySlug(brandSlug);
  if (!brand) throw new AppError('Brand not found', 404);
  return getAllProducts({ ...query, brand: brand._id });
};

export const createProduct = async (data) => {
  data.slug = slugify(data.name) + '-' + Date.now().toString(36);
  return productRepo.create(data);
};

export const updateProduct = async (id, data) => {
  if (data.name) data.slug = slugify(data.name) + '-' + Date.now().toString(36);
  const product = await productRepo.updateById(id, data);
  if (!product) throw new AppError('Product not found', 404);
  return product;
};

export const deleteProduct = async (id) => {
  const product = await productRepo.deleteById(id);
  if (!product) throw new AppError('Product not found', 404);
  return product;
};

export const getFeaturedProducts = async (brandId) => {
  const filter = { isFeatured: true, status: 'active' };
  if (brandId) filter.brand = brandId;
  return productRepo.findAll(filter, { limit: 8, populate: 'brand category' });
};

export const getBestSellers = async (brandId) => {
  const filter = { isBestSeller: true, status: 'active' };
  if (brandId) filter.brand = brandId;
  return productRepo.findAll(filter, { limit: 8, populate: 'brand category' });
};

// Category services
export const getAllCategories = async (brandSlug) => {
  if (brandSlug) {
    const brand = await brandRepo.findBySlug(brandSlug);
    if (!brand) throw new AppError('Brand not found', 404);
    return categoryRepo.findByBrand(brand._id);
  }
  return categoryRepo.findAll({ isActive: true }, { populate: 'brand' });
};

// Brand services
export const getAllBrands = async () => {
  return brandRepo.findAll({ isActive: true });
};

export const getBrandBySlug = async (slug) => {
  const brand = await brandRepo.findBySlug(slug);
  if (!brand) throw new AppError('Brand not found', 404);
  return brand;
};
