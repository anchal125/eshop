import { useRef } from "react";
import styles from "./Products.module.css";
import { addToCart } from "../../cart/cartSlice.js";
import { addToWishList } from "../../wishlist/wishListSlice.js";
import { useDispatch } from "react-redux";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../../../hooks/useReducedMotion.js";
import { toast } from "react-toastify";
import { getProductUrl, isClothingProduct } from "../utils/productHelpers.js";
import { useNavigate } from "react-router-dom";

import { ProductCard } from "./ProductCard.jsx";

gsap.registerPlugin(ScrollTrigger);

export const Products = ({ products, animate = true }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const containerRef = useRef();
  const prefersReducedMotion = useReducedMotion();

  const handleQuickAdd = (item) => {
    if (isClothingProduct(item)) {
      navigate(getProductUrl(item));
      return;
    }

    dispatch(addToCart(item));
    toast(`${item.title} added to cart`);
  };

  useGSAP(
    () => {
      if (!animate || prefersReducedMotion) return;

      gsap.utils.toArray(".card").forEach((card) => {
        gsap.from(card, {
          y: 100,
          autoAlpha: 0,
          duration: 0.5,
          scrollTrigger: card,
        });
      });
    },
    {
      scope: containerRef,
      dependencies: [animate, prefersReducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={containerRef} className={`cards ${styles.products}`}>
      {products.map((item) => (
        <ProductCard item={item} key={item.id}>
          <button
            className={`${styles.addToCart} accent`}
            onClick={() => handleQuickAdd(item)}
            aria-label={
              isClothingProduct(item)
                ? `Select size for ${item.title}`
                : `Add ${item.title} to cart`
            }
          >
            <span aria-hidden="true" className={styles.plus}>
              ➕
            </span>

            <span className={styles.add}>
              {isClothingProduct(item) ? "Select Size" : "Add to Cart"}
            </span>
          </button>

          <button
            className={styles.addToWishlist}
            style={{
              background: "var(--accent-background)",
            }}
            onClick={() => {
              dispatch(addToWishList(item));
              toast(`${item.title} added to wishlist`);
            }}
            aria-label={`Add ${item.title} to wishlist`}
            title="Add to wishlist"
          >
            <span aria-hidden="true">🩶</span>
          </button>
        </ProductCard>
      ))}
    </div>
  );
};
