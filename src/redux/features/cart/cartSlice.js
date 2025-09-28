import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    add: (state, action) => {
      const existed = state.cartItems.find(
        (item) => item._id === action.payload._id
      );
      if (!existed) {
        state.cartItems.push(action.payload);
        alert("added");
      } else {
        alert("existed");
      }
    },
    remove: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item._id !== action.payload._id
      );
    },
    clear: (state) => {
      state.cartItems = [];
    },
  },
});

export const { add, remove, clear } = cartSlice.actions;
export default cartSlice.reducer;
