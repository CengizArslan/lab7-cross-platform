/**
 * redux store configuration
 * combines all slices and creates the store
 */

import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice';
import cartReducer from './cartSlice';

//store configuration
export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
});