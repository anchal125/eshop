import { selectWishListProducts } from "./wishListSelectors.js";

export const subscribeToWishListPersistence = (store) => {
  let previousProducts = selectWishListProducts(store.getState());

  return store.subscribe(() => {
    const products = selectWishListProducts(store.getState());
    if (products === previousProducts) return;

    try {
      localStorage.setItem("wishList", JSON.stringify({ products }));
      previousProducts = products;
    } catch (error) {
      console.error("Failed to save wishlist", error);
    }
  });
};
