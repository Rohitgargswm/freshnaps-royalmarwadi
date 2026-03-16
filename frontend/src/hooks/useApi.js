import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productService, cartService, reviewService, adminService } from '../services/dataService';

// ── Product Hooks ──────────────────────────────
export function useProducts(params) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => productService.getAll(params).then(r => r.data.data),
  });
}

export function useProduct(slug) {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: () => productService.getBySlug(slug).then(r => r.data.data),
    enabled: !!slug,
  });
}

export function useProductsByBrand(brandSlug, params) {
  return useQuery({
    queryKey: ['products', 'brand', brandSlug, params],
    queryFn: () => productService.getByBrand(brandSlug, params).then(r => r.data.data),
    enabled: !!brandSlug,
  });
}

export function useFeaturedProducts(brand) {
  return useQuery({
    queryKey: ['products', 'featured', brand],
    queryFn: () => productService.getFeatured(brand).then(r => r.data.data),
  });
}

export function useBestSellers(brand) {
  return useQuery({
    queryKey: ['products', 'bestsellers', brand],
    queryFn: () => productService.getBestSellers(brand).then(r => r.data.data),
  });
}

export function useCategories(brand) {
  return useQuery({
    queryKey: ['categories', brand],
    queryFn: () => productService.getCategories(brand).then(r => r.data.data),
  });
}

export function useBrands() {
  return useQuery({
    queryKey: ['brands'],
    queryFn: () => productService.getBrands().then(r => r.data.data),
  });
}

// ── Review Hooks ───────────────────────────────
export function useProductReviews(productId) {
  return useQuery({
    queryKey: ['reviews', productId],
    queryFn: () => reviewService.getByProduct(productId).then(r => r.data.data),
    enabled: !!productId,
  });
}

export function useCreateReview() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => reviewService.create(data).then(r => r.data.data),
    onSuccess: (_, variables) => {
      qc.invalidateQueries({ queryKey: ['reviews', variables.product] });
      qc.invalidateQueries({ queryKey: ['product'] });
    },
  });
}

// ── Cart Hooks ─────────────────────────────────
export function useCart() {
  return useQuery({
    queryKey: ['cart'],
    queryFn: () => cartService.get().then(r => r.data.data),
    retry: false,
  });
}

export function useAddToCart() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => cartService.add(data).then(r => r.data.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['cart'] }),
  });
}

// ── Admin Hooks ────────────────────────────────
export function useInventory(params) {
  return useQuery({
    queryKey: ['inventory', params],
    queryFn: () => adminService.getInventory(params).then(r => r.data.data),
  });
}

export function useInventoryStats() {
  return useQuery({
    queryKey: ['inventory', 'stats'],
    queryFn: () => adminService.getInventoryStats().then(r => r.data.data),
  });
}

export function useSuppliers() {
  return useQuery({
    queryKey: ['suppliers'],
    queryFn: () => adminService.getSuppliers().then(r => r.data.data),
  });
}

export function usePurchaseOrders() {
  return useQuery({
    queryKey: ['purchaseOrders'],
    queryFn: () => adminService.getPurchaseOrders().then(r => r.data.data),
  });
}
