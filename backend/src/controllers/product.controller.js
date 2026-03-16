import * as productService from '../services/product.service.js';

export const getProducts = async (req, res, next) => {
  try {
    const result = await productService.getAllProducts(req.query);
    res.json({ success: true, data: result });
  } catch (error) { next(error); }
};

export const getProduct = async (req, res, next) => {
  try {
    const product = await productService.getProductBySlug(req.params.slug);
    res.json({ success: true, data: product });
  } catch (error) { next(error); }
};

export const getProductById = async (req, res, next) => {
  try {
    const product = await productService.getProductById(req.params.id);
    res.json({ success: true, data: product });
  } catch (error) { next(error); }
};

export const getProductsByBrand = async (req, res, next) => {
  try {
    const result = await productService.getProductsByBrand(req.params.brandSlug, req.query);
    res.json({ success: true, data: result });
  } catch (error) { next(error); }
};

export const createProduct = async (req, res, next) => {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (error) { next(error); }
};

export const updateProduct = async (req, res, next) => {
  try {
    const product = await productService.updateProduct(req.params.id, req.body);
    res.json({ success: true, data: product });
  } catch (error) { next(error); }
};

export const deleteProduct = async (req, res, next) => {
  try {
    await productService.deleteProduct(req.params.id);
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) { next(error); }
};

export const getFeatured = async (req, res, next) => {
  try {
    const products = await productService.getFeaturedProducts(req.query.brand);
    res.json({ success: true, data: products });
  } catch (error) { next(error); }
};

export const getBestSellers = async (req, res, next) => {
  try {
    const products = await productService.getBestSellers(req.query.brand);
    res.json({ success: true, data: products });
  } catch (error) { next(error); }
};

export const getCategories = async (req, res, next) => {
  try {
    const categories = await productService.getAllCategories(req.query.brand);
    res.json({ success: true, data: categories });
  } catch (error) { next(error); }
};

export const getBrands = async (req, res, next) => {
  try {
    const brands = await productService.getAllBrands();
    res.json({ success: true, data: brands });
  } catch (error) { next(error); }
};

export const getBrand = async (req, res, next) => {
  try {
    const brand = await productService.getBrandBySlug(req.params.slug);
    res.json({ success: true, data: brand });
  } catch (error) { next(error); }
};
