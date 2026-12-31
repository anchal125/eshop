import { useDispatch, useSelector } from "react-redux";
import styles from "./WishList.module.css";
import { addToCart } from "../features/cart/cartSlice.js";
import { removeFromWishList } from "../features/wishlist/wishListSlice.js";
import {
  selectWishListProducts,
  selectWishListTotalItems,
} from "../features/wishlist/wishListSelectors.js";
import { BiSolidShoppingBags } from "react-icons/bi";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../hooks/useReducedMotion.js";
import { toast } from "react-toastify";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getProductUrl, isClothingProduct } from "../features/products/utils/productHelpers.js";
import { ProductCard } from "../features/products/components/ProductCard.jsx";

export const WishList = () => {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const products = useSelector(selectWishListProducts);
  const totalItems = useSelector(selectWishListTotalItems);
  const isEmpty = totalItems === 0;

  const handleQuickAdd = (item) => {
    if (isClothingProduct(item)) {
      navigate(getProductUrl(item));
      return;
    }

    dispatch(addToCart(item));
    dispatch(removeFromWishList(item.id));
    toast(`${item.title} added to cart`);
  };

  useGSAP(
    () => {
      if (prefersReducedMotion || !isEmpty) return;

      gsap.fromTo(
        ".Icon",
        { rotation: -7, transformOrigin: "50% 0%" },
        {
          rotation: 7,
          transformOrigin: "50% 0%",
          repeat: -1,
          yoyo: true,
          duration: 1.2,
          ease: "sine.inOut",
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [prefersReducedMotion, isEmpty],
      revertOnUpdate: true,
    },
  );

  if (isEmpty) {
    return (
      <div ref={containerRef} className={styles.emptyList}>
        <h1 className="visuallyHidden">My Wishlist</h1>
        <BiSolidShoppingBags
          aria-hidden="true"
          className={`Icon ${styles.Icon}`}
          style={{ color: "orange" }}
        />
        <p>The wishlist is empty.</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className={styles.wishlistTitle}>My Wishlist - {totalItems}</h1>
      <div className={`cards ${styles.cards}`}>
        {products.map((item) => (
          <ProductCard item={item} key={item.id}>
            <button
              onClick={() => handleQuickAdd(item)}
              className={`${styles.addToCart} accent`}
              aria-label={
                isClothingProduct(item)
                  ? `Select size for ${item.title}`
                  : `Add ${item.title} to cart`
              }
            >
              {isClothingProduct(item) ? "Select Size" : "Add to Cart"}
            </button>
            <button
              className={styles.removeFromWishList}
              aria-label={`remove ${item.title} from wishlist`}
              style={{ background: "transparent" }}
              onClick={() => {
                dispatch(removeFromWishList(item.id));
                toast(`${item.title} removed from wishlist`);
              }}
            >
              <span aria-hidden="true">🗑️</span>
            </button>
          </ProductCard>
        ))}
      </div>
    </div>
  );
};
