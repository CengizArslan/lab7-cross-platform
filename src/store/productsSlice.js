/**
 * products slice
 * manages the product catalog state including loading products from api
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { MOCK_PRODUCTS } from '../data/products';

//async thunk - fetches products from api
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('https://fakestoreapi.com/products?limit=10');
      return response.data;
    } catch (error) {
      console.warn('api fetch failed, using mock data:', error.message);
      return MOCK_PRODUCTS;
    }
  }
);

//initial state
const initialState = {
  items: [],
  loading: false,
  error: null,
};

//slice definition
const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setProducts: (state, action) => {
      state.items = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

//selectors
export const selectAllProducts = (state) => state.products.items;
export const selectProductsLoading = (state) => state.products.loading;
export const selectProductsError = (state) => state.products.error;
export const selectProductById = (state, productId) => {
  return state.products.items.find(product => product.id === productId);
};
export const selectProductsCount = (state) => state.products.items.length;

//exports
export const { clearError, setProducts } = productsSlice.actions;
export default productsSlice.reducer;