export const subscribeToCartPersistence = (store) => {
  let previousCart;

  const persistCart = () => {
    const currentCart = store.getState().cart;

    if (currentCart === previousCart) return;

    try {
      localStorage.setItem("cart", JSON.stringify(currentCart));
      previousCart = currentCart;
    } catch (error) {
      console.error("Failed to save cart", error);
    }
  };

  persistCart();

  return store.subscribe(persistCart);
};
