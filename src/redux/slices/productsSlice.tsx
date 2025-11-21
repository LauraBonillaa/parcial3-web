import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product, InitialState } from "../../types/productTypes";
const initialState: InitialState = {
  products:[]
};

export const productSlice = createSlice({
  name: "products",
  initialState,
reducers: {
      setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload
    },

      deleteProducts: (state, action: PayloadAction<number>) => {
      state.products = state.products.filter((product)=> product.id !== action.payload)
    },
      addProduct: (state, action: PayloadAction<Product>) => {
          state.products= [...state.products, action.payload]
    },
    
  },
});

export const { setProducts, deleteProducts, addProduct } = productSlice.actions;
export default productSlice.reducer;