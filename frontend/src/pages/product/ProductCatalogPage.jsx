import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useSearchParams, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineStar, HiOutlineAdjustments, HiOutlineViewGrid, HiViewList, HiOutlineHeart, HiHeart } from 'react-icons/hi';
import { selectActiveBrand } from '../../features/brand/brandSlice';
import { getBrandConfig } from '../../config/brandConfig';
import { addToCart } from '../../features/cart/cartSlice';
import { toggleWishlistItem, selectWishlistItems } from '../../features/wishlist/wishlistSlice';
import { useProducts, useCategories } from '../../hooks/useApi';
import toast from 'react-hot-toast';

export default function ProductCatalogPage() {
  const dispatch = useDispatch();
  const activeBrand = useSelector(selectActiveBrand);
  const wishlistItems = useSelector(selectWishlistItems);
  const brandConfig = getBrandConfig(activeBrand);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const categoryParam = searchParams.get('category') || '';
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [page, setPage] = useState(1);
  const location = useLocation();
  const isWishlistRoute = location.pathname === '/wishlist';

  // Reset category when brand changes
  useEffect(() => { setSelectedCategory('All'); setPage(1); }, [activeBrand]);

  // Build API params
  const apiParams = { page, limit: isWishlistRoute ? 50 : 12 };
  if (searchQuery) apiParams.search = searchQuery;
  if (sortBy === 'price-low') apiParams.sort = 'price';
  else if (sortBy === 'price-high') apiParams.sort = '-price';
  else if (sortBy === 'rating') apiParams.sort = '-ratingsAverage';
  if (selectedCategory !== 'All') apiParams.category = selectedCategory;

  const { data: result, isLoading } = useProducts(apiParams);
  const { data: allCategories = [] } = useCategories(activeBrand);

  // Filter products by brand on client side (since API might return all)
  let products = result?.products || [];
  if (isWishlistRoute) {
    products = products.filter(p => wishlistItems.includes(p._id));
  } else {
    products = products.filter(p => p.brand?.slug === activeBrand || p.brand === activeBrand);
  }
  const pagination = result?.pagination || { page: 1, pages: 1, total: 0 };

  const handleQuickAdd = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({
      product: { _id: product._id, name: product.name, images: product.images },
      variant: product.variants?.[0]?.name || '',
      variantSku: product.variants?.[0]?.sku || '',
      quantity: 1,
      price: product.variants?.[0]?.price || product.price,
    }));
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-text-muted mb-6">
        <Link to="/" className="hover:text-primary">HOME</Link>
        <span>/</span>
        <span className="text-text-primary">{isWishlistRoute ? 'MY WISHLIST' : brandConfig.name.toUpperCase()}</span>
        {searchQuery && <><span>/</span><span className="text-text-primary">Search: "{searchQuery}"</span></>}
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="md:w-64 shrink-0">
          <div className="bg-surface-card rounded-xl border border-border-dark p-5 sticky top-24">
            <h3 className="font-semibold text-text-primary mb-4 flex items-center gap-2"><HiOutlineAdjustments className="w-5 h-5" /> Filters</h3>

            <div className="mb-6">
              <h4 className="text-sm font-medium text-text-secondary mb-3">Category</h4>
              <div className="space-y-1">
                <button onClick={() => { setSelectedCategory('All'); setPage(1); }} className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${selectedCategory === 'All' ? 'text-white font-medium' : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'}`} style={selectedCategory === 'All' ? { background: brandConfig.color } : {}}>
                  All Products
                </button>
                {allCategories.map((cat) => (
                  <button key={cat._id} onClick={() => { setSelectedCategory(cat._id); setPage(1); }} className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${selectedCategory === cat._id ? 'text-white font-medium' : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'}`} style={selectedCategory === cat._id ? { background: brandConfig.color } : {}}>
                    {cat.name}
                  </button>
                ))}
                {allCategories.length === 0 && brandConfig.categories.map((name) => (
                  <button key={name} disabled className="block w-full text-left px-3 py-2 rounded-lg text-sm text-text-muted">{name}</button>
                ))}
              </div>
            </div>

            {/* Price range filter */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-text-secondary mb-3">Sort By</h4>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full bg-surface-elevated border border-border-dark rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-primary">
                <option value="">Newest</option>
                <option value="price-low">Price: Low → High</option>
                <option value="price-high">Price: High → Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {/* Sort bar */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-text-secondary">
              {isLoading ? 'Loading...' : `${pagination.total || products.length} products`}
            </p>
            <div className="flex items-center gap-3">
              <div className="flex rounded-lg border border-border-dark overflow-hidden">
                <button onClick={() => setViewMode('grid')} className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-text-muted hover:text-text-primary'}`}><HiOutlineViewGrid className="w-4 h-4" /></button>
                <button onClick={() => setViewMode('list')} className={`p-2 ${viewMode === 'list' ? 'bg-primary text-white' : 'text-text-muted hover:text-text-primary'}`}><HiViewList className="w-4 h-4" /></button>
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1'}`}>
              {[1,2,3,4,5,6].map(i => <div key={i} className="aspect-square bg-surface-card rounded-xl animate-pulse" />)}
            </div>
          ) : (
            <motion.div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1'}`} initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.05 } } }}>
              {products.map((product) => (
                <motion.div key={product._id} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                  <Link to={`/product/${product.slug}`} className={`group block bg-surface-card rounded-xl border border-border-dark overflow-hidden hover:border-primary/30 transition-all ${viewMode === 'list' ? 'flex' : ''}`}>
                    <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-48 shrink-0' : 'aspect-square'}`}>
                      <img src={product.images?.[0]?.url || 'https://images.unsplash.com/photo-1631049035182-249067d7618e?w=400'} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      {product.isBestSeller && <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-xs font-semibold text-white" style={{ background: brandConfig.color }}>Best Seller</span>}
                      <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={(e) => handleQuickAdd(e, product)} className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all" style={{ background: brandConfig.color }}>+ Cart</button>
                        <button onClick={(e) => {
                          e.preventDefault(); e.stopPropagation();
                          dispatch(toggleWishlistItem(product._id));
                          toast.success(wishlistItems.includes(product._id) ? 'Removed from wishlist' : 'Added to wishlist ♥');
                        }} className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${wishlistItems.includes(product._id) ? 'bg-red-500/20 text-red-500' : 'bg-surface-card/80 text-text-muted hover:text-red-400'}`}>
                          {wishlistItems.includes(product._id) ? <HiHeart className="w-4 h-4" /> : <HiOutlineHeart className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-medium text-text-primary truncate">{product.name}</h3>
                      <p className="text-xs text-text-muted truncate mt-0.5">{product.shortDescription || product.category?.name || ''}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <HiOutlineStar className="w-3.5 h-3.5 text-yellow-400" />
                        <span className="text-xs text-text-secondary">{product.ratingsAverage || 0} ({product.ratingsCount || 0})</span>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-lg font-bold" style={{ color: brandConfig.color }}>${product.price?.toLocaleString()}</span>
                        {product.compareAtPrice && <span className="text-xs text-text-muted line-through">${product.compareAtPrice?.toLocaleString()}</span>}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}

          {products.length === 0 && !isLoading && (
            <div className="text-center py-20">
              <p className="text-text-muted text-lg mb-2">No products found</p>
              <p className="text-text-muted text-sm">Try adjusting your filters or search query.</p>
            </div>
          )}

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-4 py-2 rounded-lg border border-border-dark text-sm text-text-secondary hover:bg-surface-hover disabled:opacity-30">← Prev</button>
              {Array.from({ length: Math.min(pagination.pages, 5) }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)} className={`w-10 h-10 rounded-lg text-sm font-medium ${page === p ? 'text-white' : 'text-text-secondary border border-border-dark hover:bg-surface-hover'}`} style={page === p ? { background: brandConfig.color } : {}}>
                  {p}
                </button>
              ))}
              <button disabled={page === pagination.pages} onClick={() => setPage(p => p + 1)} className="px-4 py-2 rounded-lg border border-border-dark text-sm text-text-secondary hover:bg-surface-hover disabled:opacity-30">Next →</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
