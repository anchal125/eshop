import styles from "./Product.module.css";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice.js";
import { HiMiniShoppingCart } from "react-icons/hi2";
import { Navigate, useParams, useSearchParams } from "react-router-dom";
import { useGetProductByIdQuery } from "../features/products/productsApi.js";
import { Loader } from "../components/index.js";
import { toast } from "react-toastify";
import { CLOTHING_SIZES } from "../features/products/constants/productConstants.js";
import { isClothingProduct } from "../features/products/utils/productHelpers.js";

export const Product = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedSize = searchParams.get("size") || "";
  const { id } = useParams();
  const { currentData: product, isFetching } = useGetProductByIdQuery(id);

  const handleSizeSelect = (size) => {
    setSearchParams({ size });
  };

  if (isFetching && !product) {
    return <Loader message="Loading product details..." />;
  }

  if (!product) {
    return <Navigate to="/error" replace />;
  }

  const isClothing = isClothingProduct(product);

  const handleAddToCart = () => {
    if (isClothing && !CLOTHING_SIZES.includes(selectedSize)) {
      toast.error("Please select a size");
      return;
    }

    const cartItem = isClothing ? { ...product, size: selectedSize } : product;

    dispatch(addToCart(cartItem));
    toast(`${product.title} added to cart`);
  };

  return (
    <div className={styles.product}>
      <div className={styles.divisions}>
        <div className={styles.left}>
          <img src={product.image} alt="" />
        </div>
        <div className={styles.right}>
          <h1>{product.title}</h1>
          <div style={{ marginBottom: ".4rem" }} className={styles.rating}>
            {product.rating.rate} <span aria-hidden="true">⭐</span> |{" "}
            {product.rating.count} ratings
          </div>
          <hr />
          {isClothing && (
            <div className={styles.sizeselect}>
              <p>
                <b>Select Size:</b>
              </p>
              <div className={styles.sizes}>
                {CLOTHING_SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => handleSizeSelect(size)}
                    aria-label={`Select size ${size}`}
                    aria-pressed={selectedSize === size}
                    style={{
                      border:
                        selectedSize === size
                          ? "2px solid blue"
                          : "1px solid gray",
                      padding: "4px 8px",
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className={styles.price}>
            <b>${product.price}</b> <span>MRP</span>{" "}
            <span style={{ textDecoration: "line-through" }}>
              ${(product.price + 50).toFixed(2)}
            </span>
          </div>
          <small
            style={{
              display: "block",
              color: "rgb(11, 55, 157)",
              marginBottom: ".9rem",
              fontWeight: "bold",
            }}
          >
            inclusive of all taxes
          </small>
          <button onClick={handleAddToCart} className="accent">
            Add to Cart{" "}
            <span aria-hidden="true">
              <HiMiniShoppingCart size={20} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
