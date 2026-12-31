import { Loader } from "../components";
import { Products } from "../features/products/components/Products.jsx";
import { Navigate } from "react-router-dom";
import { useTextAnimation } from "../hooks/useTextAnimation";
import { useGetProductsQuery } from "../features/products/productsApi.js";
import { ProductFilters } from "../features/products/components/ProductFilters.jsx";
import { useProductFilters } from "../features/products/hooks/useProductFilters.js";
import {
  getProductCategories,
  sortProducts,
} from "../features/products/utils/productHelpers.js";

export const Shop = ({ input, onClearSearch }) => {
  const { data, isLoading: loading, isError } = useGetProductsQuery();

  const products = data ?? [];
  const categories = getProductCategories(products);
  const {
    category,
    setCategory,
    sort,
    setSort,
    minPrice,
    maxPrice,
    setPriceRange,
    clearFilters,
  } = useProductFilters(data === undefined ? undefined : categories);
  const error = isError && data === undefined;

  useTextAnimation(!loading);

  const searchTerm = input.trim().toLowerCase();

  const minimum = minPrice === "" ? 0 : Number(minPrice);
  const maximum = maxPrice === "" ? Infinity : Number(maxPrice);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm);

    const matchesCategory = !category || product.category === category;

    const matchesPrice = product.price >= minimum && product.price <= maximum;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  const sortedProducts = sortProducts(filteredProducts, sort);

  const handleClearFilters = () => {
    clearFilters();
    onClearSearch();
  };

  if (error) {
    return <Navigate to="/error" replace />;
  }

  return (
    <div>
      {loading ? (
        <Loader message="Loading products..." />
      ) : (
        <>
          <h1
            className="animateText"
            style={{ textAlign: "center", fontSize: "1.5em" }}
          >
            Shop
          </h1>
          <ProductFilters
            categories={categories}
            category={category}
            onCategoryChange={setCategory}
            sort={sort}
            onSortChange={setSort}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onPriceChange={setPriceRange}
            onClearFilters={handleClearFilters}
          />
          <p role="status">
            Showing {sortedProducts.length} of {products.length} products
          </p>
          {sortedProducts.length ? (
            <Products products={sortedProducts} animate={false} />
          ) : (
            <big
              style={{
                marginTop: "1rem",
                display: "block",
                textAlign: "center",
              }}
            >
              Sorry 😔 we could not find any matching results.
            </big>
          )}
        </>
      )}
    </div>
  );
};
