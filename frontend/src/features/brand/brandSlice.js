import { createSlice } from '@reduxjs/toolkit';
import { defaultBrand } from '../../config/brandConfig';

const initialState = {
  activeBrand: localStorage.getItem('activeBrand') || defaultBrand,
};

const brandSlice = createSlice({
  name: 'brand',
  initialState,
  reducers: {
    setBrand: (state, action) => {
      state.activeBrand = action.payload;
      localStorage.setItem('activeBrand', action.payload);
    },
  },
});

export const { setBrand } = brandSlice.actions;
export const selectActiveBrand = (state) => state.brand.activeBrand;
export default brandSlice.reducer;
