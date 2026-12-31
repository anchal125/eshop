import { SORT_OPTIONS } from "../constants/productConstants.js";
import styles from "./ProductFilters.module.css";

export const ProductFilters = ({
  categories,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  minPrice,
  maxPrice,
  onPriceChange,
  onClearFilters,
}) => {
  const handleReset = (e) => {
    e.currentTarget.elements.maxPrice.setCustomValidity("");
    onClearFilters();
  };

  const handlePriceSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const min = formData.get("minPrice");
    const max = formData.get("maxPrice");

    if (min !== "" && max !== "" && Number(min) > Number(max)) {
      const maxInput = e.currentTarget.elements.maxPrice;

      maxInput.setCustomValidity(
        "Maximum price must be greater than or equal to minimum price.",
      );

      maxInput.reportValidity();
      return;
    }

    onPriceChange(min, max);
  };

  return (
    <div className={styles.filters}>
      <div className={styles.filterGroup}>
        <label htmlFor="category">Category</label>

        <select
          id="category"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="">All Categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <div className={styles.filterGroup}>
        <label htmlFor="sort">Sort by</label>

        <select
          id="sort"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
        >
          {SORT_OPTIONS.map(({ label, value }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <form
        key={`${minPrice}-${maxPrice}`}
        className={styles.priceForm}
        onSubmit={handlePriceSubmit}
        onReset={handleReset}
        onInput={(e) => e.currentTarget.elements.maxPrice.setCustomValidity("")}
      >
        <div className={styles.filterGroup}>
          <label htmlFor="minPrice">Min price</label>

          <input
            id="minPrice"
            name="minPrice"
            type="number"
            min="0"
            step="0.01"
            placeholder="Min"
            defaultValue={minPrice}
          />
        </div>

        <div className={styles.filterGroup}>
          <label htmlFor="maxPrice">Max price</label>

          <input
            id="maxPrice"
            name="maxPrice"
            type="number"
            min="0"
            step="0.01"
            placeholder="Max"
            defaultValue={maxPrice}
          />
        </div>

        <button type="submit" className="accent">
          Apply
        </button>
        <button type="reset" className={styles.clearButton}>
          Clear filters
        </button>
      </form>
    </div>
  );
};
