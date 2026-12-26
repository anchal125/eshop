import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./productSlice";
import cartReducer from "./cartSlice";
import wishListReducer from "./wishListSlice";
import { subscribeToCartPersistence } from "./cartPersistence.js";
import { subscribeToWishListPersistence } from "./wishListPersistence.js";

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    wishList: wishListReducer,
  },
});

subscribeToCartPersistence(store);
subscribeToWishListPersistence(store);
