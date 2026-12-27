import { createSlice } from "@reduxjs/toolkit";

const isValidProduct = (item) =>
  Number.isSafeInteger(item?.id) &&
  item.id > 0 &&
  typeof item.title === "string" &&
  item.title.trim() !== "" &&
  typeof item.category === "string" &&
  item.category.trim() !== "" &&
  Number.isFinite(item.price) &&
  item.price >= 0;

const getInitialState = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("wishList"));
    if (!Array.isArray(saved?.products)) return { products: [] };

    const seen = new Set();
    const products = saved.products.filter((item) => {
      if (!isValidProduct(item) || seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });

    return { products };
  } catch {
    return { products: [] };
  }
};

const wishListSlice = createSlice({
  name: "wishList",
  initialState: getInitialState(),
  reducers: {
    addToWishList(state, action) {
      const newItem = action.payload;
      if (!isValidProduct(newItem)) return;
      if (state.products.some((item) => item.id === newItem.id)) return;

      state.products.push(newItem);
    },

    removeFromWishList(state, action) {
      const index = state.products.findIndex((item) => item.id === action.payload);
      if (index === -1) return;

      state.products.splice(index, 1);
    },
  },
});

export const { addToWishList, removeFromWishList } = wishListSlice.actions;
export default wishListSlice.reducer;
