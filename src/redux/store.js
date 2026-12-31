import { configureStore } from "@reduxjs/toolkit";
import { productsApi } from "../features/products/productsApi.js";
import cartReducer from "../features/cart/cartSlice.js";
import wishListReducer from "../features/wishlist/wishListSlice.js";
import { subscribeToCartPersistence } from "../features/cart/cartPersistence.js";
import { subscribeToWishListPersistence } from "../features/wishlist/wishListPersistence.js";

export const store = configureStore({
  reducer: {
    [productsApi.reducerPath]: productsApi.reducer,
    cart: cartReducer,
    wishList: wishListReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
});

subscribeToCartPersistence(store);
subscribeToWishListPersistence(store);
