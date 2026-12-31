export const getProductUrl = (item) =>
  `/product/${item.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")}/${item.id}`;

export const isClothingProduct = (product) =>
  product.category.includes("clothing");

export const getProductCategories = (products) => {
  return [...new Set(products.map((product) => product.category))];
};

export const sortProducts = (products, sort) => {
  switch (sort) {
    case "price-asc":
      return [...products].sort((a, b) => a.price - b.price);

    case "price-desc":
      return [...products].sort((a, b) => b.price - a.price);

    case "rating-desc":
      return [...products].sort(
        (a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0),
      );

    default:
      return products;
  }
};
