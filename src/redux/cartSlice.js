import { createSlice } from "@reduxjs/toolkit";
import { getCartItemKey } from "../utils/helpers.js";

const defaultState = {
  products: [],
  totalPrice: 0,
  totalQuantity: 0,
  totalItems: 0,
};

const getInitialState = () => {
  try {
    const savedCart = localStorage.getItem("cart");
    if (!savedCart) return defaultState;

    const parsed = JSON.parse(savedCart);
    const products = parsed.products;

    return {
      products,
      totalPrice: Number(parsed?.totalPrice) || 0,
      totalQuantity: Number(parsed?.totalQuantity) || 0,
      totalItems: Number(parsed?.totalItems) || products.length,
    };
  } catch {
    return defaultState;
  }
};

const findCartItemIndex = (products, targetItem) => {
  const targetKey = getCartItemKey(targetItem);

  return products.findIndex((item) => getCartItemKey(item) === targetKey);
};

const initialState = getInitialState();

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    AddToCart(state, action) {
      const newItem = action.payload;
      const index = findCartItemIndex(state.products, newItem);

      if (index !== -1) {
        state.products[index].count += 1;
      } else {
        state.products.push({ ...newItem, count: 1 });
        state.totalQuantity += 1;
      }

      state.totalPrice += newItem.price;
      state.totalItems += 1;
    },

    RemoveFromCart(state, action) {
      const index = findCartItemIndex(state.products, action.payload);

      if (index === -1) return;

      const item = state.products[index];

      state.totalQuantity -= 1;
      state.totalItems -= item.count;
      state.totalPrice -= item.price * item.count;

      state.products.splice(index, 1);
    },

    DecrementCount(state, action) {
      const index = findCartItemIndex(state.products, action.payload);

      if (index === -1) return;

      const item = state.products[index];

      item.count -= 1;
      state.totalPrice -= item.price;
      state.totalItems -= 1;

      if (item.count === 0) {
        state.products.splice(index, 1);
        state.totalQuantity -= 1;
      }
    },

    ResetCart: () => ({
      products: [],
      totalPrice: 0,
      totalQuantity: 0,
      totalItems: 0,
    }),
  },
});

export const { AddToCart, RemoveFromCart, DecrementCount, ResetCart } =
  cartSlice.actions;
export default cartSlice.reducer;
