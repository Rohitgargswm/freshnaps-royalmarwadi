import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineHeart, HiHeart, HiOutlineStar, HiOutlineTruck, HiOutlineShieldCheck, HiOutlineRefresh, HiOutlineChevronLeft } from 'react-icons/hi';
import { selectActiveBrand } from '../../features/brand/brandSlice';
import { getBrandConfig } from '../../config/brandConfig';
import { addToCart } from '../../features/cart/cartSlice';
import { toggleWishlistItem, selectIsInWishlist } from '../../features/wishlist/wishlistSlice';
import { useProduct, useProductReviews, useCreateReview } from '../../hooks/useApi';
import authService from '../../services/authService';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const activeBrand = useSelector(selectActiveBrand);
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  const brandConfig = getBrandConfig(activeBrand);

  const { data: product, isLoading, error } = useProduct(slug);
  const { data: reviews = [] } = useProductReviews(product?._id);
  const createReview = useCreateReview();

  const [selectedVariant, setSelectedVariant] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs');
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '' });

  const isInWishlist = useSelector(selectIsInWishlist(product?._id));

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="aspect-square bg-surface-card rounded-2xl animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 bg-surface-card rounded-lg animate-pulse w-3/4" />
            <div className="h-6 bg-surface-card rounded-lg animate-pulse w-1/2" />
            <div className="h-20 bg-surface-card rounded-lg animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-text-muted text-lg mb-4">Product not found</p>
        <Link to="/products" className="text-primary underline">Browse products</Link>
      </div>
    );
  }

  const currentVariant = product.variants?.[selectedVariant];
  const currentPrice = currentVariant?.price || product.price;
  const images = product.images || [];

  const handleAddToCart = () => {
    dispatch(addToCart({
      product: { _id: product._id, name: product.name, images: product.images },
      variant: currentVariant?.name || '',
      variantSku: currentVariant?.sku || '',
      quantity,
      price: currentPrice,
    }));
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  const handleWishlist = async () => {
    dispatch(toggleWishlistItem(product._id));
    const nowInWishlist = !isInWishlist;
    toast.success(nowInWishlist ? 'Added to wishlist ♥' : 'Removed from wishlist');
    if (isAuthenticated) {
      try { await authService.toggleWishlist(product._id); } catch { /* client-side state is already updated */ }
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { toast.error('Please login to review'); navigate('/login'); return; }
    try {
      await createReview.mutateAsync({ product: product._id, ...reviewForm });
      toast.success('Review submitted!');
      setReviewForm({ rating: 5, title: '', comment: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-text-muted mb-8 flex-wrap">
        <Link to="/" className="hover:text-primary">HOME</Link><span>/</span>
        <Link to="/products" className="hover:text-primary">SHOP</Link><span>/</span>
        <span className="text-text-primary font-medium truncate">{product.name?.toUpperCase()}</span>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Image Gallery */}
        <div className="flex gap-4">
          <div className="flex flex-col gap-2">
            {images.map((img, i) => (
              <button key={i} onClick={() => setSelectedImage(i)} className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-primary' : 'border-border-dark'}`}>
                <img src={img.url} alt={img.alt || ''} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <motion.div key={selectedImage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 rounded-2xl overflow-hidden bg-surface-card relative">
            <img src={images[selectedImage]?.url || 'https://images.unsplash.com/photo-1631049035182-249067d7618e?w=800'} alt={product.name} className="w-full aspect-square object-cover" />
            <button onClick={handleWishlist} className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all ${isInWishlist ? 'bg-red-500/20 text-red-500' : 'bg-surface-card/70 text-text-muted hover:text-red-400'}`}>
              {isInWishlist ? <HiHeart className="w-5 h-5" /> : <HiOutlineHeart className="w-5 h-5" />}
            </button>
            {product.isBestSeller && <span className="absolute top-4 left-4 px-3 py-1 rounded-lg text-xs font-semibold text-white" style={{ background: brandConfig.color }}>Best Seller</span>}
          </motion.div>
        </div>

        {/* Product Info */}
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="flex items-center gap-1 text-sm text-text-secondary">
              <HiOutlineStar className="w-4 h-4 text-yellow-400" /> {product.ratingsAverage || 0} ({product.ratingsCount || 0} Reviews)
            </span>
            {product.isFeatured && <span className="px-2 py-0.5 rounded text-xs font-medium bg-primary/20 text-primary">Featured</span>}
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-2 font-[var(--font-display)]">{product.name}</h1>
          <div className="flex items-baseline gap-3 mb-1">
            <span className="text-2xl font-bold" style={{ color: brandConfig.color }}>${currentPrice?.toLocaleString()}.00</span>
            {product.compareAtPrice && <span className="text-sm text-text-muted line-through">${product.compareAtPrice.toLocaleString()}.00</span>}
            {product.compareAtPrice && <span className="text-sm font-medium text-success">{Math.round((1 - product.price / product.compareAtPrice) * 100)}% OFF</span>}
          </div>

          <p className="text-text-secondary mb-6 leading-relaxed">{product.description}</p>

          {/* Variant Selector */}
          {product.variants?.length > 1 && (
            <div className="mb-6">
              <h3 className="text-sm font-medium text-text-secondary mb-3">
                SELECT VARIANT <span className="text-text-muted ml-2">— {currentVariant?.name}</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v, i) => (
                  <button key={i} onClick={() => { setSelectedVariant(i); setQuantity(1); }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${selectedVariant === i ? 'text-white border-transparent' : 'text-text-secondary border-border-dark hover:border-text-muted'}`}
                    style={selectedVariant === i ? { background: brandConfig.color } : {}}>
                    {v.name} {v.price !== product.price && `— $${v.price}`}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium text-text-secondary">QUANTITY</span>
            <div className="flex items-center border border-border-dark rounded-lg overflow-hidden">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-2 text-text-muted hover:text-text-primary hover:bg-surface-hover">−</button>
              <span className="px-4 py-2 text-sm font-medium text-text-primary">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="px-3 py-2 text-text-muted hover:text-text-primary hover:bg-surface-hover">+</button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mb-6">
            <button onClick={handleAddToCart} className="flex-1 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-all" style={{ background: brandConfig.color }}>
              Add to Cart — ${(currentPrice * quantity).toLocaleString()}.00
            </button>
            <button onClick={handleBuyNow} className="flex-1 py-3 rounded-lg font-semibold border border-border-dark text-text-primary hover:bg-surface-elevated transition-all">
              Buy It Now
            </button>
          </div>

          {/* Features */}
          {product.features?.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-medium text-text-secondary mb-2">KEY FEATURES</h4>
              <div className="grid grid-cols-2 gap-2">
                {product.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: brandConfig.color }} /> {f}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: HiOutlineShieldCheck, text: product.warranty || 'WARRANTY' },
              { icon: HiOutlineRefresh, text: '100-NIGHT TRIAL' },
              { icon: HiOutlineTruck, text: product.freeShipping ? 'FREE SHIPPING' : 'FAST DELIVERY' },
            ].map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex flex-col items-center gap-1 py-3 rounded-lg bg-surface-card border border-border-dark">
                <Icon className="w-5 h-5 text-text-muted" />
                <span className="text-[10px] font-semibold text-text-muted tracking-wider text-center">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-12">
        <div className="flex gap-2 mb-6 border-b border-border-dark pb-2">
          {['specs', 'reviews', 'shipping'].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-t-lg text-sm font-medium transition-all ${activeTab === tab ? 'text-white' : 'text-text-secondary hover:text-text-primary'}`}
              style={activeTab === tab ? { background: brandConfig.color } : {}}>
              {tab === 'specs' ? 'Specifications' : tab === 'reviews' ? `Reviews (${reviews.length || product.ratingsCount || 0})` : 'Shipping'}
            </button>
          ))}
        </div>

        {activeTab === 'specs' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-surface-card rounded-xl border border-border-dark p-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {(product.specifications || []).map((spec, i) => (
                <div key={i}>
                  <p className="text-xs text-text-muted mb-1">{spec.key}</p>
                  <p className="text-sm font-medium text-text-primary">{spec.value}</p>
                </div>
              ))}
            </div>
            {product.dimensions && (
              <div className="mt-4 pt-4 border-t border-border-dark">
                <p className="text-xs text-text-muted mb-1">Dimensions (inches)</p>
                <p className="text-sm text-text-primary">{product.dimensions.length}" L × {product.dimensions.width}" W × {product.dimensions.height}" H</p>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'reviews' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* Review Form */}
            <div className="bg-surface-card rounded-xl border border-border-dark p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Write a Review</h3>
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <div>
                  <label className="text-sm text-text-secondary block mb-1">Rating</label>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(star => (
                      <button key={star} type="button" onClick={() => setReviewForm(f => ({ ...f, rating: star }))} className="text-2xl transition-colors">
                        {star <= reviewForm.rating ? '★' : '☆'}
                      </button>
                    ))}
                  </div>
                </div>
                <input type="text" placeholder="Review title" value={reviewForm.title} onChange={e => setReviewForm(f => ({ ...f, title: e.target.value }))} required className="w-full bg-surface-elevated border border-border-dark rounded-lg px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-primary" />
                <textarea placeholder="Your review" value={reviewForm.comment} onChange={e => setReviewForm(f => ({ ...f, comment: e.target.value }))} required rows={3} className="w-full bg-surface-elevated border border-border-dark rounded-lg px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-primary resize-none" />
                <button type="submit" disabled={createReview.isPending} className="px-6 py-2 rounded-lg text-white font-medium text-sm" style={{ background: brandConfig.color }}>
                  {createReview.isPending ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>

            {/* Reviews List */}
            {reviews.length > 0 ? reviews.map((review, i) => (
              <div key={review._id || i} className="bg-surface-card rounded-xl border border-border-dark p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-surface-elevated flex items-center justify-center text-xs font-bold text-primary">
                    {review.user?.firstName?.[0] || 'U'}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{review.user?.firstName || 'User'} {review.user?.lastName?.[0] || ''}</p>
                    <div className="flex items-center gap-1 text-xs text-yellow-400">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</div>
                  </div>
                  {review.isVerifiedPurchase && <span className="ml-auto text-xs text-success">✓ Verified Purchase</span>}
                </div>
                {review.title && <h4 className="font-medium text-text-primary mb-1">{review.title}</h4>}
                <p className="text-sm text-text-secondary">{review.comment}</p>
              </div>
            )) : (
              <p className="text-center text-text-muted py-8">No reviews yet. Be the first to review this product!</p>
            )}
          </motion.div>
        )}

        {activeTab === 'shipping' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-surface-card rounded-xl border border-border-dark p-6 space-y-3">
            <p className="text-text-secondary">{product.shippingNote || 'Standard delivery: 5-7 business days.'}</p>
            {product.freeShipping && <p className="text-success font-medium">✓ Free shipping on this product</p>}
            <p className="text-text-secondary text-sm">We ship to all major cities across India. White glove delivery available for furniture items over $1,500.</p>
          </motion.div>
        )}
      </div>

      {/* Back button */}
      <div className="mt-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors">
          <HiOutlineChevronLeft className="w-4 h-4" /> Back to Shop
        </button>
      </div>
    </div>
  );
}
