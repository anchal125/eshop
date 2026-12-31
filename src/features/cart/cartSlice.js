import { createSlice } from "@reduxjs/toolkit";
import { getCartItemKey } from "../../utils/helpers.js";
import { isClothingProduct } from "../products/utils/productHelpers.js";
import { CLOTHING_SIZES } from "../products/constants/productConstants.js";

const defaultState = {
  products: [],
};

const isValidCartItem = (item) => {
  return (
    Number.isSafeInteger(item?.id) &&
    item.id > 0 &&
    typeof item.title === "string" &&
    item.title.trim() !== "" &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    Number.isSafeInteger(item.count) &&
    item.count > 0 &&
    (item.size == null || CLOTHING_SIZES.includes(item.size))
  );
};

const normalizeCartProducts = (products) => {
  const productsByKey = new Map();

  for (const item of products) {
    if (!isValidCartItem(item)) continue;

    const key = getCartItemKey(item);
    const existingItem = productsByKey.get(key);

    if (existingItem) {
      const count = existingItem.count + item.count;

      if (Number.isSafeInteger(count)) {
        existingItem.count = count;
      }
    } else {
      productsByKey.set(key, { ...item });
    }
  }

  return Array.from(productsByKey.values());
};

const getInitialState = () => {
  try {
    const savedCart = localStorage.getItem("cart");

    if (!savedCart) return defaultState;

    const parsed = JSON.parse(savedCart);

    if (!Array.isArray(parsed?.products)) {
      return defaultState;
    }

    return {
      products: normalizeCartProducts(parsed.products),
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
    addToCart(state, action) {
      const newItem = { ...action.payload, count: 1 };
      if (!isValidCartItem(newItem)) return;
      if (newItem.category != null && typeof newItem.category !== "string") return;

      const index = findCartItemIndex(state.products, newItem);

      if (index !== -1) {
        const item = state.products[index];
        if (item.count < Number.MAX_SAFE_INTEGER) item.count += 1;
        return;
      }

      // Existing carts may contain clothing from before size selection.
      if (newItem.category && isClothingProduct(newItem) && !newItem.size) return;
      state.products.push(newItem);
    },

    removeFromCart(state, action) {
      const index = findCartItemIndex(state.products, action.payload);

      if (index === -1) return;

      state.products.splice(index, 1);
    },

    decrementCount(state, action) {
      const index = findCartItemIndex(state.products, action.payload);

      if (index === -1) return;

      const item = state.products[index];

      if (item.count > 1) {
        item.count -= 1;
      } else {
        state.products.splice(index, 1);
      }
    },

    resetCart: () => defaultState,
  },
});

export const { addToCart, removeFromCart, decrementCount, resetCart } =
  cartSlice.actions;
export default cartSlice.reducer;
