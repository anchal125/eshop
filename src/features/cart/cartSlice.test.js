import test from "node:test";
import assert from "node:assert/strict";
import reducer, { addToCart } from "./cartSlice.js";

const shirt = { id: 1, title: "Shirt", category: "men's clothing", price: 15 };

test("reject malformed items and new clothing lines without a supported size", () => {
  const state = { products: [] };
  for (const item of [null, shirt, { ...shirt, size: "XL" }, { ...shirt, size: "S", price: -1 }]) {
    assert.equal(reducer(state, addToCart(item)), state);
  }
});

test("one add increases only the selected size by one", () => {
  let state = { products: [] };
  for (const size of ["S", "L", "S"]) {
    state = reducer(state, addToCart({ ...shirt, size, count: 99 }));
  }
  assert.deepEqual(state.products.map((item) => item.count), [2, 1]);
});

test("legacy unsized lines can increment and non-clothing needs no size", () => {
  const legacy = { ...shirt, count: 1 };
  const state = reducer({ products: [legacy] }, addToCart(legacy));
  const next = reducer(state, addToCart({ id: 2, title: "USB", price: 5, category: "electronics" }));
  assert.deepEqual(next.products.map((item) => item.count), [2, 1]);
});
