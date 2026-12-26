export const selectCartProducts = (state) => state.cart.products;

export const selectCartLineCount = (state) => selectCartProducts(state).length;

export const selectCartTotalUnits = (state) =>
  selectCartProducts(state).reduce((total, item) => total + item.count, 0);

export const selectCartSubtotal = (state) =>
  selectCartProducts(state).reduce(
    (total, item) => total + Math.round(item.price * 100) * item.count,
    0,
  ) / 100;
