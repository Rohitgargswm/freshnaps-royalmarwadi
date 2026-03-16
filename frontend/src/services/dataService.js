import api from './api';

export const productService = {
  getAll: (params) => api.get('/products', { params }),
  getBySlug: (slug) => api.get(`/products/slug/${slug}`),
  getById: (id) => api.get(`/products/${id}`),
  getByBrand: (brandSlug, params) => api.get(`/products/brand/${brandSlug}`, { params }),
  getFeatured: (brand) => api.get('/products/featured', { params: { brand } }),
  getBestSellers: (brand) => api.get('/products/bestsellers', { params: { brand } }),
  getCategories: (brand) => api.get('/products/categories', { params: { brand } }),
  getBrands: () => api.get('/products/brands'),
  getBrand: (slug) => api.get(`/products/brands/${slug}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
};

export const cartService = {
  get: () => api.get('/cart'),
  add: (data) => api.post('/cart/add', data),
  updateItem: (itemId, data) => api.put(`/cart/item/${itemId}`, data),
  removeItem: (itemId) => api.delete(`/cart/item/${itemId}`),
  clear: () => api.delete('/cart/clear'),
};

export const reviewService = {
  getByProduct: (productId) => api.get(`/reviews/product/${productId}`),
  create: (data) => api.post('/reviews', data),
  delete: (id) => api.delete(`/reviews/${id}`),
};

export const adminService = {
  getInventory: (params) => api.get('/admin/inventory', { params }),
  getInventoryStats: () => api.get('/admin/inventory/stats'),
  getLowStockAlerts: () => api.get('/admin/inventory/alerts'),
  updateInventory: (id, data) => api.put(`/admin/inventory/${id}`, data),
  getSuppliers: () => api.get('/admin/suppliers'),
  createSupplier: (data) => api.post('/admin/suppliers', data),
  updateSupplier: (id, data) => api.put(`/admin/suppliers/${id}`, data),
  deleteSupplier: (id) => api.delete(`/admin/suppliers/${id}`),
  getPurchaseOrders: () => api.get('/admin/purchase-orders'),
  createPurchaseOrder: (data) => api.post('/admin/purchase-orders', data),
  updatePurchaseOrderStatus: (id, data) => api.put(`/admin/purchase-orders/${id}/status`, data),
};

export default { productService, cartService, reviewService, adminService };
