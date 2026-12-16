import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./productSlice";
import cartReducer from "./cartSlice";
import wishListReducer from "./wishListSlice";
import { subscribeToCartPersistence } from "./cartPersistence.js";

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    wishList: wishListReducer,
  },
});

subscribeToCartPersistence(store);
