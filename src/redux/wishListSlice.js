import { createSlice } from "@reduxjs/toolkit";

const defaultState = {
  products: [],
  totalItems: 0,
};

const getInitialState = () => {
  try {
    const savedList = localStorage.getItem("wishList");
    if (!savedList) return defaultState;

    const parsed = JSON.parse(savedList);
    const products = parsed.products

    return {
      products,
      totalItems: products.length,
    };
  } catch {
    return defaultState;
  }
};

const initialState = getInitialState();

const wishListSlice = createSlice({
  name: "wishList",
  initialState,
  reducers: {
    addToWishList(state, action) {
      let newItem = action.payload;
      if (!state.products.some((item) => item.id == newItem.id)) {
        state.products.push(action.payload);
        state.totalItems += 1;
      }
    },

    removeFromWishList(state, action) {
      let removeItemId = action.payload;
      state.products = state.products.filter((item) => item.id != removeItemId);
      state.totalItems -= 1;
    },
  },
});

export const { addToWishList, removeFromWishList } = wishListSlice.actions;
export default wishListSlice.reducer;
