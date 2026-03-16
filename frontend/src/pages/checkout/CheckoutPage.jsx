import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineTrash, HiOutlineMinus, HiOutlinePlus, HiOutlineShieldCheck, HiOutlineClock } from 'react-icons/hi';
import { selectCartItems, selectCartTotal, removeFromCart, updateQuantity, clearCart } from '../../features/cart/cartSlice';
import { selectActiveBrand } from '../../features/brand/brandSlice';
import { getBrandConfig } from '../../config/brandConfig';
import toast from 'react-hot-toast';
import { useState } from 'react';

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartTotal);
  const activeBrand = useSelector(selectActiveBrand);
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  const brandConfig = getBrandConfig(activeBrand);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [step, setStep] = useState(0); // 0=cart, 1=shipping, 2=payment, 3=summary

  const tax = subtotal * 0.08;
  const shipping = subtotal >= 1500 ? 0 : 49.99;
  const total = subtotal + tax + shipping - discount;

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === 'save10') {
      setDiscount(subtotal * 0.1);
      toast.success('Promo code applied! 10% OFF');
    } else if (promoCode.toLowerCase() === 'welcome') {
      setDiscount(25);
      toast.success('Welcome discount applied! $25 OFF');
    } else {
      toast.error('Invalid promo code. Try "SAVE10" or "WELCOME"');
      setDiscount(0);
    }
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error('Please login to checkout');
      navigate('/login');
      return;
    }
    // Simulate checkout (payment routes are commented out)
    toast.success('🎉 Order placed successfully! Thank you for your purchase.');
    dispatch(clearCart());
    navigate('/');
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-text-primary mb-4">Your Cart is Empty</h2>
        <p className="text-text-secondary mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="px-8 py-3 rounded-lg text-white font-semibold inline-block hover:opacity-90 transition-all" style={{ background: brandConfig.color }}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-sm text-text-muted mb-6">
        <Link to="/" className="hover:text-primary">HOME</Link> / <Link to="/products" className="hover:text-primary">SHOP</Link> / <span className="text-text-primary">CHECKOUT</span>
      </div>

      <h1 className="text-2xl md:text-3xl font-bold text-text-primary text-center mb-2">Checkout</h1>

      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-8 my-8">
        {['CART', 'SHIPPING', 'PAYMENT', 'SUMMARY'].map((label, i) => (
          <button key={label} onClick={() => setStep(i)} className="flex flex-col items-center gap-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${i <= step ? 'text-white' : 'text-text-muted bg-surface-elevated'}`} style={i <= step ? { background: brandConfig.color } : {}}>
              {i + 1}
            </div>
            <span className={`text-xs ${i <= step ? 'text-text-primary font-medium' : 'text-text-muted'}`}>{label}</span>
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-text-primary flex items-center gap-2">🛒 Your Shopping Cart</h2>
            <div className="flex items-center gap-3">
              <span className="text-sm text-text-secondary">{items.length} items</span>
              <button onClick={() => { dispatch(clearCart()); toast('Cart cleared'); }} className="text-xs text-error hover:underline">Clear All</button>
            </div>
          </div>

          <div className="space-y-4">
            {items.map((item, idx) => (
              <motion.div key={idx} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex gap-4 bg-surface-card rounded-xl border border-border-dark p-4">
                <Link to={`/product/${item.product._id}`} className="w-24 h-24 rounded-lg overflow-hidden bg-surface-elevated shrink-0">
                  <img src={item.product.images?.[0]?.url || 'https://images.unsplash.com/photo-1631049035182-249067d7618e?w=200'} alt={item.product.name} className="w-full h-full object-cover hover:scale-105 transition-transform" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link to={`/product/${item.product._id}`} className="font-semibold text-text-primary hover:text-primary transition-colors truncate block">{item.product.name}</Link>
                  {item.variant && <p className="text-sm text-text-secondary">{item.variant}</p>}
                  {item.variantSku && <p className="text-xs text-text-muted">SKU: {item.variantSku}</p>}
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center border border-border-dark rounded-lg overflow-hidden">
                      <button onClick={() => dispatch(updateQuantity({ index: idx, quantity: item.quantity - 1 }))} className="px-3 py-1.5 text-text-muted hover:text-text-primary hover:bg-surface-hover transition-all">
                        <HiOutlineMinus className="w-4 h-4" />
                      </button>
                      <span className="px-3 py-1.5 text-sm font-medium text-text-primary min-w-[2rem] text-center">{item.quantity}</span>
                      <button onClick={() => dispatch(updateQuantity({ index: idx, quantity: item.quantity + 1 }))} className="px-3 py-1.5 text-text-muted hover:text-text-primary hover:bg-surface-hover transition-all">
                        <HiOutlinePlus className="w-4 h-4" />
                      </button>
                    </div>
                    <button onClick={() => { dispatch(removeFromCart(idx)); toast('Item removed'); }} className="flex items-center gap-1 text-xs text-error hover:text-red-300 transition-colors">
                      <HiOutlineTrash className="w-4 h-4" /> Remove
                    </button>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-lg font-bold text-text-primary">${(item.price * item.quantity).toLocaleString()}</p>
                  <p className="text-xs text-text-muted">${item.price.toLocaleString()} each</p>
                </div>
              </motion.div>
            ))}
          </div>

          <Link to="/products" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-primary mt-4 transition-colors">
            ← Continue Shopping
          </Link>

          {subtotal >= 1500 && (
            <div className="mt-4 p-3 rounded-lg bg-info/10 border border-info/20 flex items-center gap-2 text-sm text-info">
              ℹ️ Enjoy <strong>FREE WHITE GLOVE DELIVERY</strong> on all orders over $1,500.
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div>
          <div className="bg-surface-card rounded-xl border border-border-dark p-6 sticky top-24">
            <h3 className="text-lg font-bold text-text-primary flex items-center gap-2 mb-4">⚡ Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-text-secondary">Subtotal ({items.length} items)</span><span className="text-text-primary font-medium">${subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-text-secondary">Shipping</span><span className={shipping === 0 ? 'text-success font-medium' : 'text-text-primary'}>{shipping === 0 ? 'FREE' : `$${shipping}`}</span></div>
              <div className="flex justify-between"><span className="text-text-secondary">Tax (8%)</span><span className="text-text-primary">${tax.toFixed(2)}</span></div>
              {discount > 0 && <div className="flex justify-between"><span className="text-success">Discount</span><span className="text-success font-medium">-${discount.toFixed(2)}</span></div>}
            </div>

            {/* Promo */}
            <div className="flex gap-2 my-4">
              <input value={promoCode} onChange={e => setPromoCode(e.target.value)} placeholder="Promo Code" className="flex-1 bg-surface-elevated border border-border-dark rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-primary" onKeyDown={e => e.key === 'Enter' && handleApplyPromo()} />
              <button onClick={handleApplyPromo} className="px-4 py-2 rounded-lg text-sm font-medium border border-border-dark text-text-primary hover:bg-surface-hover transition-all">Apply</button>
            </div>
            <p className="text-xs text-text-muted mb-4">Try: SAVE10 or WELCOME</p>

            <div className="flex justify-between items-center border-t border-border-dark pt-4 mb-4">
              <span className="text-lg font-bold text-text-primary">Total</span>
              <span className="text-2xl font-bold" style={{ color: brandConfig.color }}>${total.toFixed(2)}</span>
            </div>

            <button onClick={handleCheckout} className="w-full py-3 rounded-lg text-white font-semibold text-lg hover:opacity-90 transition-all" style={{ background: brandConfig.color }}>
              {isAuthenticated ? 'Place Order' : 'Login to Checkout'}
            </button>

            <div className="mt-4 flex items-center justify-center gap-1 text-xs text-text-muted">
              <HiOutlineShieldCheck className="w-4 h-4" /> 128-bit SSL Secure Checkout
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="flex flex-col items-center gap-1 py-3 rounded-lg border border-border-dark">
                <span className="text-xs font-bold text-text-muted">WHITE GLOVE</span>
                <span className="text-[10px] text-text-muted">Premium Setup</span>
              </div>
              <div className="flex flex-col items-center gap-1 py-3 rounded-lg border border-border-dark">
                <HiOutlineClock className="w-4 h-4 text-text-muted" />
                <span className="text-xs font-bold text-text-muted">100 NIGHT TRIAL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
