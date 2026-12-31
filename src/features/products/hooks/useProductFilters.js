import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SORT_OPTIONS } from "../constants/productConstants.js";

const isValidPrice = (value) => {
  return (
    value === "" ||
    (/^\d+(\.\d{1,2})?$/.test(value) && Number.isFinite(Number(value)))
  );
};

export const useProductFilters = (categories) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryParam = searchParams.get("category") ?? "";
  const sortParam = searchParams.get("sort") ?? "";
  const minPriceParam = searchParams.get("minPrice") ?? "";
  const maxPriceParam = searchParams.get("maxPrice") ?? "";
  const isInvalidMinPrice = !isValidPrice(minPriceParam);
  const isInvalidMaxPrice = !isValidPrice(maxPriceParam);

  const isInvalidCategory =
    categories !== undefined &&
    categoryParam !== "" &&
    !categories.includes(categoryParam);

  const isInvalidSort = !SORT_OPTIONS.some(
    (option) => option.value === sortParam,
  );

  const category = isInvalidCategory ? "" : categoryParam;
  const sort = isInvalidSort ? "" : sortParam;
  const minPrice = isInvalidMinPrice ? "" : minPriceParam;
  const maxPrice = isInvalidMaxPrice ? "" : maxPriceParam;

  useEffect(() => {
    if (
      !isInvalidCategory &&
      !isInvalidSort &&
      !isInvalidMinPrice &&
      !isInvalidMaxPrice
    ) {
      return;
    }

    const params = new URLSearchParams(searchParams);

    if (isInvalidCategory) params.delete("category");
    if (isInvalidSort) params.delete("sort");
    if (isInvalidMinPrice) params.delete("minPrice");
    if (isInvalidMaxPrice) params.delete("maxPrice");

    setSearchParams(params, { replace: true });
  }, [
    isInvalidCategory,
    isInvalidSort,
    isInvalidMinPrice,
    isInvalidMaxPrice,
    searchParams,
    setSearchParams,
  ]);

  const setFilter = (key, value) => {
    setSearchParams((previousParams) => {
      const params = new URLSearchParams(previousParams);

      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }

      return params;
    });
  };

  const setCategory = (value) => {
    setFilter("category", value);
  };

  const setSort = (value) => {
    setFilter("sort", value);
  };

  const setPriceRange = (min, max) => {
    setSearchParams((previousParams) => {
      const params = new URLSearchParams(previousParams);

      if (min !== "") {
        params.set("minPrice", min);
      } else {
        params.delete("minPrice");
      }

      if (max !== "") {
        params.set("maxPrice", max);
      } else {
        params.delete("maxPrice");
      }

      return params;
    });
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  return {
    category,
    setCategory,
    sort,
    setSort,
    clearFilters,
    setPriceRange,
    minPrice,
    maxPrice,
  };
};
