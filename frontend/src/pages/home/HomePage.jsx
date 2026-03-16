import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineTruck, HiOutlineShieldCheck, HiOutlineCurrencyDollar, HiOutlineSupport, HiOutlineArrowRight, HiOutlineStar } from 'react-icons/hi';
import { selectActiveBrand } from '../../features/brand/brandSlice';
import { getBrandConfig } from '../../config/brandConfig';
import { useCategories, useFeaturedProducts } from '../../hooks/useApi';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function HomePage() {
  const activeBrand = useSelector(selectActiveBrand);
  const brandConfig = getBrandConfig(activeBrand);
  const isFreshNaps = activeBrand === 'freshnaps';

  // Live API calls
  const { data: categories = [], isLoading: catLoading } = useCategories(activeBrand);
  const { data: featured = [], isLoading: prodLoading } = useFeaturedProducts();

  // Filter featured by active brand (API returns all featured; filter client-side)
  const products = featured.filter?.(p => p.brand?.slug === activeBrand) || featured;

  return (
    <div key={activeBrand} className="min-h-screen">
      {/* ── Hero Section ────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-6" style={{ background: `${brandConfig.color}20`, color: brandConfig.color }}>
                ✦ {isFreshNaps ? 'THE SLEEP COLLECTION' : 'HERITAGE COLLECTION'}
              </motion.div>
              <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-bold font-[var(--font-display)] leading-tight mb-6 text-text-primary">
                {isFreshNaps ? (
                  <>Wake Up Recharged.<br /><span className="text-gradient">Every Single Day.</span></>
                ) : (
                  <>Heritage Meets<br /><span style={{ color: brandConfig.color }}>Modern Living.</span></>
                )}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-lg text-text-secondary mb-8 max-w-lg">
                {isFreshNaps
                  ? 'Engineered for deep sleep. Discover our curated collection of orthopedic mattresses and memory foam pillows.'
                  : 'Hand-carved wooden furniture and traditional Rajasthani decor, crafted by master artisans.'
                }
              </motion.p>
              <motion.div variants={fadeUp} className="flex gap-4">
                <Link to="/products" className="px-8 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-all shadow-lg" style={{ background: brandConfig.color, boxShadow: `0 4px 20px ${brandConfig.color}40` }}>
                  {isFreshNaps ? 'Shop Sleep Tech' : 'Shop Furniture'}
                </Link>
                <Link to="/products" className="px-8 py-3 rounded-lg text-text-primary font-semibold border border-border-dark hover:bg-surface-elevated transition-all">
                  Explore All →
                </Link>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative">
              <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                <img src={isFreshNaps ? 'https://images.unsplash.com/photo-1631049035182-249067d7618e?w=800' : 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800'} alt={brandConfig.name} className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-xl flex items-center justify-center" style={{ background: `${brandConfig.color}15`, border: `1px solid ${brandConfig.color}30` }}>
                <span className="text-2xl font-bold" style={{ color: brandConfig.color }}>4.9★</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Trust bar */}
        <div className="border-y border-border-dark bg-surface-card/50">
          <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: HiOutlineTruck, text: 'Free Shipping' },
              { icon: HiOutlineShieldCheck, text: '6-Month Trial' },
              { icon: HiOutlineCurrencyDollar, text: 'Best Price' },
              { icon: HiOutlineSupport, text: '24/7 Support' },
            ].map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center justify-center gap-2 text-sm text-text-secondary">
                <Icon className="w-5 h-5" style={{ color: brandConfig.color }} /> {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Shop by Category ───────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
          <motion.div variants={fadeUp} className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary">Shop by Category</h2>
              <p className="text-text-secondary mt-1">Expertly curated collections for your needs.</p>
            </div>
            <Link to="/products" className="flex items-center gap-1 text-sm font-medium hover:gap-2 transition-all" style={{ color: brandConfig.color }}>
              View All <HiOutlineArrowRight />
            </Link>
          </motion.div>

          {catLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1,2,3,4].map(i => <div key={i} className="aspect-[4/3] bg-surface-card rounded-xl animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {(categories.length > 0 ? categories : brandConfig.categories.map((name, i) => ({ name, slug: name.toLowerCase().replace(/\s+/g, '-'), image: `https://images.unsplash.com/photo-163104903518${i}-249067d7618e?w=400` }))).map((cat, i) => (
                <motion.div key={cat._id || i} variants={fadeUp}>
                  <Link to={`/products?category=${cat._id || cat.slug}`} className="group block rounded-xl overflow-hidden bg-surface-card border border-border-dark hover:border-primary/30 transition-all">
                    <div className="aspect-[4/3] overflow-hidden bg-surface-elevated">
                      <img src={cat.image || `https://images.unsplash.com/photo-163104903518${i}-249067d7618e?w=400`} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-text-primary text-sm">{cat.name}</h3>
                      <p className="text-xs text-text-muted mt-0.5">{cat.description || 'Shop Now'}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </section>

      {/* ── Promo Banner ───────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl overflow-hidden relative" style={{ background: `linear-gradient(135deg, ${brandConfig.color}15 0%, transparent 100%)` }}>
          <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
            <div>
              <span className="text-xs font-medium uppercase tracking-wider" style={{ color: brandConfig.color }}>✦ SEASONAL OFFER</span>
              <h3 className="text-2xl md:text-3xl font-bold text-text-primary mt-2 mb-4">
                {isFreshNaps ? 'New Season, New Sanctuary' : 'Heritage Masterpieces'}
              </h3>
              <p className="text-text-secondary mb-6">
                {isFreshNaps ? 'Upgrade your living space with our first-of-the-season bundles. Save up to 25% OFF on selected sleep systems.' : 'Discover our limited-edition hand-carved furniture collection. Up to 20% OFF on heritage pieces.'}
              </p>
              <ul className="space-y-2 mb-6">
                {(isFreshNaps ? ['Expert Sleep Curations', 'Complete Bedroom Bundles', 'Premium Materials'] : ['Master Artisan Craftsmanship', 'Solid Wood Construction', 'Heritage Design Patterns']).map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-text-secondary">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs" style={{ background: `${brandConfig.color}20`, color: brandConfig.color }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/products" className="inline-flex px-6 py-2.5 rounded-lg text-white text-sm font-semibold hover:opacity-90 transition-all" style={{ background: brandConfig.color }}>
                Shop Now →
              </Link>
            </div>
            <div className="hidden md:flex items-center justify-center">
              <img src={isFreshNaps ? 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600' : 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600'} alt="Promo" className="rounded-xl w-full max-w-sm object-cover aspect-[4/3]" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Most Loved Products ────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
          <motion.div variants={fadeUp} className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary">Most Loved This Week</h2>
              <p className="text-text-secondary mt-1">Our most-loved must-have pieces — 100% quality guaranteed.</p>
            </div>
            <Link to="/products" className="flex items-center gap-1 text-sm font-medium" style={{ color: brandConfig.color }}>View All <HiOutlineArrowRight /></Link>
          </motion.div>

          {prodLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1,2,3,4].map(i => <div key={i} className="aspect-square bg-surface-card rounded-xl animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {(products.length > 0 ? products.slice(0, 8) : []).map((product) => (
                <motion.div key={product._id} variants={fadeUp}>
                  <Link to={`/product/${product.slug}`} className="group block bg-surface-card rounded-xl border border-border-dark overflow-hidden hover:border-primary/30 transition-all">
                    <div className="relative aspect-square overflow-hidden bg-surface-elevated">
                      <img src={product.images?.[0]?.url || 'https://images.unsplash.com/photo-1631049035182-249067d7618e?w=400'} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      {product.isBestSeller && (
                        <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-xs font-semibold text-white" style={{ background: brandConfig.color }}>Best Seller</span>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-medium text-text-primary truncate">{product.name}</h3>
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
              {products.length === 0 && !prodLoading && (
                <div className="col-span-4 text-center py-12 text-text-muted">
                  <p>No featured products yet. <Link to="/products" className="text-primary underline">Browse all products</Link></p>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </section>

      {/* ── Newsletter ──────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-8 mb-12">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="rounded-2xl p-8 md:p-12 text-center" style={{ background: `linear-gradient(135deg, ${brandConfig.color}30 0%, ${brandConfig.color}10 100%)` }}>
          <h3 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">
            {isFreshNaps ? 'Join the Sleep Circle' : 'Join the Heritage Circle'}
          </h3>
          <p className="text-text-secondary mb-6 max-w-lg mx-auto">Get early access to new launches, exclusive deals, and curated home inspiration.</p>
          <form onSubmit={(e) => { e.preventDefault(); import('react-hot-toast').then(m => m.default.success('Subscribed! 🎉')); }} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" required placeholder="Enter your email" className="flex-1 bg-surface-elevated border border-border-dark rounded-lg px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-primary" />
            <button type="submit" className="px-6 py-3 rounded-lg text-white font-semibold hover:opacity-90 transition-all" style={{ background: brandConfig.color }}>Subscribe →</button>
          </form>
        </motion.div>
      </section>
    </div>
  );
}
