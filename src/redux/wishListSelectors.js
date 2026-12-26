export const selectWishListProducts = (state) => state.wishList.products;

export const selectWishListTotalItems = (state) =>
  selectWishListProducts(state).length;
