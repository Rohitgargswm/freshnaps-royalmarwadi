import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import cartReducer from '../features/cart/cartSlice';
import brandReducer from '../features/brand/brandSlice';
import uiReducer from '../features/ui/uiSlice';
import wishlistReducer from '../features/wishlist/wishlistSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    brand: brandReducer,
    ui: uiReducer,
    wishlist: wishlistReducer,
  },
  devTools: import.meta.env.DEV,
});

export default store;
