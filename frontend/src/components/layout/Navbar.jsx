import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { HiOutlineHeart, HiOutlineShoppingCart, HiOutlineSearch, HiOutlineMenu, HiOutlineX, HiOutlineSun, HiOutlineMoon, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineUser } from 'react-icons/hi';
import { selectActiveBrand, setBrand } from '../../features/brand/brandSlice';
import { selectCartCount } from '../../features/cart/cartSlice';
import { selectWishlistCount } from '../../features/wishlist/wishlistSlice';
import { selectDarkMode, toggleDarkMode, toggleMobileMenu, closeMobileMenu } from '../../features/ui/uiSlice';
import { getBrandConfig, brandList } from '../../config/brandConfig';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const activeBrand = useSelector(selectActiveBrand);
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector(selectWishlistCount);
  const darkMode = useSelector(selectDarkMode);
  const mobileMenuOpen = useSelector(state => state.ui.mobileMenuOpen);
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  const user = useSelector(state => state.auth.user);
  const brandConfig = getBrandConfig(activeBrand);

  const [searchQuery, setSearchQuery] = useState('');

  const handleBrandSwitch = (slug) => {
    dispatch(setBrand(slug));
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      dispatch(closeMobileMenu());
    }
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-surface-card border-b border-border-dark">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-9 text-xs text-text-secondary">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><HiOutlinePhone className="w-3 h-3" /> +1 (800) BAZAAR</span>
            <span className="hidden sm:flex items-center gap-1"><HiOutlineLocationMarker className="w-3 h-3" /> Store Locator</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-text-muted">Free shipping on orders $1,500+</span>
            <Link to="/products" className="hover:text-primary transition-colors font-medium">Shop Now</Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="sticky top-0 z-50 bg-surface-dark/95 backdrop-blur-md border-b border-border-dark">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0" onClick={() => dispatch(closeMobileMenu())}>
            <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">BB</span>
            </div>
            <span className="text-xl font-bold font-[var(--font-display)] text-text-primary hidden sm:inline">BrandBazaar</span>
          </Link>

          {/* Brand Switcher */}
          <div className="hidden md:flex items-center gap-1 ml-6">
            {brandList.map((brand) => (
              <button
                key={brand.slug}
                onClick={() => handleBrandSwitch(brand.slug)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${activeBrand === brand.slug
                    ? 'text-white shadow-lg'
                    : 'text-text-secondary hover:text-text-primary'
                  }`}
                style={activeBrand === brand.slug ? { background: brand.color, boxShadow: `0 0 12px ${brand.color}40` } : {}}
              >
                {brand.name}
              </button>
            ))}
          </div>

          {/* Search */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={brandConfig.searchPlaceholder}
                className="w-full bg-surface-elevated border border-border-dark rounded-xl pl-4 pr-10 py-2 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-primary transition-colors">
                <HiOutlineSearch className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-5 text-sm font-medium text-text-secondary">
            <Link to="/products" className="hover:text-primary transition-colors">Shop</Link>
            <Link to="/collections" className="hover:text-primary transition-colors">Collections</Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 ml-4">
            <button
              onClick={() => dispatch(toggleDarkMode())}
              className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-surface-hover transition-all"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <HiOutlineSun className="w-5 h-5" /> : <HiOutlineMoon className="w-5 h-5" />}
            </button>

            <Link to="/wishlist" className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-surface-hover transition-all relative" title="Wishlist">
              <HiOutlineHeart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <motion.span
                  key={wishlistCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center text-white bg-error"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </Link>

            <Link to="/cart" className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-surface-hover transition-all relative" title="Cart">
              <HiOutlineShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center text-white"
                  style={{ background: brandConfig.color }}
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>

            {isAuthenticated ? (
              <Link to="/profile" className="w-8 h-8 rounded-full bg-surface-elevated border-2 border-primary overflow-hidden flex items-center justify-center ml-1" title="My Account">
                <span className="text-xs font-bold text-primary">
                  {user?.firstName?.[0]}{user?.lastName?.[0]}
                </span>
              </Link>
            ) : (
              <Link to="/login" className="px-4 py-1.5 rounded-lg text-sm font-medium text-white gradient-primary hover:opacity-90 transition-opacity ml-1">
                Sign In
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => dispatch(toggleMobileMenu())}
              className="md:hidden p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-surface-hover transition-all"
            >
              {mobileMenuOpen ? <HiOutlineX className="w-6 h-6" /> : <HiOutlineMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-surface-card border-t border-border-dark overflow-hidden"
            >
              <div className="p-4 space-y-4">
                {/* Mobile Brand Switcher */}
                <div className="flex gap-2">
                  {brandList.map((brand) => (
                    <button
                      key={brand.slug}
                      onClick={() => { handleBrandSwitch(brand.slug); dispatch(closeMobileMenu()); }}
                      className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${activeBrand === brand.slug ? 'text-white' : 'text-text-secondary bg-surface-elevated'
                        }`}
                      style={activeBrand === brand.slug ? { background: brand.color } : {}}
                    >
                      {brand.name}
                    </button>
                  ))}
                </div>
                {/* Mobile Search */}
                <form onSubmit={handleSearch}>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={brandConfig.searchPlaceholder}
                    className="w-full bg-surface-elevated border border-border-dark rounded-lg px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-primary"
                  />
                </form>
                {/* Mobile Links */}
                <div className="space-y-1">
                  <Link to="/products" onClick={() => dispatch(closeMobileMenu())} className="block py-2.5 px-3 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-all">Shop All</Link>
                  <Link to="/collections" onClick={() => dispatch(closeMobileMenu())} className="block py-2.5 px-3 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-all">Collections</Link>
                  <Link to="/wishlist" onClick={() => dispatch(closeMobileMenu())} className="block py-2.5 px-3 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-all flex items-center gap-2">
                    <HiOutlineHeart className="w-4 h-4" /> Wishlist {wishlistCount > 0 && <span className="ml-auto text-xs font-bold text-error">{wishlistCount}</span>}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
