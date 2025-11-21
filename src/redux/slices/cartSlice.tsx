import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ProductCart, InitialState } from "../../types/cartTypes";


const initialState: InitialState = {
 cart: []
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
reducers: {
    addCart: (state, action: PayloadAction<ProductCart>) => {
      state.cart= [...state.cart, action.payload]
    },
       deleteCart: (state, action: PayloadAction<number>) => {
      state.cart = state.cart.filter((cart)=> cart.id !== action.payload)
    },
  },
});

export const { addCart, deleteCart } = cartSlice.actions;
export default cartSlice.reducer;